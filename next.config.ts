/** @type {import('next').NextConfig} */
const nextConfig = {
  // On force Next.js à utiliser Webpack au lieu de Turbopack
  experimental: {
    turbo: {
      rules: {}, // nécessaire sinon Next refuse
    },
  },
  reactStrictMode: true,
}

module.exports = nextConfig
