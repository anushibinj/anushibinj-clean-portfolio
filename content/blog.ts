export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string; // YYYY-MM-DD
  body: string[];
  /** TODO: set to false once the post is real. Placeholders get noindex and no sitemap entry. */
  placeholder: boolean;
};

export const posts: Post[] = [
  {
    slug: 'todo-first-post',
    title: 'TODO: First blog post title',
    description: 'TODO: One-sentence summary of the first post.',
    date: '2026-01-01',
    body: ['TODO: Write the post here. Each string in this list is one paragraph.'],
    placeholder: true,
  },
  {
    slug: 'todo-second-post',
    title: 'TODO: Second blog post title',
    description: 'TODO: One-sentence summary of the second post.',
    date: '2026-01-02',
    body: ['TODO: Write the post here. Each string in this list is one paragraph.'],
    placeholder: true,
  },
];
