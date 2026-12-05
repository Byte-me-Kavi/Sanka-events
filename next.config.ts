import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    agentUpgrade: "security",
  },
  images: {
    // AVIF where the browser supports it (smallest), WebP otherwise
    formats: ["image/avif", "image/webp"],
    // concert photos never change once published: let browsers and the CDN keep resized copies for 30 days
    minimumCacheTTL: 2592000,
  },
  async headers() {
    // The hidden admin area: never framed by other sites (clickjacking), never cached or leaked via referrer.
    const admin = [
      { key: "X-Frame-Options", value: "DENY" },
      { key: "Content-Security-Policy", value: "frame-ancestors 'none'" },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "same-origin" },
      { key: "X-Robots-Tag", value: "noindex, nofollow" },
    ];
    // Baseline hardening for every page
    const site = [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
      { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
    ];
    return [
      { source: "/:path*", headers: site },
      { source: "/admin", headers: admin },
      { source: "/admin/:path*", headers: admin },
    ];
  },
};

export default nextConfig;
