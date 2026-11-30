/** Plain Next.js build (no static export): /api/lead runs on the server and sends form leads to Telegram. */
const nextConfig = {
  images: { unoptimized: true },
  trailingSlash: false,
};
export default nextConfig;
