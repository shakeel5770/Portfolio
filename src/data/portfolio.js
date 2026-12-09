const BASE = import.meta.env.BASE_URL;

// ======== EDIT YOUR DETAILS HERE ========
export const profile = {
  name: 'Muhammad Shakeel',
  role: 'Software Engineer & ML Engineer',
  intro:
    'I build fast, reliable web and mobile applications and turn data into intelligent features with machine learning.',
  // put your picture in the "public" folder (for example public/profile.jpg) and change this name
  photo: `${BASE}pic.png`,
  github: 'https://github.com/shakeel5770',
  linkedin: 'https://www.linkedin.com/in/muhammad-shakeel-80045a3a3/',
  email: 'muhammadshakeelsalee@gmail.com',
  phone: '+92 302 5248877',
  location: 'Lodhran, Pakistan',
};

export const about = [
  'I am Muhammad Shakeel, a Software Engineer and Machine Learning Engineer. I enjoy turning ideas into complete products, from a clean React interface to a REST API and the data pipeline behind it.',
  'I have built multi-tenant business systems and a POS at a company as a React JS frontend developer, and I have also delivered my own products and client projects. On the ML side I work with Python, data analysis libraries and model training.',
  'I care about clean code, performance and careful debugging, and I like learning tools that help me ship better software.',
];

export const skills = [
  { title: 'Frontend and Mobile', items: ['React JS', 'React Native'] },
  { title: 'Backend', items: ['Node JS', 'Python', 'Make REST APIs', 'Integrate APIs into frontend'] },
  { title: 'Engineering', items: ['Optimization', 'Debugging'] },
  { title: 'Data Analysis', items: ['NumPy', 'Pandas', 'Matplotlib'] },
  { title: 'Machine Learning', items: ['Scikit-learn', 'PyTorch'] },
];

// link / code: add the live URL or GitHub URL of a project to show its button
export const projects = [
  {
    title: 'Attendance Management System',
    type: 'Project',
    description: 'A system to manage and track attendance with a React JS interface, a Django backend and a PostgreSQL database.',
    tech: ['React JS', 'Django', 'PostgreSQL'],
    link: '',
    code: '',
  },
  {
    title: 'Estatify SaaS Platform',
    type: 'SaaS',
    description:
      'A Shopify-style platform for real estate agencies. Agencies get their own website and domain, post plots and houses, and customers browse them on the agency site. Includes a super admin portal.',
    tech: ['MongoDB', 'Express', 'React', 'Node JS'],
    link: '',
    code: '',
  },
  {
    title: 'Eugentumax',
    type: 'Client project',
    description: 'A startup website built for a client so he could present his work and get more projects. Built with React JS and deployed live.',
    tech: ['React JS'],
    link: '',
    code: '',
  },
  {
    title: 'SAMS',
    type: 'Company work',
    description: 'A tenant-based (multi-tenant) system built at a company, where I worked as a frontend developer using React JS.',
    tech: ['React JS', 'Multi-tenant'],
    link: '',
    code: '',
  },
  {
    title: 'POS System',
    type: 'Company work',
    description: 'A point of sale application built at a company. I developed the frontend with React JS.',
    tech: ['React JS'],
    link: '',
    code: '',
  },
];

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];
