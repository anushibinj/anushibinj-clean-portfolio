import Link from 'next/link';
import { site } from '@/content/site';
import { Github, Linkedin } from './Icons';

export function Footer() {
  return (
    <footer className="border-t border-line bg-subtle">
      <div className="container-x section">
        <p className="eyebrow">Get in touch</p>
        <a
          href={`mailto:${site.email}`}
          className="font-display text-[clamp(24px,5vw,56px)] font-bold tracking-tight text-ink [overflow-wrap:anywhere] hover:underline"
        >
          {site.email}
        </a>
        <div className="mt-16 flex flex-col gap-6 border-t border-line pt-8 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. {site.location.label}.
          </p>
          <nav aria-label="Footer" className="flex flex-wrap items-center gap-6">
            <Link href="/about/" className="nav-link">
              About
            </Link>
            <Link href="/projects/" className="nav-link">
              Projects
            </Link>
            <Link href="/experience/" className="nav-link">
              Experience
            </Link>
            <a href={site.github} aria-label="GitHub profile" className="text-ink">
              <Github />
            </a>
            <a href={site.linkedin} aria-label="LinkedIn profile" className="text-ink">
              <Linkedin />
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
