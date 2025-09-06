import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactStrictMode: true,
  images: {
    domains: ['png.pngtree.com'], // replace with your actual Supabase bucket URL
  },
};

export default nextConfig;
