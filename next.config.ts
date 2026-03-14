import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "i.imgur.com", // Add this
      },
      {
        protocol: "https",
        hostname: "imgur.com",   // Add this too
      },
    ],
  },
};

export default nextConfig;