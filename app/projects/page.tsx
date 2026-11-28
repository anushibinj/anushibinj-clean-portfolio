import { site } from '@/content/site';
import { SinglePage } from '@/components/SinglePage';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Projects',
  description: `Selected projects by ${site.name}: microservices, cloud, CI/CD and AI integration with Java, Spring Boot and React.`,
  path: '/projects/',
});

export default SinglePage;
