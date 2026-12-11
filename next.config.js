/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Always put title, description and canonical in <head>. By default Next.js streams
  // them into <body> for Googlebot and AI crawlers, where canonical is ignored.
  htmlLimitedBots: /.*/,
};

module.exports = nextConfig;
