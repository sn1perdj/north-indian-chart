/** @type {import('next').NextConfig} */
const isGitHubPagesBuild = process.env.GITHUB_ACTIONS === 'true';
const repositoryName = process.env.GITHUB_REPOSITORY?.split('/')[1] ?? 'north-indian-chart-style';
const repoBasePath =
  process.env.NEXT_PUBLIC_BASE_PATH ??
  (repositoryName.endsWith('.github.io') ? '' : `/${repositoryName}`);

const nextConfig = {
  output: 'export',
  ...(isGitHubPagesBuild && repoBasePath
    ? {
        basePath: repoBasePath,
        assetPrefix: repoBasePath,
      }
    : {}),
  images: {
    unoptimized: true,
  },
};

module.exports = nextConfig;
