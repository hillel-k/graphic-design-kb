import { createMDX } from 'fumadocs-mdx/next';
import { execSync } from 'node:child_process';

const withMDX = createMDX();

function git(cmd, fallback) {
  try {
    return execSync(cmd, { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim() || fallback;
  } catch {
    return fallback;
  }
}
const buildSha = (process.env.GITHUB_SHA || git('git rev-parse HEAD', 'dev')).slice(0, 7);
const buildNumber = git('git rev-list --count HEAD', '0');
const buildTime = new Date().toISOString();

const isProd = process.env.NODE_ENV === 'production';
const isNetlify = process.env.NETLIFY === 'true';
const basePath = isProd && !isNetlify ? '/graphic-design-kb' : '';

/** @type {import('next').NextConfig} */
const config = {
  output: 'export',
  basePath,
  assetPrefix: basePath,
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
    NEXT_PUBLIC_BUILD_SHA: buildSha,
    NEXT_PUBLIC_BUILD_NUMBER: buildNumber,
    NEXT_PUBLIC_BUILD_TIME: buildTime,
  },
  reactStrictMode: true,
};

export default withMDX(config);
