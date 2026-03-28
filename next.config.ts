import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "http", hostname: "localhost", port: "8000" },
      { protocol: "http", hostname: "127.0.0.1", port: "8000" },
      { protocol: "http", hostname: "lighthouse-labs.local", port: "8000" },
      { protocol: "http", hostname: "187.124.47.182" },
      { protocol: "https", hostname: "cms.lighthouse-labs.be" },
    ],
  },
};

export default nextConfig;
