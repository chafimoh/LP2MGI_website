import type { NextConfig } from "next";

// Your Supabase project ref, e.g. "abcdefghijklmnop"
// Read from env so it can be set per-environment without changing this file.
const supabaseProjectRef = (process.env.NEXT_PUBLIC_SUPABASE_URL ?? "")
  .replace(/^https?:\/\//, "")
  .split(".")[0];

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      // Supabase Storage public bucket
      {
        protocol: "https",
        hostname: `${supabaseProjectRef}.supabase.co`,
        pathname: "/storage/v1/object/public/**",
      },
      // Allow any https image for flexibility (e.g. external profile photos)
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
};

export default nextConfig;
