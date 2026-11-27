import type { Metadata } from 'next';
import { site } from '@/content/site';

export const ogImage = {
  url: '/og.png',
  width: 1200,
  height: 630,
  alt: `${site.name}, ${site.jobTitle}`,
};
export const abs = (path: string) => new URL(path, site.url).toString();

export function pageMetadata(opts: {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
  type?: 'website' | 'article';
  absoluteTitle?: boolean;
}): Metadata {
  const title = opts.absoluteTitle ? { absolute: opts.title } : opts.title;
  const full = opts.absoluteTitle ? opts.title : `${opts.title} | ${site.name}`;
  return {
    title,
    description: opts.description,
    alternates: { canonical: opts.path },
    robots: opts.noindex ? { index: false, follow: true } : undefined,
    openGraph: {
      title: full,
      description: opts.description,
      url: opts.path,
      siteName: site.name,
      type: opts.type ?? 'website',
      locale: 'en_IN',
      images: [ogImage],
    },
    twitter: {
      card: 'summary_large_image',
      title: full,
      description: opts.description,
      images: [ogImage.url],
    },
  };
}

export const breadcrumbLd = (trail: { name: string; path: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: trail.map((t, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: t.name,
    item: abs(t.path),
  })),
});
