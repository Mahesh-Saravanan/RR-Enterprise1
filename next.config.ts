import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
    images: {
        // Allow external image sources if needed
        remotePatterns: [],
        // Allow unoptimized local images for placeholders
        unoptimized: false,
    },
    // Experimental features
    experimental: {},
};

export default nextConfig;
