/** @type {import('next').NextConfig} */
module.exports = {
  reactStrictMode: true,
  transpilePackages: ['react-loader-spinner'],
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
