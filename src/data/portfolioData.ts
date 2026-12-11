export interface ExperienceItem {
    id: string;
    code: string;
    role: string;
    company: string;
    duration: string;
    location: string;
    focus: string;
    highlights: string[];
    stack: string[];
    isCurrent?: boolean;
}

export interface SkillDomain {
    id: string;
    code: string;
    title: string;
    subtitle: string;
    description: string;
    items: { name: string; context: string }[];
}

export interface FeaturedProject {
    id: number;
    name: string;
    description: string;
    html_url: string;
    homepage: string;
    language: string;
    stargazers_count: number;
    topics: string[];
    category: 'Systems' | 'Frontend' | 'Crio';
    updated_at?: string;
}

export const PROFILE = {
    name: 'Gurpreet Singh',
    handle: 'gurpreet1961',
    role: 'Software Engineer',
    company: 'ADP',
    location: 'Hyderabad, India',
    email: 'gurpreet012guru@gmail.com',
    github: 'https://github.com/gurpreet1961',
    linkedin: 'https://www.linkedin.com/in/gurpreet-singh-50790a1ab/',
    leetcode: 'https://leetcode.com/gurpreet1961/',
    twitter: 'https://twitter.com/Gurpreet_gs1961',
    crio: 'https://www.crio.do/learn/portfolio/gurpreet012guru/',
    resume: 'https://drive.google.com/file/d/10x1r1hcas68V1Iwei_J7TbFInZ3P233c/view?usp=sharing',
} as const;

export const CORE_PILLARS = [
    {
        code: '01',
        title: 'Distributed Backends',
        detail: 'Java, Spring Boot, Apache Kafka, Redis & Enterprise HCM APIs',
    },
    {
        code: '02',
        title: 'Cloud & Observability',
        detail: 'Jenkins CI/CD pipelines, Dynatrace telemetry & high-availability infra',
    },
    {
        code: '03',
        title: 'Security & Frontend Craft',
        detail: 'AppSec auditing, React, TypeScript & modern web interfaces',
    },
] as const;

export const EXPERIENCES: ExperienceItem[] = [
    {
        id: 'adp-swe',
        code: '01 / PRESENT',
        role: 'Software Engineer',
        company: 'ADP',
        duration: 'Apr 2026 – Present',
        location: 'Hyderabad',
        focus: 'Building resilient, cloud-backed Enterprise Human Capital Management services at scale.',
        highlights: [
            'Architecting and maintaining scalable backend services supporting enterprise HCM workflows',
            'Collaborating across agile squads on cloud infrastructure reliability and clean service boundaries',
        ],
        stack: ['Enterprise HCM Systems', 'Scalable Backend Services', 'Cloud Infrastructure', 'Agile Development'],
        isCurrent: true,
    },
    {
        id: 'gl-dev',
        code: '02 / 2026',
        role: 'Software Developer',
        company: 'GlobalLogic (Hitachi Group)',
        duration: 'Jan 2026 – Apr 2026',
        location: 'Hyderabad',
        focus: 'Led microservices architecture decisions and backend technical strategy.',
        highlights: [
            'Drove microservices architecture design and cross-service contract alignment',
            'Provided technical leadership on backend strategy and system scalability',
        ],
        stack: ['Microservices Architecture', 'Technical Leadership', 'Backend Strategy', 'System Design'],
    },
    {
        id: 'gl-ase',
        code: '03 / 2024–25',
        role: 'Associate Software Engineer',
        company: 'GlobalLogic (Hitachi Group)',
        duration: 'Aug 2024 – Dec 2025',
        location: 'Hyderabad',
        focus: 'Scaled production Java Spring Boot & Kafka services with Redis caching and Dynatrace telemetry.',
        highlights: [
            'Accelerated service latency via Redis caching layers and targeted backend profiling',
            'Automated CI/CD delivery pipelines with Jenkins and monitored production health via Dynatrace',
            'Built event-driven workflows using Java Spring Boot and Apache Kafka with strong security posture',
        ],
        stack: ['Java Spring Boot', 'Kafka', 'Redis', 'Jenkins CI/CD', 'Dynatrace', 'Security'],
    },
    {
        id: 'gl-trainee',
        code: '04 / 2024',
        role: 'Trainee Software Engineer',
        company: 'GlobalLogic (Hitachi Group)',
        duration: 'Mar 2024 – Aug 2024',
        location: 'Hyderabad',
        focus: 'Established clean code foundations and distributed systems fluency.',
        highlights: [
            'Applied clean code principles and agile engineering workflows across production modules',
            'Resolved defects to strengthen service stability and learned distributed systems fundamentals',
        ],
        stack: ['Clean Code', 'Distributed Systems', 'Agile / Scrum', 'Stability'],
    },
    {
        id: 'accenture-intern',
        code: '05 / 2023',
        role: 'Security Associate Intern',
        company: 'Accenture',
        duration: 'Apr 2023 – Sep 2023',
        location: 'Gurgaon',
        focus: 'Evaluated application security posture, vulnerabilities, and enterprise compliance.',
        highlights: [
            'Conducted application security reviews and vulnerability assessments',
            'Performed risk analysis against enterprise compliance frameworks',
        ],
        stack: ['Application Security', 'Vulnerability Assessment', 'Risk Analysis', 'Compliance Standards'],
    },
];

