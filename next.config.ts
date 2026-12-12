import type { NextConfig } from "next"

const nextConfig: NextConfig = {
      images: { remotePatterns: [ { protocol: 'https', hostname: 'cf.bstatic.com', port: '', pathname: '/**', }, ], },
}

export default nextConfig
