/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['images.unsplash.com', 'via.placeholder.com'],
    unoptimized: false,
  },
  experimental: {
    optimizePackageImports: ['framer-motion', 'swiper'],
  },
}

module.exports = nextConfig

