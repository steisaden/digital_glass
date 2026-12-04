import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
  skipTrailingSlashRedirect: true,
  async rewrites() {
    return [
      { source: "/products/", destination: "/products/index.html" },
      { source: "/3d/", destination: "/3d/index.html" },
      {
        source: "/guides/treadmill/",
        destination: "/guides/treadmill/index.html",
      },
    ];
  },
};

export default nextConfig;
