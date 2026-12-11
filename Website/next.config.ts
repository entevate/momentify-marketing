import type { NextConfig } from "next";

/**
 * Short, shareable media links for press releases and social posts.
 * Videos live on Vercel Blob (too large for git). Redirects, not rewrites:
 * a rewrite proxies through the CDN, which can cache a browser's 2-byte
 * range probe and serve it to everyone. Temporary (307) so a link can be
 * repointed to a re-cut video without breaking anything already published.
 */
const VIDEOS = "https://xedoksge1hfgxtza.public.blob.vercel-storage.com/videos";
const MEDIA_REDIRECTS = [
  { source: "/media/legends-partnership.mp4", destination: `${VIDEOS}/momentify/texas-legends-partnership-6c71f1d3-16x9.mp4` },
  { source: "/media/legends-partnership-vertical.mp4", destination: `${VIDEOS}/momentify/texas-legends-partnership-6c71f1d3-9x16.mp4` },
  { source: "/media/legends-partnership-thumbnail.jpg", destination: `${VIDEOS}/momentify/texas-legends-partnership-2da2f552-thumbnail.jpg` },
  { source: "/media/legends-partnership-vertical-cover.jpg", destination: `${VIDEOS}/momentify/texas-legends-partnership-2da2f552-9x16-cover.jpg` },
  { source: "/media/legends-press-release.pdf", destination: "/press/texas-legends-momentify-press-release.pdf" },
];

const nextConfig: NextConfig = {
  // @sparticuz/chromium-min and puppeteer-core must not be webpack-bundled
  // or server routes will fail at runtime. Mark them external so Next
  // leaves them resolved by Node at request time.
  serverExternalPackages: ["@sparticuz/chromium-min", "puppeteer-core"],
  async redirects() {
    return MEDIA_REDIRECTS.map((r) => ({ ...r, permanent: false }));
  },
};

export default nextConfig;
