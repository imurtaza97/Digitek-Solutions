/** @type {import('next').NextConfig} */
const isVercel = process.env.VERCEL === '1';
const adminBasePath =
  process.env.NEXT_PUBLIC_ADMIN_BASE_PATH !== undefined
    ? process.env.NEXT_PUBLIC_ADMIN_BASE_PATH
    : isVercel
      ? '/admin'
      : '';

const nextConfig = {
  ...(adminBasePath ? { basePath: adminBasePath } : {}),
  env: {
    NEXT_PUBLIC_ADMIN_BASE_PATH: adminBasePath,
  },
  transpilePackages: ['@digitek/shared', '@digitek/database'],
  serverExternalPackages: ['mongoose', 'bcryptjs'],
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
      {
        protocol: 'http',
        hostname: '**',
      },
    ],
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
