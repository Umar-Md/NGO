import type { NextConfig } from "next";
const config: NextConfig = {
  // Keep production builds separate from a running development server.
  distDir:
    process.env.NODE_ENV === "development" ? ".next" : ".next-production",
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination:
          (process.env.API_URL || "http://localhost:4000") + "/api/:path*",
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "no-referrer" },
          { key: "X-Frame-Options", value: "DENY" },
        ],
      },
    ];
  },
};
export default config;
