import { PortfolioContent } from '../models/portfolio.model';

export const DEFAULT_PORTFOLIO_CONTENT: PortfolioContent = {
  theme: {
    primary: '#a76dff',
    primaryDark: '#6f2bd9',
    accent: '#ff4fa3',
    defaultMode: 'dark'
  },
  brand: {
    shortName: 'M.Y',
    fullName: 'Mawada Yousry',
    email: 'mawadayosry19@gmail.com'
  },
  hero: {
    availability: 'Available for internships and junior opportunities',
    eyebrow: 'Junior MEAN Stack Developer',
    title: 'I build modern web applications with',
    highlight: 'Angular and Node.js.',
    description: 'I develop responsive Angular interfaces and structured RESTful APIs using Node.js, Express and MongoDB, with a strong focus on organized code and clear user experiences.',
    roles: ['Junior MEAN Stack Developer', 'Angular Developer', 'Node.js Back-End Developer', 'Full-Stack Developer'],
    primaryButton: 'Explore my project',
    secondaryButton: 'About me',
    imageUrl: 'profile-placeholder.svg',
    imageAlt: 'Portrait of Mawada Yousry',
    stats: [
      { value: 'MEAN', label: 'Primary specialization' },
      { value: 'Angular', label: 'Front-end focus' },
      { value: 'Node.js', label: 'Back-end focus' }
    ]
  },
  about: {
    kicker: 'About me',
    heading: 'Building complete applications from interface to API.',
    lead: 'I’m a Junior MEAN Stack Developer focused on building responsive, maintainable and user-friendly web applications.',
    paragraphs: [
      'My experience includes Angular, TypeScript, Node.js, Express, MongoDB and Mongoose, along with RESTful APIs, JWT authentication, route guards, interceptors, reactive forms and responsive interfaces.',
      'I enjoy turning requirements into organized features, connecting the front end with reliable APIs and continuously improving my problem-solving and software development skills.'
    ],
    signature: 'Mawada Yousry',
    cards: [
      { icon: 'A', title: 'Angular Front End', description: 'Responsive interfaces, services, route guards, interceptors and reactive forms.', technologies: 'Angular · TypeScript · Bootstrap' },
      { icon: 'N', title: 'Node.js Back End', description: 'Structured RESTful APIs with authentication, authorization and validation.', technologies: 'Node.js · Express · JWT' },
      { icon: 'M', title: 'MongoDB Data Layer', description: 'Mongoose schemas, relationships and organized application data flows.', technologies: 'MongoDB · Mongoose · Postman' }
    ]
  },
  education: {
    kicker: 'Education & Training',
    heading: 'Academic learning supported by practical training.',
    intro: 'My university studies and technical training support my development work across front-end and back-end technologies.',
    items: [
      { period: 'Current', degree: 'Software Engineering', place: 'Egyptian Russian University', description: 'Studying software engineering, programming, databases, data structures, algorithms and problem solving.' },
      { period: '2026', degree: 'MEAN Stack Development Track', place: 'National Telecommunication Institute (NTI)', description: 'Practical training in Angular, Node.js, Express, MongoDB, RESTful APIs and full-stack application development.' },
      { period: '2025', degree: 'Front-End Development Training', place: 'Information Technology Institute (ITI)', description: 'Practical front-end training focused on building responsive web interfaces using core web technologies.' }
    ]
  },
  skills: {
    kicker: 'Technical skills',
    heading: 'A practical stack for full-stack development.',
    groups: [
      { title: 'Front End', number: '01', skills: ['Angular', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Bootstrap', 'Reactive Forms', 'RxJS'] },
      { title: 'Back End', number: '02', skills: ['Node.js', 'Express.js', 'RESTful APIs', 'JWT', 'Authentication', 'Authorization', 'Validation'] },
      { title: 'Database & Tools', number: '03', skills: ['MongoDB', 'Mongoose', 'Git', 'GitHub', 'Postman', 'VS Code', 'API Testing'] },
      { title: 'Programming Foundations', number: '04', skills: ['Python', 'C++', 'Java', 'C#', 'OOP', 'Data Structures', 'Algorithms', 'Problem Solving'] }
    ]
  },
  work: {
    kicker: 'Training & practical experience',
    heading: 'Learning through real implementation.',
    items: [
      { period: '2026', role: 'Full-Stack E-Commerce Developer', company: 'Personal MEAN Stack Project', description: 'Developed an e-commerce platform with authentication, role-based authorization, product and category management, cart functionality, order lifecycle management, customer profiles, multiple addresses, testimonials and an admin dashboard.', tags: ['Angular', 'Node.js', 'Express', 'MongoDB'] },
      { period: '2026', role: 'MEAN Stack Trainee', company: 'NTI', description: 'Completed practical training covering full-stack development with Angular, Node.js, Express, MongoDB and RESTful APIs.', tags: ['MEAN Stack', 'APIs', 'Full Stack'] },
      { period: '2025', role: 'Front-End Development Trainee', company: 'ITI', description: 'Built responsive front-end interfaces and strengthened practical skills in web development fundamentals.', tags: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'] }
    ]
  },
  projects: {
    kicker: 'Featured project',
    heading: 'A complete e-commerce platform built with the MEAN Stack.',
    intro: 'This project demonstrates my ability to connect a responsive Angular interface with secure APIs and structured MongoDB data.',
    items: [
      {
        number: '01',
        title: 'Full E-Commerce Platform',
        type: 'Featured MEAN Stack Project',
        description: 'A complete fashion e-commerce platform with customer and admin workflows across the front end, backend and database.',
        features: ['JWT authentication and role-based authorization', 'Product and category management', 'Smart cart and checkout workflow', 'Order lifecycle and stock management', 'Profiles and multiple delivery addresses', 'Testimonials and admin dashboard'],
        technologies: ['Angular', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Mongoose'],
        preview: 'store',
        featured: true,
        liveUrl: '',
        codeUrl: ''
      }
    ]
  },
  cta: {
    kicker: 'Let’s connect',
    heading: 'Open to internship and junior development opportunities.',
    description: 'I’m currently seeking a Junior MEAN Stack, Full-Stack, Angular or Back-End Developer opportunity where I can contribute and continue growing.',
    buttonText: 'Contact me by email'
  },
  socials: {
    linkedin: '',
    github: ''
  }
};
