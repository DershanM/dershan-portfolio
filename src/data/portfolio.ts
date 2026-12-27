export interface NavItem {
  id: string;
  label: string;
}

export interface SkillCategory {
  title: string;
  subtitle: string;
  accent: 'purple' | 'blue' | 'cyan' | 'orange';
  skills: string[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  duration: string;
  durationSummary: string;
  domain: string;
  highlights: string[];
  tech: string[];
}

export interface ProfessionalProjectItem {
  title: string;
  subtitle: string;
  duration: string;
  domain: string;
  isPrimary?: boolean;
  description: string;
  responsibilities: string[];
  technologies: string[];
  accent: 'purple' | 'cyan';
}

export interface ProjectItem {
  title: string;
  category: string;
  description: string;
  contribution: string;
  technologies: string[];
  accent: 'purple' | 'blue' | 'cyan' | 'orange';
  githubUrl?: string;
  liveUrl?: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  duration: string;
}

export const PORTFOLIO_DATA = {
  personal: {
    name: 'Dershan M',
    initials: 'DM',
    role: 'Java Backend Developer | Java | Spring Boot | REST APIs | SQL',
    headline: 'Engineering Resilient Java & Spring Boot Systems at Enterprise Scale.',
    tagline:
      'Java Backend Developer with ~4 years of experience building high-reliability REST APIs, SQL-backed enterprise banking workflows, and cybersecurity intelligence platforms using Java and Spring Boot.',
    location: 'Thiruvananthapuram, Kerala',
    email: 'dershanm5@gmail.com',
    phoneDisplay: '+91 80780 44893',
    phoneHref: 'tel:+918078044893',
    whatsappUrl: 'https://wa.me/918078044893',
    resumeUrl: '/Dershan_Resume.pdf',
    resumeFileName: 'Dershan_Resume.pdf',
    yearsExperience: '~4 Years',
    linkedinUrl: 'https://www.linkedin.com/in/dershan-m-449266157/',
    githubUrl: 'https://github.com/DershanM',
  },

  navItems: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' },
  ] satisfies NavItem[],

  about: {
    intro:
      'I am a Java Backend Developer specializing in Java, Spring Boot, REST APIs, and SQL for enterprise applications.',
    background:
      'Over nearly four years in production engineering, I have built and maintained mission-critical backend systems across two demanding domains: 3.5 years in enterprise gold-loan banking at Muthoot Pappachan Technology and 7 months in government-focused cybersecurity analytics at CISAI. My work centers on clean business logic, high-throughput REST APIs, SQL query optimization, and rapid root-cause resolution.',
    focusAreas: [
      {
        title: 'Java & Spring Boot Backend',
        description:
          'Designing modular RESTful APIs, microservices, and JPA/Hibernate persistence layers for complex enterprise workflows.',
      },
      {
        title: 'SQL & Analytical Query Tuning',
        description:
          'Optimizing MySQL, ClickHouse, and Elasticsearch queries to handle large datasets, empty-result edge cases, and asynchronous CSV exports.',
      },
      {
        title: 'Production Reliability',
        description:
          'Investigating and resolving 100+ critical production issues using SQL diagnostics, Instana monitoring, and structured debugging.',
      },
      {
        title: 'AI-Assisted Engineering',
        description:
          'Accelerating code exploration, refactoring, and functional validation using OpenAI tools and CISAI Coder with thorough code review.',
      },
    ],
    highlights: [
      { label: 'Experience', value: '~4 Years' },
      { label: 'Production Fixes', value: '100+ Issues' },
      { label: 'Core Stack', value: 'Java & Spring Boot' },
      { label: 'Domains', value: 'Banking & Cybersec' },
    ],
  },

  skillCategories: [
    {
      title: 'Programming Languages',
      subtitle: 'Core backend & querying',
      accent: 'purple',
      skills: ['Java', 'Java 8', 'SQL'],
    },
    {
      title: 'Backend Technologies',
      subtitle: 'APIs, ORM & enterprise logic',
      accent: 'blue',
      skills: [
        'Spring Boot',
        'RESTful APIs',
        'Microservices',
        'Spring Data JPA',
        'Hibernate',
        'Exception Handling',
      ],
    },
    {
      title: 'Databases & Search',
      subtitle: 'Relational, analytical & search engines',
      accent: 'orange',
      skills: [
        'MySQL',
        'ClickHouse',
        'Elasticsearch',
        'Oracle (Foundational)',
        'SQL Query Optimization',
      ],
    },
    {
      title: 'Enterprise & Domain Systems',
      subtitle: 'Banking, reporting & cybersecurity',
      accent: 'cyan',
      skills: [
        'JRXML / Jaspersoft',
        'Gold Loan & Payment Workflows',
        'Security Log & IP Intelligence',
        'Asynchronous CSV Exports',
      ],
    },
    {
      title: 'Monitoring & DevOps',
      subtitle: 'Observability, build & version control',
      accent: 'purple',
      skills: ['Instana', 'Maven', 'Git', 'Gitea', 'Jira'],
    },
    {
      title: 'Tools & Development Practices',
      subtitle: 'Validation, debugging & AI workflows',
      accent: 'cyan',
      skills: [
        'OpenAI Tools',
        'CISAI Coder',
        'API & Functional Validation',
        'Production Debugging',
        'Code Refactoring',
        'Monolithic Architecture',
      ],
    },
  ] satisfies SkillCategory[],

