export type Role = { title: string; company: string; period: string; points: string[] };

export const experience: Role[] = [
  {
    title: 'Lead Software Engineer',
    company: 'OpenText',
    period: 'Mar 2024 – Present',
    points: [
      'Lead and mentor a cross-functional full-stack team of 8 engineers, owning architecture, design, hands-on coding and delivery of scalable Java Spring Boot and React.js applications.',
      'Modernized a major product from monolith to microservices, improving scalability and maintainability, with system integrations and APIs across services.',
      'Drive cloud adoption and DevOps by implementing containerization (Docker, Kubernetes) on cloud platforms and automating CI/CD pipelines for faster, reliable releases.',
      'Engineered integration of AI endpoints into multiple projects, using AI-enabled development tools (Cursor, Claude, Copilot, IntelliJ) to automate workflows and improve system intelligence.',
      'Conduct regular code reviews to enforce coding standards and application security, performance and reliability across frontend and backend teams.',
      'Provide on-call production support and resolve issues within defined SLAs.',
    ],
  },
  {
    title: 'Senior Software Engineer',
    company: 'OpenText',
    period: 'Jan 2022 – Feb 2024',
    points: [
      'Architected and developed full-stack applications with React, Spring Boot, and message queuing systems like RabbitMQ and Kafka to ensure scalability and reliability.',
      'Designed and maintained scalable APIs and robust frontend components, improving user experience and system performance.',
      'Implemented CI/CD automation and streamlined deployment processes to accelerate release cycles.',
    ],
  },
  {
    title: 'Software Engineer',
    company: 'OpenText',
    period: 'Jan 2020 – Dec 2021',
    points: [
      'Led architecture and onboarding for new projects, emphasizing scalable full-stack design and maintainability.',
      'Acted as Build Advocate for multiple products, supporting full-stack development and deployment pipelines.',
      'Mentored new hires and junior developers across frontend and backend technologies.',
    ],
  },
  {
    title: 'Associate Software Engineer',
    company: 'OpenText',
    period: 'Mar 2017 – Dec 2019',
    points: [
      'Developed and maintained full-stack Java EE applications, focusing on backend logic, database integration, and frontend UI components.',
      'Served as Security Advocate and Scrum Master, promoting compliance, agile practices, and continuous improvement within teams.',
    ],
  },
  {
    title: 'Engineering Intern',
    company: 'OpenText',
    period: 'Oct 2016 – Mar 2017',
    points: [
      'Worked on product integration, adding support for a new database on an existing product.',
    ],
  },
];

export const education = [
  { degree: 'Master of Technology in Software Systems', school: 'BITS Pilani', year: '2024' },
  {
    degree: 'Bachelor of Engineering in Computer Science & Engineering',
    school: 'Anna University',
    year: '2017',
  },
];

// TODO: replace with real certifications. Placeholders are hidden from search engines' structured data.
export const certifications = [
  { name: 'TODO: Certification name', issuer: 'TODO: Issuer', year: 'TODO: Year' },
  { name: 'TODO: Certification name', issuer: 'TODO: Issuer', year: 'TODO: Year' },
];
