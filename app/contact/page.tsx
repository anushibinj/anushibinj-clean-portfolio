import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Github, Linkedin, Mail } from '@/components/Icons';
import { site } from '@/content/site';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Contact',
  description: `Contact ${site.name}, ${site.jobTitle} in ${site.location.label}, by email, LinkedIn or GitHub.`,
  path: '/contact/',
});

const rows = [
  { label: 'Email', href: `mailto:${site.email}`, text: site.email, icon: <Mail /> },
  {
    label: 'LinkedIn',
    href: site.linkedin,
    text: 'linkedin.com/in/anushibinj',
    icon: <Linkedin />,
  },
  { label: 'GitHub', href: site.github, text: 'github.com/anushibinj', icon: <Github /> },
];

export default function Contact() {
  return (
    <section className="section">
      <div className="container-x max-w-3xl">
        <Breadcrumbs trail={[{ name: 'Contact', path: '/contact/' }]} />
        <p className="eyebrow">Contact</p>
        <h1 className="!text-[clamp(36px,5vw,64px)]">Contact me</h1>
        <p className="mt-6">
          Email is the fastest way to reach me. I am based in {site.location.label}.
        </p>
        <ul className="mt-12 divide-y divide-line border-y border-line">
          {rows.map((r) => (
            <li key={r.label}>
              <a
                href={r.href}
                className="flex items-center gap-4 py-6 text-ink transition-colors hover:bg-subtle"
              >
                {r.icon}
                <span className="w-24 text-muted">{r.label}</span>
                <span className="[overflow-wrap:anywhere]">{r.text}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
