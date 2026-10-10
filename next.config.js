/**
 * @type {import('next').NextConfig}
 */
const nextConfig = {
  // 明确 workspace 根，避免误判到 /Users/leo（其下有 package-lock.json）
  // 否则 CSS/module 解析会去错误的 node_modules 找，导致 react-notion-x 样式 404
  turbopack: {
    root: __dirname
  },
  allowedDevOrigins: ['10.0.111.99'],
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      { protocol: 'https', hostname: '**.notion.so' },
      { protocol: 'https', hostname: '**.notion-static.com' },
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'www.notion.so' }
    ]
  }
}

module.exports = nextConfig
