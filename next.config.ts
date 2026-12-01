import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // AVIF first (≈20–30% smaller than WebP), WebP fallback.
    formats: ["image/avif", "image/webp"],
    // Cache optimized images at the edge for 31 days.
    minimumCacheTTL: 2678400,
  },
  // Nagłówki bezpieczeństwa (bez CSP: strona osadza YouTube, Mapy Google, Calendly i piksel Meta).
  async headers() {
    return [
      {
        source: "/(.*)",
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
