import Link from 'next/link';
import type { Project } from '@/content/projects';

const svg = { width: 18, height: 18, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.75, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true } as const;

export function ProjectCard({ p }: { p: Project }) {
  const gh = p.links.find((l) => l.label === 'GitHub');
  const live = p.links.find((l) => l.label === 'Live');
  return (
    <div className="card reveal lift flex flex-col">
      <h3>{p.title}</h3>
      <p className="mt-3">{p.summary}</p>
      <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tech stack">
        {p.stack.map((s) => (
          <li key={s} className="pill">
            {s}
          </li>
        ))}
      </ul>
      <div className="mt-auto flex justify-end gap-2 pt-6">
        {gh && (
          <a href={gh.href} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label={`Open ${p.title} GitHub repo`} title="GitHub repo">
            <svg {...svg}><path d="M9 19c-4 1.5-4-2-6-2m12 4v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12 12 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" /></svg>
          </a>
        )}
        {live && (
          <a href={live.href} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label={`Open ${p.title} live site`} title="Live site">
            <svg {...svg}><path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /></svg>
          </a>
        )}
        <Link href={`/projects/${p.slug}/`} className="icon-btn" aria-label={`View more details about ${p.title}`} title="More details">
          <svg {...svg}><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8v.01" /></svg>
        </Link>
      </div>
    </div>
  );
}
