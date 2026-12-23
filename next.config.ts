import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
    images: {
    domains: ["www.tanishq.co.in", "picsum.photos"],
     remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/dopwdqyo2/image/upload/**",
      },
    ],
  },
};

export default nextConfig;