  experience: [
    {
      company: 'CISAI',
      role: 'Software Engineer',
      duration: 'Apr 2026 – 18 Nov 2026',
      durationSummary: '7 months',
      domain: 'Cybersecurity & Threat Intelligence',
      highlights: [
        'Developed and enhanced Java-based REST APIs for cybersecurity applications, supporting correlation-alert workflows and high-volume security data retrieval.',
        'Implemented Elasticsearch backend functionality to filter, search, and retrieve security records matching complex investigation criteria.',
        'Built IP intelligence features integrating IOC status, Tor-node verification, passive DNS (PDNS) history, and geolocation/ASN context.',
        'Optimized ClickHouse queries and engineered asynchronous CSV export workflows to handle large security datasets reliably.',
        'Investigated API issues, debugged backend workflows, and validated edge cases including empty-result scenarios.',
        'Utilized OpenAI tools and CISAI Coder for code exploration, implementation, debugging, and refactoring, reviewing and validating all generated code prior to integration.',
      ],
      tech: ['Java', 'Spring Boot', 'REST APIs', 'Elasticsearch', 'ClickHouse', 'OpenAI Tools'],
    },
    {
      company: 'Muthoot Pappachan Technology',
      role: 'Software Engineer',
      duration: 'Oct 2022 – Apr 2026',
      durationSummary: '3.5 years',
      domain: 'Enterprise Banking & Financial Services',
      highlights: [
        'Contributed to the development and maintenance of enterprise gold-loan banking applications using Java, Spring Boot, REST APIs, and MySQL.',
        'Built and maintained backend business modules for gold-loan processing, customer management, loan records, repayment workflows, interest calculations, and payment transactions.',
        'Worked with Spring Data JPA and Hibernate for object-relational mapping and reliable database interactions.',
        'Supported report generation and banking statements using JRXML/Jaspersoft, reducing manual paperwork and streamlining operations.',
        'Investigated and resolved more than 100 critical production issues through application debugging, SQL-based troubleshooting, and backend fixes.',
        'Monitored application performance using Instana and optimized MySQL queries to improve stability, data consistency, and response times.',
      ],
      tech: ['Java', 'Spring Boot', 'REST APIs', 'JPA / Hibernate', 'MySQL', 'JRXML / Jaspersoft', 'Instana'],
    },
  ] satisfies ExperienceItem[],

  professionalProjects: [
    {
      title: 'Banking Application',
      subtitle: 'Enterprise Gold Loan Management Platform · Muthoot Pappachan Technology',
      duration: '3.5 years',
      domain: 'Banking / Financial Services',
      isPrimary: true,
      description:
        'Core enterprise banking system powering gold-loan processing, customer and loan record management, interest calculation engines, repayment workflows, and payment transactions.',
      responsibilities: [
        'Backend application development and maintenance using Java and Spring Boot.',
        'REST API development enabling reliable data exchange across banking modules.',
        'Banking business workflows covering loan processing, customer and loan management, interest calculations, repayment workflows, and financial transactions.',
        'Database operations, JPA/Hibernate persistence, and MySQL query optimization for stability and performance.',
        'Financial report and customer statement generation using JRXML/Jaspersoft, plus resolving 100+ critical production issues with Instana monitoring.',
      ],
      technologies: [
        'Java',
        'Spring Boot',
        'REST APIs',
        'SQL',
        'MySQL',
        'JPA / Hibernate',
        'JRXML / Jaspersoft',
        'Instana',
      ],
      accent: 'purple',
    },
    {
      title: 'Cybersecurity Application',
      subtitle: 'Cybersecurity Log Analysis & IP Intelligence Platform · CISAI',
      duration: '7 months',
      domain: 'Cybersecurity',
      isPrimary: false,
      description:
        'Government-focused cybersecurity backend platform supporting security log analysis, event correlation, alert processing, and IP threat-intelligence workflows.',
      responsibilities: [
        'Developed Java and Spring Boot REST APIs for security log retrieval, event correlation, and alert processing.',
        'Implemented Elasticsearch filtering and search across large-scale security records.',
        'Built IP intelligence enrichment integrating IOC status, Tor-node verification, passive DNS (PDNS) history, and geolocation/ASN context.',
        'Optimized ClickHouse analytical queries and implemented asynchronous CSV export workflows.',
      ],
      technologies: ['Java', 'Spring Boot', 'REST APIs', 'Elasticsearch', 'ClickHouse'],
      accent: 'cyan',
    },
  ] satisfies ProfessionalProjectItem[],

  supportingProjects: [
    {
      title: 'Enterprise Inventory Management System',
      category: 'Enterprise · Backend',
      description:
        'Inventory-tracking backend system designed to manage stock operations, product records, and transactional consistency.',
      contribution:
        'Implemented core inventory-tracking REST endpoints and optimized relational database queries for reliable stock processing.',
      technologies: ['Java', 'Spring Boot', 'REST APIs', 'MySQL'],
      accent: 'blue',
    },
    {
      title: 'Loan Processing Application',
      category: 'FinTech · Backend',
      description:
        'Backend application built to support structured loan application workflows, validation, and processing logic.',
      contribution:
        'Developed core loan-processing workflows and service-layer business logic using Java and Spring Boot.',
      technologies: ['Java', 'Spring Boot', 'REST APIs'],
      accent: 'orange',
    },
  ] as ProjectItem[],

  education: [
    {
      degree: 'Bachelor of Technology (B.Tech) in Computer Science and Engineering',
      institution: 'MohanDas College of Engineering and Technology',
      duration: '2018 – 2022',
    },
  ] satisfies EducationItem[],
};
