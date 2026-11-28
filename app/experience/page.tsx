import { site } from '@/content/site';
import { SinglePage } from '@/components/SinglePage';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Experience',
  description: `Experience of ${site.name}, ${site.jobTitle} at ${site.company.name}: microservices, cloud and CI/CD.`,
  path: '/experience/',
});

export default SinglePage;
