import type { MetadataRoute } from 'next';
import { site } from '@/content/site';
import { projects } from '@/content/projects';
import { posts } from '@/content/blog';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const at = (path: string) => `${site.url}${path}`;
  return [
    ...['/', '/about/', '/projects/', '/blog/', '/contact/'].map((p) => ({ url: at(p) })),
    ...projects.filter((p) => !p.placeholder).map((p) => ({ url: at(`/projects/${p.slug}/`) })),
    ...posts
      .filter((p) => !p.placeholder)
      .map((p) => ({ url: at(`/blog/${p.slug}/`), lastModified: p.date })),
  ];
}
