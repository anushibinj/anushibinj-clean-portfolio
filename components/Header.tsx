import Link from 'next/link';
import { site } from '@/content/site';
import { ThemeToggle } from './ThemeToggle';

const links = [
  { href: '/about/', label: 'About' },
  { href: '/projects/', label: 'Projects' },
  { href: '/experience/', label: 'Experience' },
  { href: '/contact/', label: 'Contact' },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg">
      <div className="container-x flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className="font-display font-semibold text-ink"
          aria-label={`${site.name}, home`}
        >
          Anu Shibin
        </Link>
        <nav aria-label="Main">
          <ul className="flex gap-5 text-[15px] sm:gap-8">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="nav-link">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
