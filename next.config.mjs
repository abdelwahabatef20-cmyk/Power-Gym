/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return {
      // The whole site is one self-contained page; serve it at the root.
      beforeFiles: [{ source: "/", destination: "/site.html" }],
      afterFiles: [],
      fallback: [],
    };
  },
};
export default nextConfig;
