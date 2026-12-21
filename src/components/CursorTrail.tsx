"use client";

import { useEffect, useRef } from "react";

type Rgb = [number, number, number];

type TrailPoint = {
  x: number;
  y: number;
  t: number;
  speed: number;
};

type ClickRipple = {
  x: number;
  y: number;
  t: number;
};

const TRAIL_MAX_AGE_MS = 260;
const TRAIL_MAX_POINTS = 32;
const RIPPLE_DURATION_MS = 420;
const MIN_POINT_DISTANCE = 1.25;

const INTERACTIVE_SELECTOR =
  'a, button, summary, [role="button"], [role="link"], label[for], select, .cursor-pointer';
const TEXT_INPUT_SELECTOR =
  'input:not([type="button"]):not([type="submit"]):not([type="reset"]):not([type="checkbox"]):not([type="radio"]):not([type="range"]):not([type="color"]), textarea, [contenteditable="true"], [contenteditable=""]';

function parseCssColor(value: string, fallback: Rgb): Rgb {
  const trimmed = value.trim();
  const hex = trimmed.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (hex) {
    const raw = hex[1];
    if (raw.length === 3) {
      return [
        parseInt(raw[0] + raw[0], 16),
        parseInt(raw[1] + raw[1], 16),
        parseInt(raw[2] + raw[2], 16),
      ];
    }
    return [
      parseInt(raw.slice(0, 2), 16),
      parseInt(raw.slice(2, 4), 16),
      parseInt(raw.slice(4, 6), 16),
    ];
  }

  const rgb = trimmed.match(/^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);
  if (rgb) {
    return [Number(rgb[1]), Number(rgb[2]), Number(rgb[3])];
  }

  return fallback;
}

function rgba([r, g, b]: Rgb, alpha: number) {
  return `rgba(${r}, ${g}, ${b}, ${Math.max(0, Math.min(1, alpha))})`;
}

function mixRgb(a: Rgb, b: Rgb, amount: number): Rgb {
  const t = Math.max(0, Math.min(1, amount));
  return [
    Math.round(a[0] + (b[0] - a[0]) * t),
    Math.round(a[1] + (b[1] - a[1]) * t),
    Math.round(a[2] + (b[2] - a[2]) * t),
  ];
}

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

