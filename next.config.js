/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // 예전 자기소개 페이지 주소로 들어오면 경력기술서로 이동
  async redirects() {
    return [{ source: '/about-me', destination: '/career', permanent: true }]
  },
  images: {
    domains: [
      'www.notion.so',
      'images.unsplash.com',
      's3.us-west-2.amazonaws.com',
      'prod-files-secure.s3.us-west-2.amazonaws.com',
      'dondoncalc.com',
      'dicedom.poscoun.workers.dev'
    ]
  }
}

module.exports = nextConfig
