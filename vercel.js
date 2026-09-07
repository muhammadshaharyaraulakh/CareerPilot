/**
 * Vercel Image Optimization & Deployment Configuration
 * JobPilot SPA
 */
export default {
  cleanUrls: true,
  rewrites: [
    {
      source: "/(.*)",
      destination: "/index.html",
    },
  ],
  headers: [
    {
      source: "/images/(.*)",
      headers: [
        {
          key: "Cache-Control",
          value: "public, max-age=31536000, immutable",
        },
      ],
    },
    {
      source: "/assets/(.*)",
      headers: [
        {
          key: "Cache-Control",
          value: "public, max-age=31536000, immutable",
        },
      ],
    },
  ],
  images: {
    sizes: [320, 640, 768, 1024, 1280],
    minimumCacheTTL: 31536000,
    formats: ["image/avif", "image/webp"],
  },
};
