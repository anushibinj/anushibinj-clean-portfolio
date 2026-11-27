import Link from 'next/link';
import type { Project } from '@/content/projects';

export function ProjectCard({ p }: { p: Project }) {
  return (
    <Link href={`/projects/${p.slug}/`} className="card reveal block">
      <h3>{p.title}</h3>
      <p className="mt-3">{p.summary}</p>
      <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tech stack">
        {p.stack.map((s) => (
          <li key={s} className="pill">
            {s}
          </li>
        ))}
      </ul>
    </Link>
  );
}
