import { site } from '@/content/site';
import { SinglePage } from '@/components/SinglePage';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Contact',
  description: `Contact ${site.name}, ${site.jobTitle} in ${site.location.label}, by email, LinkedIn or GitHub.`,
  path: '/contact/',
});

export default SinglePage;
