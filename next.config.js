const path = require('path')

/** @type {import('next').NextConfig} */
const isProd = process.env.NODE_ENV === 'production'

const nextConfig = {
  outputFileTracingRoot: path.join(__dirname),
  ...(isProd
    ? { output: 'export' }
    : {
        async rewrites() {
          return [
            {
              source: '/api/:path*',
              destination:
                'https://quinn-fleur-portfolio.quinndelafleur.workers.dev/api/:path*',
            },
          ]
        },
      }),
  images: {
    unoptimized: true,
  },
}

module.exports = nextConfig
