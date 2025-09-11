/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true
  },
  basePath: process.env.VERCEL ? '' : (process.env.NODE_ENV === 'production' ? '/ramialhussein-web' : ''),
  assetPrefix: process.env.VERCEL ? '' : (process.env.NODE_ENV === 'production' ? '/ramialhussein-web' : ''),
}

module.exports = nextConfig;