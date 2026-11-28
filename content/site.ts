// Career start: Oct 2016 (first role in content/experience.ts). Whole years only.
const careerStart = new Date(2016, 9, 1);
const now = new Date();
export const yearsOfExperience =
  now.getFullYear() - careerStart.getFullYear() - (now < new Date(now.getFullYear(), 9, 1) ? 1 : 0);

export const site = {
  url: 'https://anushibinj.fastorial.dev',
  name: 'Anu Shibin Joseph Raj',
  jobTitle: 'Lead Software Engineer',
  tagline: 'Technical Lead and Software Architect building Java, Spring Boot and React systems.',
  company: { name: 'OpenText', url: 'https://www.opentext.com' },
  location: { city: 'Hyderabad', region: 'Telangana', country: 'IN', label: 'Hyderabad, India' },
  email: 'anushibin007@gmail.com',
  linkedin: 'https://www.linkedin.com/in/anushibinj',
  github: 'https://github.com/anushibinj',
  // TODO: replace with a real photo (square, at least 800px) and update the file name.
  photo: '/images/anu-shibin-profile-pic.jpeg',
  keywords: [
    'Anu Shibin Joseph Raj',
    'Anu Shibin',
    'Java Technical Lead',
    'Software Architect',
    'Spring Boot',
    'React',
    'Hyderabad',
  ],
  shortBio:
    'I am a Lead Software Engineer at OpenText in Hyderabad. I lead a team of 8 engineers and build scalable Java, Spring Boot and React applications.',
  longBio: [
    `I am a Technical Lead and Software Architect with more than ${yearsOfExperience} years of experience leading engineering teams and delivering scalable enterprise applications end to end.`,
    'I work hands-on with Java, Spring Boot, Node.js and TypeScript. I am comfortable with microservices, APIs, databases and system integrations on AWS, Azure and Google Cloud. I also have working knowledge of C# and .NET.',
    'I lead a team of 8 engineers and still write code and review code every week. My focus is application security, performance and reliability.',
    'I explore AI-enabled development, and I care about mentoring and software development best practices. I hold a Master of Technology in Software Systems from BITS Pilani.',
  ],
};

export const sameAs = [site.linkedin, site.github];