export function CursorTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const finePointerQuery = window.matchMedia("(pointer: fine)");
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!finePointerQuery.matches || reducedMotionQuery.matches) return;

    let accentRgb: Rgb = [30, 78, 156];
    let markRgb: Rgb = [194, 24, 106];
    let highlightRgb: Rgb = [255, 255, 255];
    let isDark = false;

    const readThemeColors = () => {
      const root = document.documentElement;
      const styles = getComputedStyle(root);
      isDark = root.classList.contains("dark");
      accentRgb = parseCssColor(
        styles.getPropertyValue("--accent"),
        isDark ? [142, 176, 234] : [30, 78, 156],
      );
      markRgb = parseCssColor(
        styles.getPropertyValue("--mark"),
        isDark ? [240, 138, 184] : [194, 24, 106],
      );
      highlightRgb = isDark ? [243, 246, 251] : mixRgb(accentRgb, [255, 255, 255], 0.45);
    };

    const points: TrailPoint[] = [];
    const ripples: ClickRipple[] = [];

    const pointer = {
      x: 0,
      y: 0,
      visible: false,
      interactive: false,
      textInput: false,
      pressed: false,
    };

    let viewLeft = 0;
    let viewTop = 0;
    let viewWidth = window.innerWidth;
    let viewHeight = window.innerHeight;

    // Animated visual state only — (x, y) position is ALWAYS locked 1:1 to the native cursor tip.
    let ringRadius = 11;
    let ringAlpha = 0;
    let interactiveMix = 0;
    let pressMix = 0;

    let animationFrame = 0;
    let lastFrameTime = performance.now();
    let dprQuery: MediaQueryList | null = null;
    let enabled = true;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      viewLeft = rect.left;
      viewTop = rect.top;
      viewWidth = Math.max(1, rect.width || document.documentElement.clientWidth || window.innerWidth);
      viewHeight = Math.max(1, rect.height || window.innerHeight);

      const dpr = window.devicePixelRatio || 1;
      const backingWidth = Math.max(1, Math.round(viewWidth * dpr));
      const backingHeight = Math.max(1, Math.round(viewHeight * dpr));

      if (canvas.width !== backingWidth || canvas.height !== backingHeight) {
        canvas.width = backingWidth;
        canvas.height = backingHeight;
      }

      // Match backing pixels exactly to the laid-out CSS box so fractional DPR and zoom stay aligned 1:1.
      context.setTransform(backingWidth / viewWidth, 0, 0, backingHeight / viewHeight, 0, 0);
    };

    const watchDpr = () => {
      dprQuery?.removeEventListener("change", onDprChange);
      dprQuery = window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`);
      dprQuery.addEventListener("change", onDprChange);
    };

    const onDprChange = () => {
      resize();
      watchDpr();
      scheduleFrame();
    };

    const onCapabilityChange = () => {
      enabled = finePointerQuery.matches && !reducedMotionQuery.matches;
      if (!enabled) {
        points.length = 0;
        ripples.length = 0;
        pointer.visible = false;
        ringAlpha = 0;
        context.clearRect(0, 0, viewWidth, viewHeight);
      }
    };

    const updateTargetState = (target: EventTarget | null) => {
      const element = target instanceof Element ? target : null;
      if (!element) {
        pointer.interactive = false;
        pointer.textInput = false;
        return;
      }
      pointer.textInput = Boolean(element.closest(TEXT_INPUT_SELECTOR));
      pointer.interactive = !pointer.textInput && Boolean(element.closest(INTERACTIVE_SELECTOR));
    };

    const setPointerPosition = (clientX: number, clientY: number, addTrail: boolean, now: number) => {
      const x = clientX - viewLeft;
      const y = clientY - viewTop;
      pointer.x = x;
      pointer.y = y;
      pointer.visible = true;

      if (!addTrail || pointer.textInput) return;

      const prev = points[points.length - 1];
      const dist = prev ? Math.hypot(x - prev.x, y - prev.y) : MIN_POINT_DISTANCE;
      if (!prev || dist >= MIN_POINT_DISTANCE) {
        const dt = prev ? Math.max(4, now - prev.t) : 16;
        const speed = Math.min(2.2, dist / dt); // px per ms
        points.push({ x, y, t: now, speed });
        if (points.length > TRAIL_MAX_POINTS) {
          points.shift();
        }
      }
    };

    const drawTrail = (now: number) => {
      if (points.length < 2) return;

      context.lineCap = "round";
      context.lineJoin = "round";

      const baseWidth = isDark ? 2.4 : 2.1;
      const baseAlpha = isDark ? 0.56 : 0.46;

      for (let i = 1; i < points.length; i++) {
        const p0 = points[i - 1];
        const p1 = points[i];
        const age = now - p1.t;
        if (age >= TRAIL_MAX_AGE_MS) continue;

        const life = 1 - age / TRAIL_MAX_AGE_MS;
        const progress = i / (points.length - 1);
        const speedFactor = 0.65 + Math.min(0.9, p1.speed * 0.55);
        const eased = life * life * (0.18 + 0.82 * progress);

        const prevMidX = i > 1 ? (points[i - 2].x + p0.x) * 0.5 : p0.x;
        const prevMidY = i > 1 ? (points[i - 2].y + p0.y) * 0.5 : p0.y;
        const midX = (p0.x + p1.x) * 0.5;
        const midY = (p0.y + p1.y) * 0.5;

        const strokeColor = mixRgb(accentRgb, markRgb, progress * (0.28 + 0.72 * interactiveMix));
        const width = Math.max(0.45, baseWidth * speedFactor * life * (0.3 + 0.7 * progress));

        // Primary calligraphic silk ribbon
        context.strokeStyle = rgba(strokeColor, baseAlpha * eased);
        context.lineWidth = width;
        context.beginPath();
        context.moveTo(prevMidX, prevMidY);
        context.quadraticCurveTo(p0.x, p0.y, midX, midY);
        context.stroke();

        // Crisp inner core filament near the head for refined drafting-pen sharpness
        if (progress > 0.45 && life > 0.25) {
          const coreAlpha = (isDark ? 0.45 : 0.32) * ((progress - 0.45) / 0.55) * life;
          context.strokeStyle = rgba(highlightRgb, coreAlpha);
          context.lineWidth = Math.max(0.55, width * 0.3);
          context.beginPath();
          context.moveTo(prevMidX, prevMidY);
          context.quadraticCurveTo(p0.x, p0.y, midX, midY);
          context.stroke();
        }
      }

      // Join seamlessly into the exact current pointer hotspot (zero gap, zero kink).
      const last = points[points.length - 1];
      const prev = points[points.length - 2];
      const tipAge = now - last.t;
      if (pointer.visible && !pointer.textInput && tipAge < TRAIL_MAX_AGE_MS) {
        const life = 1 - tipAge / TRAIL_MAX_AGE_MS;
        const tipColor = mixRgb(accentRgb, markRgb, 0.3 + 0.7 * interactiveMix);
        const speedFactor = 0.65 + Math.min(0.9, last.speed * 0.55);
        const tipWidth = Math.max(0.55, baseWidth * speedFactor * life);

        context.strokeStyle = rgba(tipColor, baseAlpha * life * life);
        context.lineWidth = tipWidth;
        context.beginPath();
        context.moveTo((prev.x + last.x) * 0.5, (prev.y + last.y) * 0.5);
        context.quadraticCurveTo(last.x, last.y, pointer.x, pointer.y);
        context.stroke();

        context.strokeStyle = rgba(highlightRgb, (isDark ? 0.5 : 0.36) * life);
        context.lineWidth = Math.max(0.55, tipWidth * 0.3);
        context.beginPath();
        context.moveTo((prev.x + last.x) * 0.5, (prev.y + last.y) * 0.5);
        context.quadraticCurveTo(last.x, last.y, pointer.x, pointer.y);
        context.stroke();
      }
    };

    const drawRipples = (now: number) => {
      for (let i = ripples.length - 1; i >= 0; i--) {
        const ripple = ripples[i];
        const elapsed = now - ripple.t;
        if (elapsed >= RIPPLE_DURATION_MS) {
          ripples.splice(i, 1);
          continue;
        }

        // Fast inner mark pulse
        const innerProgress = Math.min(1, elapsed / 280);
        if (innerProgress < 1) {
          const eased = easeOutCubic(innerProgress);
          const radius = 6 + eased * 20;
          const alpha = (1 - innerProgress) * (isDark ? 0.68 : 0.55);

          context.strokeStyle = rgba(markRgb, alpha);
          context.lineWidth = 1.35 * (1 - innerProgress * 0.45);
          context.beginPath();
          context.arc(ripple.x, ripple.y, radius, 0, Math.PI * 2);
          context.stroke();
        }

        // Slightly delayed outer architectural ring echo
        const outerElapsed = elapsed - 55;
        if (outerElapsed > 0) {
          const outerProgress = Math.min(1, outerElapsed / (RIPPLE_DURATION_MS - 55));
          const eased = easeOutCubic(outerProgress);
          const radius = 10 + eased * 26;
          const alpha = (1 - outerProgress) * (isDark ? 0.42 : 0.32);

          context.strokeStyle = rgba(accentRgb, alpha);
          context.lineWidth = 0.9;
          context.beginPath();
          context.arc(ripple.x, ripple.y, radius, 0, Math.PI * 2);
          context.stroke();
        }
      }
    };

    const drawReticle = () => {
      if (ringAlpha < 0.01) return;

      const x = pointer.x;
      const y = pointer.y;
      const primaryColor = mixRgb(accentRgb, markRgb, interactiveMix);

      context.save();
      context.translate(x, y);

      // Soft architectural tint inside the reticle when locked onto an interactive control
      if (interactiveMix > 0.02) {
        const halo = context.createRadialGradient(0, 0, 1, 0, 0, ringRadius);
        halo.addColorStop(0, rgba(markRgb, ringAlpha * 0.1 * interactiveMix));
        halo.addColorStop(1, rgba(markRgb, ringAlpha * 0.04 * interactiveMix));
        context.fillStyle = halo;
        context.beginPath();
        context.arc(0, 0, ringRadius, 0, Math.PI * 2);
        context.fill();
      }

      // Segmented viewfinder ring: subtle continuous ring at rest, opens into 4 crisp arcs on hover
      const gapHalf = (interactiveMix * 0.24) + (pressMix * 0.08);
      const baseAngle = interactiveMix * (Math.PI / 4);
      context.rotate(baseAngle);

      context.strokeStyle = rgba(primaryColor, ringAlpha * (isDark ? 0.78 : 0.68));
      context.lineWidth = 1.15 + interactiveMix * 0.2;
      context.lineCap = "round";

      if (gapHalf < 0.02) {
        context.beginPath();
        context.arc(0, 0, ringRadius, 0, Math.PI * 2);
        context.stroke();
      } else {
        for (let q = 0; q < 4; q++) {
          const start = q * (Math.PI / 2) + gapHalf;
          const end = (q + 1) * (Math.PI / 2) - gapHalf;
          context.beginPath();
          context.arc(0, 0, ringRadius, start, end);
          context.stroke();
        }
      }

      // Precision micro-ticks echoing editorial engineering lines (+ at rest -> × frame on hover)
      const tickInner = ringRadius - (1.8 + pressMix * 0.8);
      const tickOuter = ringRadius + (2.4 + interactiveMix * 2.4 - pressMix * 1.2);
      const tickAlpha = ringAlpha * ((isDark ? 0.56 : 0.44) + interactiveMix * 0.3);
      context.strokeStyle = rgba(mixRgb(accentRgb, markRgb, 0.35 + 0.65 * interactiveMix), tickAlpha);
      context.lineWidth = 1;

      context.beginPath();
      for (let q = 0; q < 4; q++) {
        const angle = q * (Math.PI / 2);
        const cos = Math.cos(angle);
        const sin = Math.sin(angle);
        context.moveTo(cos * tickInner, sin * tickInner);
        context.lineTo(cos * tickOuter, sin * tickOuter);
      }
      context.stroke();

      context.restore();

      // Exact-hotspot precision pin at (pointer.x, pointer.y) confirming dead-center alignment
      const pinRadius = 1.45 + pressMix * 0.85;
      context.fillStyle = rgba(mixRgb(markRgb, accentRgb, 1 - interactiveMix * 0.85), ringAlpha * (isDark ? 0.92 : 0.84));
      context.beginPath();
      context.arc(x, y, pinRadius, 0, Math.PI * 2);
      context.fill();
    };

    const draw = (now: number) => {
      animationFrame = 0;
      if (!enabled) return;

      const dt = Math.min(0.05, Math.max(0.001, (now - lastFrameTime) / 1000));
      lastFrameTime = now;

      // Expire trail points by elapsed time so motion feels identical across 60Hz / 120Hz / 144Hz displays.
      while (points.length > 0 && now - points[0].t >= TRAIL_MAX_AGE_MS) {
        points.shift();
      }

      const targetRadius = pointer.pressed ? 8.2 : pointer.interactive ? 19.5 : 11;
      const targetAlpha = pointer.visible && !pointer.textInput ? 1 : 0;
      const targetInteractive = pointer.interactive ? 1 : 0;
      const targetPress = pointer.pressed ? 1 : 0;

      // Animate visual geometry smoothly while keeping (x, y) locked 1:1 to the native cursor tip.
      const blend = 1 - Math.exp(-17 * dt);
      const fastBlend = 1 - Math.exp(-26 * dt);
      ringRadius += (targetRadius - ringRadius) * blend;
      ringAlpha += (targetAlpha - ringAlpha) * blend;
      interactiveMix += (targetInteractive - interactiveMix) * blend;
      pressMix += (targetPress - pressMix) * fastBlend;

      if (Math.abs(targetRadius - ringRadius) < 0.04) ringRadius = targetRadius;
      if (Math.abs(targetAlpha - ringAlpha) < 0.005) ringAlpha = targetAlpha;
      if (Math.abs(targetInteractive - interactiveMix) < 0.005) interactiveMix = targetInteractive;
      if (Math.abs(targetPress - pressMix) < 0.005) pressMix = targetPress;

      context.clearRect(0, 0, viewWidth, viewHeight);
      drawTrail(now);
      drawRipples(now);
      drawReticle();

      const hasPendingTransition =
        points.length > 0 ||
        ripples.length > 0 ||
        ringRadius !== targetRadius ||
        ringAlpha !== targetAlpha ||
        interactiveMix !== targetInteractive ||
        pressMix !== targetPress;

      if (hasPendingTransition) {
        animationFrame = window.requestAnimationFrame(draw);
      }
    };

    const scheduleFrame = () => {
      if (enabled && !animationFrame) {
        lastFrameTime = performance.now();
        animationFrame = window.requestAnimationFrame(draw);
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!enabled) return;
      if (event.pointerType && event.pointerType !== "mouse" && event.pointerType !== "pen") return;
      updateTargetState(event.target);
      setPointerPosition(event.clientX, event.clientY, true, performance.now());
      scheduleFrame();
    };

    const onPointerDown = (event: PointerEvent) => {
      if (!enabled) return;
      if (event.pointerType && event.pointerType !== "mouse" && event.pointerType !== "pen") return;
      const now = performance.now();
      pointer.pressed = true;
      updateTargetState(event.target);
      setPointerPosition(event.clientX, event.clientY, false, now);
      if (!pointer.textInput) {
        ripples.push({ x: pointer.x, y: pointer.y, t: now });
      }
      scheduleFrame();
    };

    const onPointerUp = () => {
      pointer.pressed = false;
      scheduleFrame();
    };

    const onPointerLeave = () => {
      pointer.visible = false;
      pointer.pressed = false;
      scheduleFrame();
    };

    const onScroll = () => {
      if (!enabled || !pointer.visible) return;
      const element = document.elementFromPoint(pointer.x + viewLeft, pointer.y + viewTop);
      updateTargetState(element);
      scheduleFrame();
    };

    const onResize = () => {
      resize();
      scheduleFrame();
    };

    const themeObserver = new MutationObserver(() => {
      readThemeColors();
      scheduleFrame();
    });

    readThemeColors();
    resize();
    watchDpr();

    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(canvas);

    finePointerQuery.addEventListener("change", onCapabilityChange);
    reducedMotionQuery.addEventListener("change", onCapabilityChange);
    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    window.addEventListener("pointercancel", onPointerUp, { passive: true });
    window.addEventListener("blur", onPointerLeave);
    document.documentElement.addEventListener("pointerleave", onPointerLeave);

    return () => {
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
      themeObserver.disconnect();
      resizeObserver.disconnect();
      dprQuery?.removeEventListener("change", onDprChange);
      finePointerQuery.removeEventListener("change", onCapabilityChange);
      reducedMotionQuery.removeEventListener("change", onCapabilityChange);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      window.removeEventListener("blur", onPointerLeave);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
      context.clearRect(0, 0, viewWidth, viewHeight);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] h-full w-full"
    />
  );
}
