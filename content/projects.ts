export type Project = {
  slug: string;
  title: string;
  summary: string;
  description: string[];
  stack: string[];
  role: string;
  outcome: string;
  links: { label: string; href: string }[];
  /** TODO: set to false once the details are real. Placeholders get noindex and no sitemap entry. */
  placeholder: boolean;
};

export const projects: Project[] = [
  {
    slug: 'monolith-to-microservices',
    title: 'Monolith to microservices migration',
    summary: 'Moved a major OpenText product from a monolith to microservices.',
    description: [
      'TODO: Describe the product, the problem with the monolith and how you split it.',
      'The work covered system integrations and APIs across the new services.',
    ],
    stack: ['Java', 'Spring Boot', 'REST APIs', 'Docker'],
    role: 'Lead Software Engineer',
    outcome: 'Better scalability and maintainability. TODO: add numbers if you can share them.',
    links: [],
    placeholder: true,
  },
  {
    slug: 'containerization-and-cicd',
    title: 'Containerization and CI/CD automation',
    summary: 'Containers on cloud platforms with automated pipelines for faster releases.',
    description: [
      'TODO: Describe the platform, the pipeline stages and what changed for the team.',
      'The work moved applications to Docker and Kubernetes and automated build and release steps.',
    ],
    stack: ['Docker', 'Kubernetes', 'CI/CD', 'Terraform'],
    role: 'Lead Software Engineer',
    outcome: 'Faster and more reliable releases. TODO: add release frequency or time saved.',
    links: [],
    placeholder: true,
  },
  {
    slug: 'ai-endpoint-integration',
    title: 'AI endpoint integration',
    summary: 'Added AI endpoints to multiple projects to automate workflows.',
    description: [
      'TODO: Describe which workflows were automated and which AI services were used.',
      'The team also used AI-enabled development tools to speed up delivery.',
    ],
    stack: ['Java', 'Node.js', 'TypeScript', 'n8n'],
    role: 'Lead Software Engineer',
    outcome: 'Automated workflows and better system intelligence. TODO: add specifics.',
    links: [],
    placeholder: true,
  },
];
