import Image from 'next/image';
import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { ProjectCard } from '@/components/ProjectCard';
import { ArrowRight } from '@/components/Icons';
import { site, sameAs } from '@/content/site';
import { projects } from '@/content/projects';
import { featuredSkills, skills } from '@/content/skills';
import { education } from '@/content/experience';
import { pageMetadata, abs } from '@/lib/seo';

export const metadata = pageMetadata({
  title: `${site.name} | ${site.jobTitle}, ${site.location.city}`,
  absoluteTitle: true,
  description: `${site.name} is a ${site.jobTitle} and Technical Lead in ${site.location.label}. Java, Spring Boot, React and cloud architecture.`,
  path: '/',
});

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

export default function Home() {
  return (
    <>
      <JsonLd data={person} />
      <section className="section">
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

      <section className="section bg-subtle">
        <div className="container-x reveal max-w-3xl">
          <p className="eyebrow">About</p>
          <h2>10+ years building enterprise software</h2>
          <p className="mt-6">{site.shortBio}</p>
          <Link href="/about/" className="btn mt-8">
            Read more about me
          </Link>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <p className="eyebrow">Projects</p>
          <h2 className="mb-12">Selected work</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {projects.map((p) => (
              <ProjectCard key={p.slug} p={p} />
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-subtle">
        <div className="container-x">
          <p className="eyebrow">Skills</p>
          <h2 className="mb-10">Technologies I work with</h2>
          <ul className="flex flex-wrap gap-3">
            {featuredSkills.map((s) => (
              <li key={s} className="pill bg-bg !px-4 !py-1.5">
                {s}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container-x reveal max-w-3xl">
          <p className="eyebrow">Contact</p>
          <h2>Looking for a technical lead or architect?</h2>
          <p className="mt-6">Send me a short note about the role and I will reply by email.</p>
          <Link href="/contact/" className="btn btn-primary mt-8">
            Contact me <ArrowRight />
          </Link>
        </div>
      </section>
    </>
  );
}
