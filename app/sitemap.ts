import type { MetadataRoute } from 'next';
import { site } from '@/content/site';
import { projects } from '@/content/projects';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const at = (path: string) => `${site.url}${path}`;
  return [
    ...['/', '/about/', '/experience/', '/projects/', '/contact/'].map((p) => ({ url: at(p) })),
    ...projects.filter((p) => !p.placeholder).map((p) => ({ url: at(`/projects/${p.slug}/`) })),
  ];
}
