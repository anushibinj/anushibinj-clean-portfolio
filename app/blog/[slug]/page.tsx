import { notFound } from 'next/navigation';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { JsonLd } from '@/components/JsonLd';
import { posts } from '@/content/blog';
import { site } from '@/content/site';
import { abs, pageMetadata } from '@/lib/seo';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => posts.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug);
  if (!p) return {};
  return pageMetadata({
    title: p.title,
    description: p.description,
    path: `/blog/${p.slug}/`,
    type: 'article',
    noindex: p.placeholder,
  });
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug);
  if (!p) notFound();
  return (
    <article className="section">
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: p.title,
          description: p.description,
          datePublished: p.date,
          url: abs(`/blog/${p.slug}/`),
          image: abs('/og.png'),
          author: { '@type': 'Person', name: site.name, url: site.url },
        }}
      />
      <div className="container-x max-w-3xl">
        <Breadcrumbs
          trail={[
            { name: 'Blog', path: '/blog/' },
            { name: p.title, path: `/blog/${p.slug}/` },
          ]}
        />
        <time dateTime={p.date} className="eyebrow block">
          {p.date}
        </time>
        <h1 className="!text-[clamp(32px,5vw,56px)]">{p.title}</h1>
        <div className="mt-10 space-y-5">
          {p.body.map((b) => (
            <p key={b}>{b}</p>
          ))}
        </div>
      </div>
    </article>
  );
}
