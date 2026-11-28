import { SinglePage } from '@/components/SinglePage';
import { site } from '@/content/site';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: `${site.name} | ${site.jobTitle}, ${site.location.city}`,
  absoluteTitle: true,
  description: `${site.name} is a ${site.jobTitle} and Technical Lead in ${site.location.label}. Java, Spring Boot, React and cloud architecture.`,
  path: '/',
});

export default SinglePage;
