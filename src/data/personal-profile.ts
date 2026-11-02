export interface ExperienceItem {
    period: string;
    role: string;
    organization: string;
    location: string;
    description: string;
    highlights: string[];
    stack: string[];
}

export interface EducationItem {
    period: string;
    degree: string;
    institution: string;
    location: string;
    notes?: string;
}

export interface PersonalProfile {
    name: string;
    title: string;
    location: string;
    experienceYears: string;
    summary: string;
    cvPath: string;
    socials: {
        github: string;
        linkedin: string;
        email: string;
    };
    skills: {
        category: string;
        skills: string[];
    }[];
    coreStack: string[];
    education: EducationItem[];
    experience: ExperienceItem[];
}

export const personalProfile: PersonalProfile = {
    name: 'Michael Mills Ngaira',
    title: 'AI & RAG Engineer',
    location: 'Nairobi, Kenya',
    experienceYears: '~3 years',
    summary:
        'Software engineer with ~3 years of production experience specializing in Retrieval-Augmented Generation (RAG) pipelines, agentic workflows, and distributed backend systems. Experienced in structuring deterministic document ingestion, vector retrieval with cosine guardrails, and building full-stack web applications with Node.js/TypeScript, PostgreSQL, and React/Next.js.',
    cvPath: '/cv-michael-mills.pdf',
    socials: {
        github: 'https://github.com/mikemills254',
        linkedin: 'https://www.linkedin.com/in/mills-mike/',
        email: 'mike@mills.co.ke',
    },
    coreStack: [
        'Node.js',
        'TypeScript',
        'NestJS',
        'Next.js',
        'React',
        'Prisma',
        'PostgreSQL',
        'Redis',
        'BullMQ',
        'Docker',
        'AWS',
        'LangChain',
        'Pinecone',
    ],
    skills: [
        {
            category: 'AI & RAG Systems',
            skills: ['LangChain', 'Pinecone', 'Vector Embeddings', 'Hybrid Search', 'Guardrail Engineering', 'LLM Integration', 'Prompt Architecture'],
        },
        {
            category: 'Backend & Data',
            skills: ['Node.js', 'TypeScript', 'NestJS', 'PostgreSQL', 'Prisma ORM', 'Redis', 'BullMQ Queueing', 'REST & GraphQL APIs'],
        },
        {
            category: 'Frontend & Web',
            skills: ['React', 'Next.js', 'Tailwind CSS', 'Progressive Web Apps (PWA)', 'State Management', 'HTML5/Semantic Web'],
        },
        {
            category: 'DevOps & Infrastructure',
            skills: ['Docker', 'AWS (ECS, S3, CloudFront)', 'CI/CD Pipelines', 'Linux Administration', 'Performance Profiling'],
        },
    ],
    education: [
        {
            period: '2019 — 2023',
            degree: 'BSc. Computer Science',
            institution: 'Maasai Mara University',
            location: 'Narok / Nairobi, Kenya',
            notes: 'Coursework in Data Structures, Algorithms, Distributed Systems, Database Management Systems, and Software Engineering.',
        },
    ],
    experience: [
        {
            period: '2023 — Present',
            role: 'Founder & Lead Systems Engineer',
            organization: 'Mills (mills.co.ke)',
            location: 'Nairobi, Kenya',
            description:
                'Architecting custom RAG systems, agentic workflows, and full-stack web platforms for Kenyan SMEs, civic organizations, and international clients.',
            highlights: [
                'Engineered the RAG query engine for Sauti ya Bajeti, recognized by the Open Government Partnership (OGP) for civic budget access.',
                'Designed a modular vector search ingestion pipeline that cut development time for subsequent civic knowledge tools by ~50%.',
                'Developed and deployed production full-stack web applications, business platforms, and inventory systems.',
            ],
            stack: ['TypeScript', 'Node.js', 'NestJS', 'LangChain', 'Pinecone', 'PostgreSQL', 'Redis', 'Docker', 'AWS'],
        },
        {
            period: '2022 — 2023',
            role: 'Software Engineer',
            organization: 'Engineering Contracts & Products',
            location: 'Nairobi, Kenya',
            description:
                'Built backend services, RESTful APIs, and database models for inventory management, service business platforms, and web applications.',
            highlights: [
                'Implemented role-based access control (RBAC) and third-party accounting integrations for multi-location service businesses.',
                'Constructed hospital pharmacy dispensing and stock tracking portal with real-time alerting to prevent stockouts and expiry waste.',
            ],
            stack: ['Node.js', 'TypeScript', 'React', 'PostgreSQL', 'MongoDB', 'Docker'],
        },
    ],
};
