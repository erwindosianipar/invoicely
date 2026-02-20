import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["@react-pdf/renderer"],
  devIndicators: false,
  reactStrictMode: true,
};

export default nextConfig;
