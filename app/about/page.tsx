import { site } from '@/content/site';
import { SinglePage } from '@/components/SinglePage';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'About',
  description: `Experience, skills and education of ${site.name}, ${site.jobTitle} at ${site.company.name} in ${site.location.label}.`,
  path: '/about/',
});

export default SinglePage;
