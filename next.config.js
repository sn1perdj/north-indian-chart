/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  distDir: 'dist',
  basePath: '/north-indian-chart',
  assetPrefix: '/north-indian-chart',
  images: {
    unoptimized: true,
  },
};

module.exports = nextConfig;
