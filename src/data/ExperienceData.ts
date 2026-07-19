export interface TimelineEntry {
  title: string;
  company: string;
  location: string;
  date: string;
  bullets: string[];
}

export interface EducationEntry {
  title: string;
  company: string;
  location: string;
  date: string;
  description: string;
}

export const timelineData: TimelineEntry[] = [
  {
    title: "Senior Associate Software Engineer",
    company: "JP Morgan Chase",
    location: "Jersey City, NJ",
    date: "January 2025 – present",
    bullets: [
      "Leading end-to-end delivery of the Apple Card × Chase two-way SMS credential — 250K transactions/day, across 4 teams",
      "Rolled out tap-a-card FIDO authentication to 3.5M+ customers",
      "Shipped the platform's first AI capability: AWS Bedrock intent classification inside the auth gateway",
      "Built an LLM-powered log-analysis tool that cut debugging time by 75%+",
    ],
  },
  {
    title: "Associate Software Engineer",
    company: "JP Morgan Chase",
    location: "Jersey City, NJ",
    date: "October 2021 – December 2024",
    bullets: [
      "Migrated IBM MQ to Apache Kafka across a pipeline managing 1M+ daily events",
      "Deconstructed a monolithic application into microservices — 50% fewer production incidents",
      "Upgraded the call-center authentication API from Spring to Spring Boot, +25% performance",
      "Strengthened authentication workflows, reducing fraud incidents by 65%",
    ],
  },
  {
    title: "Junior Software Developer",
    company: "Rapid Filing Services LLC",
    location: "New York, NY",
    date: "March 2018 – February 2020",
    bullets: [
      "Designed an internal software tool that improved team efficiency by 30%",
      "Scripted hashing of all clear-text stored data, reducing vulnerabilities by 50%",
      "Deployed annual tax-bracket and compliance updates across six web apps",
    ],
  },
];

export const educationData: EducationEntry[] = [
  {
    title: "Bachelors Degree of Science in Computer Science",
    company: "Montclair State University",
    location: "Montclair, NJ",
    date: "August 2016 – May 2021",
    description: "AWS Certified Cloud Practitioner (2023-2026)",
  },
];
