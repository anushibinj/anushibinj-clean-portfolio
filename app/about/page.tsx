import { Breadcrumbs } from '@/components/Breadcrumbs';
import { site } from '@/content/site';
import { experience, education, certifications } from '@/content/experience';
import { skills } from '@/content/skills';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'About',
  description: `Experience, skills and education of ${site.name}, ${site.jobTitle} at ${site.company.name} in ${site.location.label}.`,
  path: '/about/',
});

export default function About() {
  return (
    <>
      <section className="section">
        <div className="container-x max-w-3xl">
          <Breadcrumbs trail={[{ name: 'About', path: '/about/' }]} />
          <p className="eyebrow">About</p>
          <h1 className="!text-[clamp(36px,5vw,64px)]">About me</h1>
          <div className="mt-8 space-y-5">
            {site.longBio.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-subtle">
        <div className="container-x max-w-3xl">
          <p className="eyebrow">Experience</p>
          <h2 className="mb-12">Career at OpenText</h2>
          <ol className="space-y-12">
            {experience.map((r) => (
              <li key={r.period} className="reveal">
                <article>
                  <p className="text-sm text-muted">{r.period}</p>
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

      <section className="section">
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

      <section className="section bg-subtle">
        <div className="container-x grid gap-16 md:grid-cols-2">
          <div>
            <p className="eyebrow">Education</p>
            <h2 className="mb-8">Education</h2>
            <ul className="space-y-6">
              {education.map((e) => (
                <li key={e.degree}>
                  <h3>{e.degree}</h3>
                  <p>
                    {e.school}, {e.year}
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow">Certifications</p>
            <h2 className="mb-8">Certifications</h2>
            <ul className="space-y-6">
              {certifications.map((c, i) => (
                <li key={i}>
                  <h3>{c.name}</h3>
                  <p>
                    {c.issuer}, {c.year}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
