import type { NextConfig } from 'next';
const config: NextConfig = { output: process.env.NODE_ENV === 'production' ? 'export' : undefined, trailingSlash: true, images: { unoptimized: true }, devIndicators: false, turbopack: { root: process.cwd() } };
export default config;
