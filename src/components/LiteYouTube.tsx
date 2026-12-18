"use client";

import { useState } from "react";

export function LiteYouTube({ id, title }: { id: string; title: string }) {
  const [play, setPlay] = useState(false);
  return (
    <div className="relative aspect-video w-full border border-border bg-alt">
      {play ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`}
          title={title}
          allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button type="button" className="absolute inset-0 flex items-center justify-center text-[16px] text-text" onClick={() => setPlay(true)}>
          {title}
        </button>
      )}
    </div>
  );
}
