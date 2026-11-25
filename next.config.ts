import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [{
      source: "/mejor-ia-para-estudiar",
      destination: "/app/mejor-ia-para-estudiar",
      permanent: true,
    }];
  },
};

export default nextConfig;
