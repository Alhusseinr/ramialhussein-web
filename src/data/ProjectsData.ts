export interface Project {
  id: string;
  title: string;
  description: string;
  metric?: string;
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
    id: 'apple-card-sms-credential',
    title: 'Two-Way SMS Credential — Apple Card × Chase',
    description: 'Leading end-to-end delivery of a new two-way SMS credential for the Apple Card–Chase integration, scaled to handle 250K transactions per day across 4 partner teams.',
    metric: '250K txn/day',
    techStack: ['Java', 'Spring Boot', 'Apache Kafka', 'AWS', 'Microservices'],
    highlights: [
      'Led discovery, design, and development across 4 teams',
      'Delivered design-to-QA in under a month',
      'Scaled to handle 250K transactions/day',
      'Driving testing and production rollout'
    ],
    category: 'Backend',
    featured: true
  },
  {
    id: 'fido-tap-a-card',
    title: 'Tap-a-Card FIDO Authentication',
    description: 'Delivered a tap-a-card FIDO credential, rolling out passwordless FIDO authentication capabilities to 3.5M+ Chase customers.',
    metric: '3.5M+ customers',
    techStack: ['Java', 'Spring Boot', 'FIDO', 'NFC', 'RESTful APIs'],
    highlights: [
      'Rolled out FIDO authentication to 3.5M+ customers',
      'Phishing-resistant, passwordless credential',
      'Integrated with the core authentication platform',
      'Strengthened fraud posture across channels'
    ],
    category: 'Backend',
    featured: true
  },
  {
    id: 'ai-intent-classification',
    title: 'AI Intent Classification in Authentication Gateway',
    description: 'Delivered the authentication platform\'s first AI capability — classifying customer yes/no intent from inbound text messages within the authentication gateway using AWS Bedrock.',
    metric: 'first AI on platform',
    techStack: ['AWS Bedrock', 'Java', 'Spring Boot', 'LLM', 'Intent Classification'],
    highlights: [
      'First AI capability shipped on the platform',
      'Classifies customer intent from inbound SMS',
      'Runs inline within the authentication gateway',
      'Built on AWS Bedrock foundation models'
    ],
    category: 'Backend',
    featured: true
  },
  {
    id: 'llm-log-analysis',
    title: 'LLM-Powered Log Analysis Tool',
    description: 'Built an internal LLM-powered log-analysis tool that cut debugging time by 75%+, with a UI layer that lets product partners trace flows and report issues without engineering support.',
    metric: '-75% triage time',
    techStack: ['LLM Tooling', 'React', 'TypeScript', 'Splunk', 'Dynatrace'],
    highlights: [
      'Cut debugging time by 75%+ — days of triage into hours',
      'Self-service UI for product partners',
      'Traces flows across distributed services',
      'Used to triage major production code breaks'
    ],
    category: 'Full-stack',
    featured: false
  },
  {
    id: 'otp-vendor-migration',
    title: 'Omnichannel OTP Vendor Migration',
    description: 'Migrated OTP authentication from an external vendor to internal digital tools across Teller, Branch, and Call Center channels, saving millions in vendor costs.',
    metric: '-65% fraud',
    techStack: ['Java', 'Spring Boot', 'RESTful APIs', 'Apache Kafka'],
    highlights: [
      'Saved millions in vendor costs',
      'Unified the omnichannel experience',
      'Covered Teller, Branch, and Call Center channels',
      'Reduced fraud incidents by 65% platform-wide'
    ],
    category: 'Backend',
    featured: false
  },
  {
    id: 'kafka-microservices-migration',
    title: 'Kafka Migration & Microservices Decomposition',
    description: 'Spearheaded migration from IBM MQ to Apache Kafka across a distributed data pipeline managing 1M+ daily events, and deconstructed a monolithic application into microservices.',
    metric: '1M+ events/day',
    techStack: ['Apache Kafka', 'Java', 'Spring Boot', 'Cassandra', 'Microservices'],
    highlights: [
      'Migrated IBM MQ to Kafka across the pipeline',
      'Managed 1M+ daily events',
      'Reduced production incidents by 50%',
      'Significantly improved processing efficiency'
    ],
    category: 'Backend',
    featured: false
  },
  {
    id: 'call-center-api',
    title: 'Call Center Authentication API',
    description: 'Upgraded the core call-center authentication REST API from Spring to Spring Boot, integrating internal libraries and achieving a 25% performance improvement.',
    metric: '+25% performance',
    techStack: ['Spring Boot', 'Java', 'API Development', 'Performance Optimization'],
    highlights: [
      '25% performance improvement',
      'Integrated internal platform libraries',
      'Modernized legacy Spring codebase',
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
