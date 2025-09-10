export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
  highlights: string[];
  category: 'Frontend' | 'Backend' | 'Full-stack' | 'Mobile';
  featured: boolean;
  image?: string;
}

export const projectsData: Project[] = [
  {
    id: 'auth-microservices',
    title: 'Authentication Microservices Platform',
    description: 'Led development of scalable microservices architecture for OTP authentication, serving 200K-300K users daily at JP Morgan Chase.',
    techStack: ['Java 21', 'Spring Boot', 'Apache Kafka', 'CQL', 'Microservices'],
    highlights: [
      'Decomposed monolithic system into 5 microservices',
      'Processed 2-3 million daily events',
      'Reduced user turnover significantly',
      'Implemented contract testing with PactFlow'
    ],
    category: 'Backend',
    featured: true
  },
  {
    id: 'omnichannel-integration',
    title: 'Omnichannel Integration Platform',
    description: 'Architected unified OTP orchestrator connecting digital and non-digital channels for enhanced security and fraud reduction.',
    techStack: ['Java', 'Spring Boot', 'RESTful APIs', 'Apache Kafka', 'AWS'],
    highlights: [
      'Connected digital and non-digital channels',
      'Enhanced phone number verification security',
      'Reduced fraud through unified orchestrator',
      'Improved omnichannel customer experience'
    ],
    category: 'Backend',
    featured: true
  },
  {
    id: 'qr-authentication',
    title: 'QR Code Authentication System',
    description: 'Pioneered innovative QR code authentication using Knock Knock technology for enhanced user experience.',
    techStack: ['Java', 'Spring Boot', 'Knock Knock Technology', 'Mobile Integration'],
    highlights: [
      'Innovative authentication method',
      'Seamless mobile integration',
      'Enhanced user experience',
      'Mentored team through implementation'
    ],
    category: 'Full-stack',
    featured: true
  },
  {
    id: 'performance-testing',
    title: 'Performance Testing Framework',
    description: 'Developed comprehensive performance testing strategies using JMeter and BlazeMeter to identify and resolve system bottlenecks.',
    techStack: ['JMeter', 'BlazeMeter', 'Performance Testing', 'System Optimization'],
    highlights: [
      'Comprehensive testing strategies',
      'Identified system bottlenecks',
      'Enhanced system responsiveness',
      'Improved overall reliability'
    ],
    category: 'Backend',
    featured: false
  },
  {
    id: 'call-center-api',
    title: 'Call Center Authentication API',
    description: 'Upgraded core authentication API from Spring to Spring Boot, achieving 25% performance improvement and resolving memory leaks.',
    techStack: ['Spring Boot', 'Java', 'API Development', 'Performance Optimization'],
    highlights: [
      '25% performance improvement',
      'Resolved memory leaks',
      'Enhanced production logging',
      'Reduced authentication handle times'
    ],
    category: 'Backend',
    featured: false
  },
  {
    id: 'portfolio-website',
    title: 'Personal Portfolio Website',
    description: 'Modern, responsive portfolio website built with Next.js and Chakra UI, featuring smooth animations and optimized performance.',
    techStack: ['Next.js', 'React', 'TypeScript', 'Chakra UI', 'Vercel'],
    githubUrl: 'https://github.com/Alhusseinr/ramialhussein-web',
    liveUrl: 'https://alhusseinr.github.io/ramialhussein-web',
    highlights: [
      'Responsive design',
      'Smooth animations',
      'Modern UI/UX',
      'Optimized performance'
    ],
    category: 'Frontend',
    featured: false
  }
];

export const featuredProjects = projectsData.filter(project => project.featured);
export const allProjects = projectsData;