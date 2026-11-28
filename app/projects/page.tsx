import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ProjectCard } from '@/components/ProjectCard';
import { projects } from '@/content/projects';
import { site } from '@/content/site';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Projects',
  description: `Selected projects by ${site.name}: microservices, cloud, CI/CD and AI integration with Java, Spring Boot and React.`,
  path: '/projects/',
});

export default function Projects() {
  return (
    <section className="section">
      <div className="container-x">
        <Breadcrumbs trail={[{ name: 'Projects', path: '/projects/' }]} />
        <p className="eyebrow">Projects</p>
        <h1 className="!text-[clamp(36px,5vw,64px)]">Projects</h1>
        <h2 className="sr-only">All projects</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {projects.map((p) => (
            <ProjectCard key={p.slug} p={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
