/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    outputFileTracingIncludes: {
      "/**": ["./node_modules/sharp/**/*"],
    },
  },
  reactStrictMode: true,
}

module.exports = nextConfig
