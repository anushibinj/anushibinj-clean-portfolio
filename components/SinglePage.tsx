import Image from 'next/image';
import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { ProjectCard } from '@/components/ProjectCard';
import { ScrollRouter } from '@/components/ScrollRouter';
import { ArrowRight, Github, Linkedin, Mail } from '@/components/Icons';
import { site, sameAs, yearsOfExperience } from '@/content/site';
import { projects } from '@/content/projects';
import { skills } from '@/content/skills';
import { experience, education, certifications, tenure } from '@/content/experience';
import { abs } from '@/lib/seo';

const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  jobTitle: site.jobTitle,
  url: site.url,
  image: abs('/og.png'),
  worksFor: { '@type': 'Organization', name: site.company.name, url: site.company.url },
  address: {
    '@type': 'PostalAddress',
    addressLocality: site.location.city,
    addressRegion: site.location.region,
    addressCountry: site.location.country,
  },
  alumniOf: education.map((e) => ({ '@type': 'CollegeOrUniversity', name: e.school })),
  sameAs,
  knowsAbout: skills.flatMap((g) => g.items),
};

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

// Every top-level route renders this same page; ScrollRouter scrolls to the matching section.
export function SinglePage() {
  return (
    <>
      <ScrollRouter />
      <JsonLd data={person} />
      <section id="home" className="section">
        <div className="container-x grid items-center gap-12 md:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="eyebrow hero-1">
              {site.jobTitle} · {site.company.name} · {site.location.label}
            </p>
            <h1 className="hero-1">{site.name}</h1>
            <p className="hero-2 mt-6 max-w-xl text-lg">{site.tagline}</p>
            <div className="hero-3 mt-10 flex flex-wrap gap-3">
              <Link href="/contact/" className="btn btn-primary">
                Contact me <ArrowRight />
              </Link>
              <Link href="/projects/" className="btn">
                View projects
              </Link>
            </div>
          </div>
          <Image
            src={site.photo}
            alt={`Portrait of ${site.name}`}
            width={800}
            height={800}
            priority
            className="hero-2 w-full max-w-sm justify-self-center rounded-xl border border-line md:justify-self-end"
          />
        </div>
      </section>

      <section id="about" className="section">
        <div className="container-x max-w-3xl">
          <p className="eyebrow">About</p>
          <h2>About me</h2>
          <div className="mt-8 space-y-5">
            {site.longBio.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      <section id="experience" className="section bg-subtle">
        <div className="container-x max-w-3xl">
          <p className="eyebrow">Experience</p>
          <h2 className="mb-12">{yearsOfExperience}+ Years of Software Engineering Experience</h2>
          <ol className="space-y-12">
            {experience.map((r) => (
              <li key={r.period} className="reveal">
                <article>
                  <p className="text-sm text-muted">
                    {r.period} ({tenure(r.period)})
                  </p>
                  <h3 className="mt-1">
                    {r.title}, {r.company}
                  </h3>
                  <ul className="mt-4 list-disc space-y-2 pl-5">
                    {r.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="projects" className="section">
        <div className="container-x">
          <p className="eyebrow">Projects</p>
          <h2>Projects</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {projects.map((p) => (
              <ProjectCard key={p.slug} p={p} />
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-subtle">
        <div className="container-x">
          <p className="eyebrow">Skills</p>
          <h2 className="mb-12">Technical skills</h2>
          <dl className="grid gap-8 md:grid-cols-2">
            {skills.map((g) => (
              <div key={g.group} className="card reveal">
                <dt className="font-display text-lg font-semibold text-ink">{g.group}</dt>
                <dd className="mt-3">{g.items.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section">
        <div className="container-x grid gap-16 md:grid-cols-2">
          <div>
            <p className="eyebrow">Education</p>
            <h2 className="mb-8">Education</h2>
            <ul className="space-y-6">
              {education.map((e) => (
                <li key={e.degree} className="flex items-center gap-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={e.logo}
                    alt=""
                    width={48}
                    height={48}
                    loading="lazy"
                    decoding="async"
                    className="h-12 w-12 shrink-0 rounded-full border border-black/10 bg-subtle object-cover"
                  />
                  <div>
                    <h3>{e.degree}</h3>
                    <p>
                      {e.school}, {e.year}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow">Certifications</p>
            <h2 className="mb-8">Certifications</h2>
            <ul className="space-y-6">
              {certifications.map((c, i) => (
                <li key={i} className="flex items-center gap-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={c.logo}
                    alt=""
                    width={48}
                    height={48}
                    loading="lazy"
                    decoding="async"
                    className="h-12 w-12 shrink-0 rounded-full border border-black/10 bg-subtle object-cover"
                  />
                  <div>
                    <h3>{c.name}</h3>
                    <p>
                      {c.issuer}, {c.year}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section id="contact" className="section bg-subtle">
        <div className="container-x max-w-3xl">
          <p className="eyebrow">Contact</p>
          <h2>Contact me</h2>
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
    </>
  );
}
