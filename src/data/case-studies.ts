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
            'Engineered the conversational AI query engine and offline-capable Progressive Web App for the Institute of Public Finance, translating complex Kenyan national and county budget allocations into grounded, plain-language answers. Recognized by the Open Government Partnership (OGP) for inclusive civic governance.',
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
            'Expanded civic budget access across Machakos County and nationwide. Recognized by the Open Government Partnership (OGP) as an exemplary AI-powered civic platform and cited by CIPESA. Formed the foundation for our reusable civic RAG pipeline.',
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
        slug: 'frontier-containers',
        category: 'Industrial & Architecture · Web App',
        title: 'Frontier Containers: Digital Platform Redesign',
        summary:
            'Complete web platform redesign for Frontier Containers, Kenya’s premier container conversion and fabrication specialists. Modernized the online experience with technical conversion specifications, interactive container modification catalogs, and a streamlined quote inquiry funnel.',
        role: 'Full-Stack Web Engineering Agency — information architecture, responsive UI engineering, interactive catalog, and inquiry pipeline.',
        problem:
            'Clients seeking custom shipping container conversions (site offices, container homes, pop-up cafes, storage units) found it difficult to explore structural modification options, specifications, and request tailored quotes through the legacy web presence.',
        whatWeBuilt:
            'A high-performance modern web application featuring categorized container modification specifications, architectural layout breakdowns, photo showcases, and an interactive quote configuration form designed for high conversion.',
        approach: [
            {
                title: 'Information Architecture Redesign',
                description:
                    'Structured complex conversion offerings (commercial, residential, specialized industrial) into clear visual paths with detailed technical specs.',
            },
            {
                title: 'Interactive Catalog & Inquiry Funnel',
                description:
                    'Built structured inquiry forms capturing dimensions, insulation choices, electrical fittings, and delivery locations.',
            },
            {
                title: 'Performance & Local SEO Optimization',
                description:
                    'Optimized image delivery, semantic metadata, and mobile responsiveness for high-speed browsing on Kenyan mobile networks.',
            },
        ],
        outcome:
            '[TODO: Insert verified metrics from client, e.g., % increase in quote inquiries, bounce rate reduction, or client quote]. Modernized brand credibility and improved lead qualification for container conversion projects in Nairobi and East Africa.',
        stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
        diagram: [
            ['Container Catalog & Specs'],
            ['Client Configuration Flow'],
            ['Inquiry Validation Engine'],
            ['Sales Lead Delivery'],
        ],
        hasTodoMetrics: true,
    },
    {
        slug: 'artwood-furniture',
        category: 'Custom Furniture & E-Commerce · Web Platform',
        title: 'Artwood Furniture Kenya: Showcase & Custom Order Demo',
        summary:
            'High-end furniture showcase platform and bespoke order quotation demo engineered for Artwood Furniture Kenya, presenting bespoke Kenyan hardwood craftsmanship, architectural joinery, and custom finish configurators.',
        role: 'Full-Stack Developer & UI Architect — catalog system, bespoke quotation flow, and responsive presentation layer.',
        problem:
            'High-end furniture makers in Kenya rely on bespoke craftsmanship and custom timber sourcing, but standard e-commerce carts fail to communicate wood grain quality, finish options, or custom sizing requirements.',
        whatWeBuilt:
            'An elegant digital portfolio and quotation demo highlighting artisan woodwork, custom material choices (mahogany, teak, cypress), and an interactive quote request builder.',
        approach: [
            {
                title: 'Visual-First Craftsmanship Showcase',
                description:
                    'Engineered an editorial gallery displaying timber textures, joint details, and room-scale staging.',
            },
            {
                title: 'Custom Specification Builder',
                description:
                    'Created an intuitive interface allowing customers to select timber types, dimensions, and fabric finishes for custom pieces.',
            },
            {
                title: 'Fast Mobile Experience',
                description:
                    'Optimized media delivery and progressive image loading to guarantee fast load times on local mobile networks.',
            },
        ],
        outcome:
            '[TODO: Insert verified outcome / demo feedback / client results]. Established a digital experience matching the premium tactile quality of Artwood’s handcrafted woodwork.',
        stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
        diagram: [
            ['Artisan Hardwood Catalog'],
            ['Custom Material Configurator'],
            ['Bespoke Quote Generator'],
            ['Sales Notification System'],
        ],
        hasTodoMetrics: true,
    },
    {
        slug: 'londry',
        category: 'On-Demand Logistics & SaaS · Live Product',
        title: 'Londry: On-Demand Laundry & Dry Cleaning Platform',
        summary:
            'Production full-stack service platform connecting customers with laundry and dry-cleaning services — featuring scheduling, pickup routing, automated pricing tiers, and real-time order tracking.',
        role: 'Creator & Lead Full-Stack Engineer — product architecture, API services, database design, and mobile-friendly web client.',
        problem:
            'Urban laundry customers and service providers in Nairobi often struggle with manual phone coordination, uncertain pickup windows, and paper receipts with no live status updates.',
        whatWeBuilt:
            'A unified logistics and order management platform with scheduling workflows, automated garment itemization, status notification webhooks, and administrative management dashboards.',
        approach: [
            {
                title: 'Pickup & Delivery Scheduling Engine',
                description:
                    'Built date/time slot reservation logic considering regional zones and courier capacity.',
            },
            {
                title: 'Real-Time Order Lifecycle',
                description:
                    'Engineered state machine managing stages: Picked Up &rarr; In Washing &rarr; Quality Check &rarr; Ready for Delivery.',
            },
            {
                title: 'Secure Transaction & Account Layer',
                description:
                    'Implemented customer order history, itemized invoicing, and payment processing.',
            },
        ],
        outcome:
            '[TODO: Insert live operational metrics, e.g., active orders processed, monthly active users, or service turnaround time]. Live product providing transparent end-to-end laundry logistics.',
        stack: ['Node.js', 'TypeScript', 'React', 'PostgreSQL', 'Prisma', 'Tailwind CSS'],
        diagram: [
            ['Customer Booking Web App'],
            ['Order Lifecycle API'],
            ['PostgreSQL & State Machine'],
            ['Dispatch & Status Tracking'],
        ],
        isLiveProduct: true,
        hasTodoMetrics: true,
    },
    {
        slug: 'trackr',
        category: 'Operations & Real-Time Tracking · Live Product',
        title: 'Trackr: Real-Time Activity & Workflow Tracker',
        summary:
            'Low-latency event logging and workflow tracking application engineered for operations teams requiring real-time state synchronization, audit logging, and task monitoring.',
        role: 'Creator & Lead Backend Engineer — high-throughput event ingestion, Redis caching, and real-time dashboard.',
        problem:
            'Modern operations teams managing distributed tasks need continuous real-time state tracking without the lag and overhead of heavy monolithic enterprise tools.',
        whatWeBuilt:
            'A high-performance lightweight tracking platform utilizing Redis and Node.js for instantaneous event registration, websocket status streaming, and historical audit query dashboards.',
        approach: [
            {
                title: 'Low-Latency Event Ingestion',
                description:
                    'Built lightweight API endpoints optimized for rapid event ingestion and sub-50ms acknowledgment.',
            },
            {
                title: 'Redis Caching & Queueing',
                description:
                    'Employed Redis and BullMQ for reliable event buffering and background processing under high concurrency.',
            },
            {
                title: 'Live Operational Dashboard',
                description:
                    'Developed a clean, real-time dashboard displaying operational metrics, status alerts, and log trails.',
            },
        ],
        outcome:
            '[TODO: Insert live performance metrics, e.g., events processed per second, latency benchmarks, or active team counts]. Deployed live service delivering reliable operational event visibility.',
        stack: ['Node.js', 'TypeScript', 'Redis', 'BullMQ', 'PostgreSQL', 'React'],
        diagram: [
            ['Client Event Producers'],
            ['Ingestion API & BullMQ'],
            ['Redis & PostgreSQL Storage'],
            ['Live Monitoring Dashboard'],
        ],
        isLiveProduct: true,
        hasTodoMetrics: true,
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

export function getCaseStudy(slug: string) {
    return caseStudies.find((c) => c.slug === slug);
}
