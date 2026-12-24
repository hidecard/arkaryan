/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
  async redirects() {
    return [
      {
        source: "/projects/zap-lang",
        destination: "/projects/zepa-lang",
        permanent: true,
      },
      {
        source: "/projects/zap-vs-code-ext",
        destination: "/projects/zepa-vs-code-ext",
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;
