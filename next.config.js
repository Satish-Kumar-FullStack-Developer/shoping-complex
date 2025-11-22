/** @type {import('next').NextConfig} */
const nextConfig = {
  // TypeScript configuration
  typescript: {
    tsconfigPath: './tsconfig.json'
  },
  
  // React configuration
  reactStrictMode: true,
  poweredByHeader: false,
  
  // Image optimization for better performance
  images: {
    unoptimized: false,
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**'
      }
    ]
  },
  
  // Build optimization
  distDir: '.next',
  output: 'standalone',
  compress: true,
  
  // Performance optimization
  experimental: {
    optimizePackageImports: ['@mui/icons-material', '@mui/material', 'lucide-react']
  },
  
  // Security headers
  headers: async () => {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff'
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY'
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block'
          }
        ]
      }
    ];
  },
  
  // Alias configuration
  turbopack: {
    resolveAlias: {
      '@': './src'
    }
  }
};

module.exports = nextConfig;