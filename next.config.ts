import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.lolapavon.es",
        pathname: "/wp-content/uploads/**",
      },
      {
        protocol: "https",
        hostname: "lolapavon.es",
        pathname: "/wp-content/uploads/**",
      },
    ],
  },
  allowedDevOrigins: [
    "preview-chat-c27b65f7-bca9-4291-8a60-1bef3179beab.space.z.ai",
  ],
};

export default nextConfig;
