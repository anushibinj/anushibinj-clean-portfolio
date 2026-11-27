import Link from 'next/link';
import { JsonLd } from './JsonLd';
import { breadcrumbLd } from '@/lib/seo';

export function Breadcrumbs({ trail }: { trail: { name: string; path: string }[] }) {
  const all = [{ name: 'Home', path: '/' }, ...trail];
  return (
    <>
      <JsonLd data={breadcrumbLd(all)} />
      <nav aria-label="Breadcrumb" className="mb-8 text-sm">
        <ol className="flex flex-wrap gap-2">
          {all.map((t, i) => (
            <li key={t.path} className="flex gap-2">
              {i < all.length - 1 ? (
                <Link href={t.path} className="nav-link">
                  {t.name}
                </Link>
              ) : (
                <span aria-current="page" className="text-muted">
                  {t.name}
                </span>
              )}
              {i < all.length - 1 && <span aria-hidden="true">/</span>}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