export const SKILL_DOMAINS: SkillDomain[] = [
    {
        id: 'backend',
        code: 'DOMAIN // 01',
        title: 'Backend & Distributed Systems',
        subtitle: 'Event-driven & enterprise services',
        description: 'Designing fault-tolerant microservices, high-throughput event pipelines, and low-latency caching layers.',
        items: [
            { name: 'Java & Spring Boot', context: 'Production microservices' },
            { name: 'Apache Kafka', context: 'Event-driven messaging' },
            { name: 'Redis', context: 'In-memory caching' },
            { name: 'Node.js & Express', context: 'RESTful backend APIs' },
            { name: 'MongoDB', context: 'Document persistence' },
            { name: 'System Design', context: 'Scalable architecture' },
        ],
    },
    {
        id: 'frontend',
        code: 'DOMAIN // 02',
        title: 'Frontend & Interactive Web',
        subtitle: 'Responsive interfaces & motion',
        description: 'Crafting fast, accessible React applications with strict TypeScript architecture and smooth motion.',
        items: [
            { name: 'React 19', context: 'Component architecture' },
            { name: 'TypeScript', context: 'Strict end-to-end types' },
            { name: 'Framer Motion', context: 'Scroll choreography' },
            { name: 'Tailwind CSS', context: 'Design systems' },
            { name: 'Redux', context: 'Predictable state' },
            { name: 'HTML5 & CSS3', context: 'Semantic web' },
        ],
    },
    {
        id: 'cloud',
        code: 'DOMAIN // 03',
        title: 'DevOps, Cloud & Observability',
        subtitle: 'CI/CD automation & telemetry',
        description: 'Shipping reliable software with automated pipelines, deep APM observability, and disciplined tooling.',
        items: [
            { name: 'Jenkins', context: 'CI/CD automation' },
            { name: 'Dynatrace', context: 'Production observability' },
            { name: 'Cloud Infrastructure', context: 'Enterprise deployment' },
            { name: 'Git & GitHub', context: 'Version control' },
            { name: 'Postman', context: 'API verification' },
            { name: 'Vite', context: 'Modern build tooling' },
        ],
    },
    {
        id: 'security',
        code: 'DOMAIN // 04',
        title: 'Security & Problem Solving',
        subtitle: 'AppSec & algorithmic rigor',
        description: 'Combining Accenture security training with consistent algorithmic practice on LeetCode.',
        items: [
            { name: 'Application Security', context: 'Threat-aware coding' },
            { name: 'Vulnerability Assessment', context: 'Risk mitigation' },
            { name: 'Data Structures', context: 'Optimal storage' },
            { name: 'Algorithms', context: 'Time & space efficiency' },
            { name: 'Compliance Standards', context: 'Enterprise readiness' },
            { name: 'LeetCode Practice', context: 'Continuous DSA sharpening' },
        ],
    },
];

export const CRIO_PROJECTS: FeaturedProject[] = [
    {
        id: 9991,
        name: 'QKart Frontend',
        description:
            'Full-featured e-commerce frontend engineered in React with REST API product catalog synchronization, cart persistence, and responsive checkout flows.',
        html_url: PROFILE.crio,
        homepage: PROFILE.crio,
        language: 'React',
        stargazers_count: 0,
        topics: ['crio', 'ecommerce', 'rest-api', 'react'],
        category: 'Crio',
    },
    {
        id: 9992,
        name: 'XBoard',
        description:
            'Dynamic news feed aggregator with multi-source filtering, sorting, and clean DOM state management built with vanilla JavaScript, HTML5, and CSS3.',
        html_url: PROFILE.crio,
        homepage: '',
        language: 'JavaScript',
        stargazers_count: 0,
        topics: ['crio', 'news-aggregator', 'dom-manipulation'],
        category: 'Crio',
    },
];

export const FALLBACK_GITHUB_PROJECTS: FeaturedProject[] = [
    {
        id: 8881,
        name: 'my-portfolio',
        description:
            'Scroll-animated developer portfolio built with React 19, TypeScript, Framer Motion, and live GitHub & LeetCode telemetry.',
        html_url: `${PROFILE.github}/my-portfolio`,
        homepage: '',
        language: 'TypeScript',
        stargazers_count: 0,
        topics: ['react', 'typescript', 'framer-motion', 'portfolio'],
        category: 'Frontend',
    },
];
