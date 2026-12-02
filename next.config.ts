/** @type {import('next').NextConfig} */

const basePath =
  process.env.NEXT_PUBLIC_BASE_PATH ??
  (process.env.NODE_ENV === "production" ? "/ecomm" : "");

const nextConfig = {
  output: "export",

  images: {
    unoptimized: true,
  },

  trailingSlash: true,

  basePath,
  assetPrefix: basePath ? `${basePath}/` : undefined,

  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },

  async rewrites() {
    return [
      {
        source: "/v1/:path*",
        destination: "https://ecomm-api-pue0.onrender.com/v1/:path*",
      },
    ];
  },
};

module.exports = nextConfig;
