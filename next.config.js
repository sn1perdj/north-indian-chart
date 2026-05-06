/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  distDir: 'dist',
  basePath: process.env.NODE_ENV === 'production' ? '/north-indian-chart-style' : '',
  assetPrefix: process.env.NODE_ENV === 'production' ? '/north-indian-chart-style' : '',
  images: {
    unoptimized: true,
  },
};

module.exports = nextConfig;
