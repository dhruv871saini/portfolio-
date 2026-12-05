/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Serve the static portfolio page at the site root
  async rewrites() {
    return { beforeFiles: [{ source: "/", destination: "/portfolio.html" }] };
  },
};
module.exports = nextConfig;
