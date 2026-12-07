/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    // Old multi-page routes now live as sections on the home page.
    return [
      { source: "/work", destination: "/projects", permanent: false },
      { source: "/research", destination: "/research/stress-detection", permanent: false },
      { source: "/dilly", destination: "/#dilly", permanent: true },
      { source: "/services", destination: "/#services", permanent: true },
      { source: "/contact", destination: "/#contact", permanent: true },
      // "Writing" was renamed to "Stories".
      { source: "/writing", destination: "/stories", permanent: true },
      { source: "/writing/:slug", destination: "/stories/:slug", permanent: true },
    ];
  },
};
module.exports = nextConfig;
