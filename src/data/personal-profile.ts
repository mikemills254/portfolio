// Source of truth: Michael's CV. Keep this in step with public/cv-michael-mills.pdf.
// Deliberately leaves out years of experience, phone number and references.

export interface ExperienceItem {
    period: string;
    role: string;
    organization: string;
    location?: string;
    description: string;
    highlights: string[];
    stack: string[];
}

export interface EarlierRole {
    period: string;
    role: string;
    organization: string;
    description: string;
}

export interface Publication {
    title: string;
    venue: string;
    year: string;
    type: string;
    doi: string;
    url: string;
    authors: string[];
    /** How the profile owner's name appears in the author list */
    authorAs: string;
    role: string;
    summary: string;
    howItWorks: string;
    study: string;
    findings: { value: string; label: string }[];
    quote: { text: string; source: string };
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
    earlierExperience: EarlierRole[];
    publications: Publication[];
}

export const personalProfile: PersonalProfile = {
    name: 'Michael Mills Ngaira',
    title: 'AI Engineer & Full-Stack Developer',
    location: 'Nairobi, Kenya',
    summary:
        'AI and full-stack software engineer who designs and delivers secure, scalable software across backend, frontend, cloud and AI. I build LLM-powered products, Retrieval-Augmented Generation (RAG) systems and AI tools for enterprises with Node.js, TypeScript, Python and SQL databases, and ship them to production on AWS and Azure.',
    cvPath: '/Michael Mills Ngaira.pdf',
    socials: {
        github: 'https://github.com/mikemills254',
        linkedin: 'https://www.linkedin.com/in/mills-mike/',
        // Personal address for recruiters (matches the CV). The studio uses mike@mills.co.ke.
        email: 'mikemills930@gmail.com',
    },
    coreStack: [
        'TypeScript',
        'Node.js',
        'Python',
        'React',
        'React Native',
        'PostgreSQL',
        'MongoDB',
        'Redis',
        'LangChain',
        'Pinecone',
        'Docker',
        'AWS',
        'Azure',
    ],
    skills: [
        {
            category: 'AI & Machine Learning',
            skills: ['LangChain', 'Pinecone', 'Chroma', 'Weaviate', 'Embedding models', 'RAG systems', 'LLM integration', 'Prompt engineering'],
        },
        {
            category: 'Backend & Data',
            skills: ['Node.js', 'TypeScript', 'Python', 'RESTful APIs', 'Authentication systems', 'PostgreSQL', 'MongoDB', 'Redis', 'Firebase'],
        },
        {
            category: 'Frontend & Mobile',
            skills: ['React', 'React Native', 'Expo', 'Redux Toolkit', 'Tailwind CSS', 'Bootstrap', 'HTML & CSS'],
        },
        {
            category: 'Cloud, DevOps & Tools',
            skills: ['AWS', 'Azure', 'Docker', 'Coolify', 'Render', 'CI/CD', 'GitHub', 'Postman', 'Figma'],
        },
    ],
    education: [
        {
            period: '2023',
            degree: 'BSc. Computer Science',
            institution: 'Maasai Mara University',
            location: 'Narok, Kenya',
            notes: 'Second Class Honours.',
        },
    ],
    experience: [
        {
            period: '2025 — Present',
            role: 'AI & RAG Engineer (Full Stack)',
            organization: 'ColMusk Limited',
            description:
                'Building AI-powered enterprise applications with Retrieval-Augmented Generation, vector databases and large language models for knowledge management and customer support.',
            highlights: [
                'Built an enterprise AI knowledge platform for semantic search and context-aware answers across large document repositories, owning the full pipeline from ingestion and chunking to embeddings, vector search and guarded LLM responses.',
                'Developed an AI assistant that gives finance professionals policy-grounded answers from financial regulations, budget frameworks and audit guidelines, with domain-specific prompting and a secure AWS deployment.',
                'Architected a reusable internal library for RAG systems (ingestion, chunking, embeddings, retrieval) that cut development time for new AI applications by about 50%.',
                'Guide developer trainees through AI application development.',
            ],
            stack: ['Node.js', 'TypeScript', 'LangChain', 'Pinecone', 'OpenAI', 'GPT-4', 'AWS', 'Azure', 'Docker'],
        },
        {
            period: 'Oct 2024 — Dec 2025',
            role: 'Software Developer (Backend)',
            organization: 'Liquid Hack Group',
            description:
                'Built and maintained APIs, optimized database performance and supported the deployment and stability of web applications.',
            highlights: [
                'Developed the backend APIs for a POS and business management platform for salons and barbershops: bookings, staff profiles, inventory and transactions.',
                'Implemented role-based access control and a Zoho Books integration for automated financial tracking and reporting.',
                'Ran deployments and server operations on Coolify to keep APIs stable and environments reliable.',
            ],
            stack: ['Node.js', 'TypeScript', 'MongoDB', 'REST APIs', 'Zoho Books API', 'Docker', 'Coolify'],
        },
        {
            period: 'Oct 2023 — Oct 2024',
            role: 'Software Developer',
            organization: 'Graph Technologies',
            description:
                'Built and improved web portals for hospital operations, pharmacy inventory and day-to-day staff workflows.',
            highlights: [
                'Developed a pharmacy management portal for medicine inventory, prescription dispensing and procurement.',
                'Added real-time stock monitoring and expiry-date tracking, and optimized database queries for speed and regulatory compliance.',
            ],
            stack: ['Node.js', 'TypeScript', 'PostgreSQL', 'React', 'Tailwind CSS', 'Docker', 'Figma'],
        },
    ],
    earlierExperience: [
        {
            period: 'Jan — Jul 2024',
            role: 'Backend Software Developer',
            organization: 'Hadi & Company',
            description:
                'Built secure backend services, authentication and scalable APIs for mobile and web apps, with query optimization and automated testing.',
        },
        {
            period: 'Apr — Jul 2023',
            role: 'Industrial Training',
            organization: 'Kenya Urban Roads Authority',
            description: 'Hardware maintenance, operating system installs, network setup and IT support for staff workstations.',
        },
    ],
    // Figures are from the paper's summary table (Table I).
    publications: [
        {
            title: 'AI and Wanjiku: Using AI to Bridge Budget Transparency and Civic Engagement in Kenya in Taita Taveta and Kwale Counties',
            venue: 'IEEE AFRICON',
            year: '2025',
            type: 'Peer-reviewed conference paper',
            doi: '10.1109/AFRICON66545.2025.11533790',
            url: 'https://doi.org/10.1109/AFRICON66545.2025.11533790',
            authors: [
                'Candy Maingi',
                'James Muraguri',
                'Hillary Liech',
                'Njeri Ngaruiya',
                'Mike Ngaira',
                'Daniel Ndirangu',
                'Vincent Marsh',
            ],
            authorAs: 'Mike Ngaira',
            role: 'Co-author, as a software developer on the ColMusk team behind Sauti ya Bajeti.',
            summary:
                'A field study of Sauti ya Bajeti ("Voice of the Budget"), an AI civic platform that turns Kenya’s long, technical budget documents into plain-language answers. The research shows it improved citizens’ budget understanding, built trust in public finance data and increased civic engagement.',
            howItWorks:
                'Budgets, audit reports and policies are cleaned and split into passages in English and Swahili, embedded and indexed in a vector database. Questions sent through WhatsApp or the web retrieve the most relevant passages, and a GPT model writes a grounded, plain-language answer from them.',
            study: 'Workshops with 38 participants in Kwale and Taita Taveta counties, 10 in-depth interviews, and observation at a community baraza in Voi.',
            findings: [
                { value: '87%', label: 'found the budget information they needed' },
                { value: '72%', label: 'trusted the AI’s answers' },
                { value: '79%', label: 'used it to check or correct misinformation (Taita Taveta; 72% in Kwale)' },
                { value: '70%+', label: 'said they would now attend public budget forums' },
            ],
            quote: {
                text: 'I didn’t trust AI at first, but when it gave me the same hospital figures I found in the county budget PDF, I believed it.',
                source: 'Study participant, Kwale County',
            },
        },
    ],
};
