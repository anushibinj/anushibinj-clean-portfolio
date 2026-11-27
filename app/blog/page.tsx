import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { posts } from '@/content/blog';
import { site } from '@/content/site';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Blog',
  description: `Articles by ${site.name} on Java, Spring Boot, React, architecture and engineering leadership.`,
  path: '/blog/',
});

export default function Blog() {
  return (
    <section className="section">
      <div className="container-x max-w-3xl">
        <Breadcrumbs trail={[{ name: 'Blog', path: '/blog/' }]} />
        <p className="eyebrow">Blog</p>
        <h1 className="!text-[clamp(36px,5vw,64px)]">Blog</h1>
        <ul className="mt-12 divide-y divide-line border-y border-line">
          {posts.map((p) => (
            <li key={p.slug} className="py-8">
              <time dateTime={p.date} className="text-sm text-muted">
                {p.date}
              </time>
              <h2 className="mt-1 !text-2xl">
                <Link href={`/blog/${p.slug}/`} className="nav-link">
                  {p.title}
                </Link>
              </h2>
              <p className="mt-2">{p.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
