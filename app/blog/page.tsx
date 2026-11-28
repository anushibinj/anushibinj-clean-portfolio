import { site } from '@/content/site';
import { SinglePage } from '@/components/SinglePage';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Blog',
  description: `Articles by ${site.name} on Java, Spring Boot, React, architecture and engineering leadership.`,
  path: '/blog/',
});

export default SinglePage;
