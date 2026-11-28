export interface CaseStudyStep {
    title: string;
    description: string;
}

export interface CaseStudy {
    slug: string;
    category: string;
    title: string;
    summary: string;
    role: string;
    problem: string;
    whatWeBuilt: string;
    approach: CaseStudyStep[];
    outcome: string;
    stack: string[];
    diagram: string[][];
    relatedSlug?: string;
    isLiveProduct?: boolean;
    hasTodoMetrics?: boolean;
}

export const caseStudies: CaseStudy[] = [
    {
        slug: 'sauti-ya-bajeti',
        category: 'Civic AI & Public Finance · PWA',
        title: 'Sauti ya Bajeti: AI Budget Engine & PWA',
        summary:
            'Engineered the conversational AI query engine and offline-capable Progressive Web App for the Institute of Public Finance, translating complex Kenyan national and county budget allocations into grounded, plain-language answers. Featured by the Open Government Partnership (OGP) for inclusive civic governance.',
        role: 'AI & Full-Stack Systems Engineer — engineered the grounded query engine, context-boundary guardrails, and offline React PWA.',
        problem:
            'County and national budget publications in Kenya span hundreds of pages of technical line items and legal frameworks. Citizens, journalists, and civic advocates had no rapid, accessible way to query allocations or verify spending priorities without deep financial expertise.',
        whatWeBuilt:
            'A deterministic document retrieval engine paired with an installable, offline-first Progressive Web App (PWA). The system accepts natural language questions over WhatsApp and the web, returning grounded budget figures with exact gazetted document citations and sector-by-sector visualization dashboards.',
        approach: [
            {
                title: 'Structured Knowledge Base',
                description:
                    'Chunked and indexed county and national budget publications so every model response traces directly to gazetted allocations.',
            },
            {
                title: 'WhatsApp Conversational Pilot',
                description:
                    'Shipped an initial conversational query interface over WhatsApp for immediate zero-friction citizen access.',
            },
            {
                title: 'Offline Progressive Web App (PWA)',
                description:
                    'Transitioned into an installable PWA with offline caching, local data persistence, and interactive allocation charts.',
            },
            {
                title: 'Civic Participation Modules',
                description:
                    'Integrated participatory survey prompts and civic literacy guides to support informed engagement during public budget hearings.',
            },
        ],
        outcome:
            'Expanded civic budget access across Machakos County and nationwide. Featured by the Open Government Partnership (OGP) in its Open Gov Challenge as an AI-powered civic platform and cited by CIPESA. Formed the foundation for our reusable civic RAG pipeline.',
        stack: ['Node.js', 'TypeScript', 'React', 'LangChain', 'OpenAI / GPT-4', 'PWA'],
        diagram: [
            ['Gazetted Budget PDFs'],
            ['Structured Vector Store'],
            ['Guarded Query Pipeline'],
            ['Installable PWA & WhatsApp Bot'],
            ['Budget Dashboards', 'Public Feedback'],
        ],
        relatedSlug: 'civic-rag-assistant',
    },
    {
        slug: 'civic-rag-assistant',
        category: 'Civic Tech & Legal · RAG Pipeline',
        title: 'Reusable Civic RAG Pipeline Architecture',
        summary:
            'Architected a standardized, deterministic RAG pipeline — document ingestion, semantic chunking, vector indexing in Pinecone, and guarded LLM response generation — deployed across 3 civic and constitutional inquiry assistants.',
        role: 'AI & Systems Architect — designed pipeline specifications, vector retrieval strategy, and reusable internal library.',
        problem:
            'Civic and legal advisory groups needed to launch rapid information assistants grounded in dense statutory texts and public finance guidelines. Re-architecting custom retrieval pipelines for each domain resulted in duplicated engineering effort.',
        whatWeBuilt:
            'A modular, production-ready RAG ingestion and retrieval framework that extracts document hierarchies, indexes embeddings in Pinecone with hybrid search, and enforces strict cosine similarity thresholds to eliminate hallucination.',
        approach: [
            {
                title: 'Context-Preserving Document Chunking',
                description:
                    'Structured legal statutes and budget frameworks into semantic chunks retaining section and article context.',
            },
            {
                title: 'Vector Search with Hybrid Boosting',
                description:
                    'Configured Pinecone vector indices with hybrid keyword matching to ensure precise retrieval on statutory numbers and legal terminology.',
            },
            {
                title: 'Deterministic Guardrails',
                description:
                    'Enforced strict retrieval thresholds so questions lacking direct source backing trigger deterministic safety fallbacks instead of model guesswork.',
            },
            {
                title: 'Shared Internal Library Extraction',
                description:
                    'Standardized the ingestion, indexing, and guardrail workflows into a reusable Node.js/TypeScript architecture.',
            },
        ],
        outcome:
            'Reduced build time for subsequent civic knowledge deployments by roughly 50% while guaranteeing 100% citation traceability back to official documents.',
        stack: ['Node.js', 'TypeScript', 'LangChain', 'Pinecone', 'OpenAI / GPT-4', 'AWS', 'Docker'],
        diagram: [
            ['Legal & Policy Sources'],
            ['Semantic Chunking & Embedding'],
            ['Pinecone Vector Index'],
            ['Guardrail Verification'],
            ['Multi-Channel API Services'],
        ],
        relatedSlug: 'sauti-ya-bajeti',
    },
    {
        slug: 'proofpoint',
        category: 'Verification & Data Integrity · Live Product',
        title: 'ProofPoint: Verification & Proof-Logging Platform',
        summary:
            'Reliability and verification platform designed to record, validate, and verify critical digital outputs and records against tampering and compliance drift.',
        role: 'Creator & Systems Architect — cryptographic verification logic, API design, and compliance dashboard.',
        problem:
            'Organizations and automated systems require tamper-evident verification trails to prove that outputs, transactions, or document validations occurred under verified rules.',
        whatWeBuilt:
            'A verification platform providing cryptographic hashing, proof-receipt generation, and automated validation APIs for downstream compliance checks.',
        approach: [
            {
                title: 'Tamper-Evident Hashing Pipeline',
                description:
                    'Constructed automated cryptographic hashing of input documents and pipeline outputs.',
            },
            {
                title: 'Verification API & Verification Receipts',
                description:
                    'Designed a verification portal and API allowing third parties to independently authenticate records with verification IDs.',
            },
            {
                title: 'Compliance & Audit Trail Reporting',
                description:
                    'Structured immutable historical logs and exportable compliance certificates.',
            },
        ],
        outcome:
            '[TODO: Insert live verification counts, partner integrations, or enterprise verification metrics]. Live system providing verifiable digital proof and audit certainty.',
        stack: ['Node.js', 'TypeScript', 'LangChain', 'PostgreSQL', 'Docker'],
        diagram: [
            ['Data & Artifact Ingestion'],
            ['Proof Generation Engine'],
            ['Immutable Hash Registry'],
            ['Verification Verification Portal'],
        ],
        isLiveProduct: true,
        hasTodoMetrics: true,
    },
    {
        slug: 'business-management-platform',
        category: 'SaaS & Enterprise Backend · Operations',
        title: 'Business Management & POS Platform',
        summary:
            'Engineered and scaled the backend for a multi-location service business management platform — booking workflows, staff allocation, inventory tracking, role-based access control, and automated accounting synchronization.',
        role: 'Backend Architect — API layer, database modeling, RBAC security architecture, and Zoho Books integration.',
        problem:
            'Service businesses were juggling paper appointment books, disconnected spreadsheets, and manual stock counts, with no reliable way to track revenue, staff performance, or inventory depletion across locations.',
        whatWeBuilt:
            'A unified multi-tenant REST API with relational data modeling, granular role-based access control, and automated bidirectional synchronization with Zoho Books.',
        approach: [
            {
                title: 'Relational Schema Design',
                description:
                    'Structured schemas handling overlapping appointments, commissions, staff rotas, and inventory stock movements.',
            },
            {
                title: 'Granular Role-Based Access Control',
                description:
                    'Implemented strict permissions distinguishing salon owners, branch managers, and front-line service staff.',
            },
            {
                title: 'Automated Accounting Sync',
                description:
                    'Integrated Zoho Books APIs to sync daily transaction batches, eliminating manual daily reconciliation.',
            },
        ],
        outcome:
            'Automated daily reconciliations and provided multi-branch owners with centralized, real-time financial and inventory control without administrative overhead.',
        stack: ['Node.js', 'TypeScript', 'MongoDB', 'Docker'],
        diagram: [
            ['Front-Desk & Booking UI'],
            ['Node.js API Services'],
            ['RBAC Layer & MongoDB'],
            ['Zoho Books Accounting Sync'],
        ],
    },
    {
        slug: 'pharmacy-inventory-system',
        category: 'Healthcare & Regulatory Compliance · Web Portal',
        title: 'Hospital Pharmacy Inventory & Dispensing System',
        summary:
            'Constructed a mission-critical web portal for hospital pharmacy stock management, prescription dispensing verification, and regulatory procurement compliance.',
        role: 'Full-Stack Developer — backend data architecture, PostgreSQL schema optimization, and responsive React staff portal.',
        problem:
            'Hospital pharmacies faced slow, paper-based inventory tracking and error-prone manual expiry checks, risking regulatory non-compliance, dispensing mistakes, and costly stock wastage.',
        whatWeBuilt:
            'A secure internal web portal delivering real-time stock level monitoring, batch expiry alerting, barcode-ready prescription dispensing workflows, and automated procurement reordering triggers.',
        approach: [
            {
                title: 'Workflow-Aligned Staff UI',
                description:
                    'Designed high-speed clinical interfaces tailored to busy hospital dispensing routines.',
            },
            {
                title: 'Real-Time Expiry & Threshold Alerts',
                description:
                    'Engineered automated background scans flagging batches nearing expiry or dipping below buffer thresholds.',
            },
            {
                title: 'Database Query Optimization',
                description:
                    'Structured relational PostgreSQL schemas with optimized indexing to maintain instantaneous search across tens of thousands of stock SKUs.',
            },
        ],
        outcome:
            'Delivered complete stock transparency for hospital administrators, substantially reduced medicine write-offs due to proactive expiry alerts, and ensured strict dispensing audit compliance.',
        stack: ['Node.js', 'TypeScript', 'PostgreSQL', 'React'],
        diagram: [
            ['Clinical Staff Portal'],
            ['Dispensing & Stock API'],
            ['PostgreSQL SKUs & Batches'],
            ['Automated Alerting Triggers'],
        ],
    },
];

/**
 * Outcome text safe to show publicly: drops internal "[TODO: ...]" notes left in
 * the data while metrics are pending (hasTodoMetrics).
 */
export function publicOutcome(caseStudy: Pick<CaseStudy, 'outcome'>): string {
    return caseStudy.outcome.replace(/\[TODO:[^\]]*\]\.?\s*/g, '').trim();
}

/** Source for the OGP feature of Sauti ya Bajeti. */
export const OGP_FEATURE_URL =
    'https://www.opengovpartnership.org/the-open-gov-challenge/machakos-kenya-launch-an-ai-powered-budget-platform-for-inclusive-governance/';

export function getCaseStudy(slug: string) {
    return caseStudies.find((c) => c.slug === slug);
}
