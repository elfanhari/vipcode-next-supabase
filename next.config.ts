import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactStrictMode: true,
  images: {
    domains: ['png.pngtree.com', 'i.pravatar.cc'], // replace with your actual Supabase bucket URL
  },
};

export default nextConfig;
