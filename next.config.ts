import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // 프로필 사진(외부 이미지) 허용
    remotePatterns: [{ protocol: "https", hostname: "placehold.co" }],
  },
};

export default nextConfig;
