import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: "standalone",
  // Local development only: DEV_API_PROXY=http://192.168.8.50 forwards /api/* to the home server's chat API (LAN)
  async rewrites() {
    const target = process.env.NODE_ENV === "development" ? process.env.DEV_API_PROXY : undefined;
    return target ? [{ source: "/api/:path*", destination: `${target}/api/:path*` }] : [];
  },
  async headers() {
    return [
      {
        // The CV contains private contact details: viewers can open it, but search engines must not index it.
        source: "/:file*.pdf",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }]
      }
    ];
  }
};

export default nextConfig;

