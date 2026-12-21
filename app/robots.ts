import type { MetadataRoute } from 'next';

const base = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.RENDER_EXTERNAL_URL ||
  'https://jmtacademy-web.onrender.com'
).replace(/\/$/, '');

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{
      userAgent: '*',
      allow: '/',
      disallow: [
        '/admin', '/teacher', '/student', '/portal', '/learn/', '/api/',
        '/auth/', '/reset-password', '/login', '/register', '/forgot-password', '/apply',
      ],
    }],
    sitemap: base + '/sitemap.xml',
    host: base,
  };
}
