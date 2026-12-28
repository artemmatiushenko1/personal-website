const { PHASE_DEVELOPMENT_SERVER } = require('next/constants');

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Firestore's gRPC client breaks when bundled into Server Components
  serverExternalPackages: [
    '@firebase/app',
    '@firebase/firestore',
    '@grpc/grpc-js',
  ],
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'ik.imagekit.io',
      },
      {
        protocol: 'https',
        hostname: 'firebasestorage.googleapis.com',
      },
    ],
    qualities: [75, 100],
    minimumCacheTTL: 31536000,
  },
  turbopack: {
    rules: {
      '*.svg': {
        loaders: [
          {
            loader: '@svgr/webpack',
            options: {
              icon: true,
              svgo: false,
              dimensions: false,
            },
          },
        ],
        as: '*.js',
      },
    },
  },
};

// Files ending with .dev.js are pages only while developing, so the build
// leaves out /admin together with everything it imports
const devConfig = {
  ...nextConfig,
  pageExtensions: ['dev.js', 'js'],
  experimental: {
    ...nextConfig.experimental,
    // Photos are uploaded through a Server Action, which allows 1 MB by default
    serverActions: { bodySizeLimit: '100mb' },
  },
};

module.exports = (phase) =>
  phase === PHASE_DEVELOPMENT_SERVER ? devConfig : nextConfig;
