import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  trailingSlash: false,
  compress: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    const rules: { source: string; destination: string; permanent: boolean; has?: { type: "host"; value: string }[] }[] = [
      // [CONFIRM] previous-site paths. Example: { source: "/old-path", destination: "/services", permanent: true },
    ];
    if (process.env.VERCEL_ENV === "production" || process.env.ENABLE_VERCEL_REDIRECT === "true") {
      rules.push({
        source: "/:path*",
        destination: "https://www.vkinternationallimited.com/:path*",
        permanent: true,
        has: [{ type: "host", value: "(?<host>.*)\\.vercel\\.app" }],
      });
    }
    return rules;
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
