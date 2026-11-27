import { notFound } from 'next/navigation';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { JsonLd } from '@/components/JsonLd';
import { projects } from '@/content/projects';
import { site } from '@/content/site';
import { abs, pageMetadata } from '@/lib/seo';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  return pageMetadata({
    title: p.title,
    description: p.summary,
    path: `/projects/${p.slug}/`,
    noindex: p.placeholder,
  });
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) notFound();
  return (
    <article className="section">
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'CreativeWork',
          name: p.title,
          description: p.summary,
          url: abs(`/projects/${p.slug}/`),
          author: { '@type': 'Person', name: site.name, url: site.url },
          keywords: p.stack.join(', '),
        }}
      />
      <div className="container-x max-w-3xl">
        <Breadcrumbs
          trail={[
            { name: 'Projects', path: '/projects/' },
            { name: p.title, path: `/projects/${p.slug}/` },
          ]}
        />
        <p className="eyebrow">Project</p>
        <h1 className="!text-[clamp(32px,5vw,56px)]">{p.title}</h1>
        <p className="mt-6 text-lg">{p.summary}</p>
        <dl className="mt-10 grid gap-6 border-y border-line py-8 sm:grid-cols-2">
          <div>
            <dt className="eyebrow !mb-1">Role</dt>
            <dd>{p.role}</dd>
          </div>
          <div>
            <dt className="eyebrow !mb-1">Outcome</dt>
            <dd>{p.outcome}</dd>
          </div>
        </dl>
        <div className="mt-10 space-y-5">
          {p.description.map((d) => (
            <p key={d}>{d}</p>
          ))}
        </div>
        <h2 className="mt-12 !text-2xl">Tech stack</h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {p.stack.map((s) => (
            <li key={s} className="pill">
              {s}
            </li>
          ))}
        </ul>
        {p.links.length > 0 && (
          <ul className="mt-8 flex gap-3">
            {p.links.map((l) => (
              <li key={l.href}>
                <a className="btn" href={l.href}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}
