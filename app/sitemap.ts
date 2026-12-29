import type { MetadataRoute } from 'next';

const base = 'https://www.mastergardnerllc.com';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/services', '/gallery', '/reviews', '/service-area', '/about', '/referral', '/contact', '/privacy'].map(
    (path) => ({ url: `${base}${path}` })
  );
}
