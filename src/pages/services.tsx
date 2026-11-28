import { useState, useEffect, useRef, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
    AppWindow,
    ArrowRight,
    Boxes,
    BrainCircuit,
    Check,
    ChevronDown,
    Compass,
    Database,
    Globe,
    Network,
    Package,
    Repeat,
    Smartphone,
    Sparkles,
    Zap,
    type LucideIcon,
} from 'lucide-react';
import { Seo } from '../components/seo';
import { routeMeta } from '../lib/route-meta';
import { AgencyNavbar } from '../components/layout/agency-navbar';
import { AgencyFooter } from '../components/layout/agency-footer';
import { Eyebrow } from '../components/ui/eyebrow';
import { getCaseStudy } from '../data/case-studies';
import { personalProfile } from '../data/personal-profile';
import { TONES, toneAt, type Tone } from '../lib/palette';

const DOT_GRID: CSSProperties = {
    backgroundImage: 'radial-gradient(circle, rgba(31, 42, 37, 0.09) 1px, transparent 1px)',
    backgroundSize: '32px 32px',
    opacity: 0.8,
};

// Slow-moving palette glows behind the page
function NetworkBackground() {
    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <motion.div
                animate={{ rotate: [0, 360], scale: [1, 1.1, 1] }}
                transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
                className="absolute -top-[20%] -left-[10%] w-[70vw] h-[70vw] opacity-50"
                style={{ background: 'radial-gradient(circle, rgba(255, 107, 74, 0.22) 0%, transparent 60%)' }}
            />
            <motion.div
                animate={{ rotate: [360, 0], scale: [1, 1.2, 1] }}
                transition={{ duration: 50, repeat: Infinity, ease: 'linear' }}
                className="absolute -bottom-[20%] -right-[10%] w-[60vw] h-[60vw] opacity-50"
                style={{ background: 'radial-gradient(circle, rgba(61, 90, 254, 0.18) 0%, transparent 60%)' }}
            />
        </div>
    );
}

// ---------------------------------------------------------------------------
// What we build. `work` slugs link to real case studies.
// ---------------------------------------------------------------------------
interface ServiceArea {
    id: string;
    title: string;
    icon: LucideIcon;
    tone: Tone;
    description: string;
    deliver: string[];
    work: string[];
    featured?: boolean;
}

const SERVICE_AREAS: ServiceArea[] = [
    {
        id: 'ai',
        title: 'AI & RAG Systems',
        icon: BrainCircuit,
        tone: 'ultramarine',
        featured: true,
        description:
            'Assistants, search and automation grounded in your own documents and data. Every answer traces back to a source, with guardrails that stop the model from making things up.',
        deliver: [
            'RAG pipelines and vector search',
            'AI agents and multi-step workflow automation',
            'Document and invoice data extraction',
            'Evaluation and hallucination testing',
        ],
        work: ['sauti-ya-bajeti', 'civic-rag-assistant'],
    },
    {
        id: 'web-apps',
        title: 'Web Applications & SaaS',
        icon: AppWindow,
        tone: 'coral',
        description:
            'Custom web apps and multi-tenant SaaS platforms built for real users and real traffic, from first MVP to scale.',
        deliver: [
            'MVPs and full product builds',
            'Multi-tenant SaaS architecture',
            'REST and GraphQL APIs',
            'Payments and third-party integrations',
        ],
        work: ['proofpoint', 'business-management-platform'],
    },
    {
        id: 'mobile',
        title: 'Mobile Apps: iOS, Android & PWA',
        icon: Smartphone,
        tone: 'sunflower',
        description:
            'Native iOS and Android apps built with React Native from one codebase, and installable web apps that stay fast on mobile networks and keep working when the connection drops.',
        deliver: [
            'Native iOS and Android apps with React Native',
            'One codebase for both platforms',
            'Installable Progressive Web Apps',
            'Offline support for poor connectivity',
        ],
        work: ['sauti-ya-bajeti'],
    },
    {
        id: 'business-systems',
        title: 'Business Systems & Internal Tools',
        icon: Boxes,
        tone: 'lime',
        description:
            'Inventory, point-of-sale, booking and operations systems that replace spreadsheets and fit how your team already works.',
        deliver: [
            'Inventory and point-of-sale systems',
            'Role-based access for every team',
            'Accounting and reporting integrations',
            'Real-time dashboards and alerts',
        ],
        work: ['business-management-platform', 'pharmacy-inventory-system'],
    },
    {
        id: 'websites',
        title: 'Websites & E-commerce',
        icon: Globe,
        tone: 'coral',
        description:
            'Fast, search-friendly websites and online catalogues that turn visitors into enquiries and orders.',
        deliver: [
            'Custom design and build',
            'SEO, structured data and social previews',
            'Product catalogues and quote funnels',
            'Performance-first React and Next.js',
        ],
        work: [],
    },
];

// AI specialty: how we take unstructured data to grounded answers
const AI_PROCESS = [
    {
        title: 'Data Discovery & Strategy',
        icon: Compass,
        description:
            'We begin by auditing your private data sources (databases, internal wikis, PDFs, APIs). We determine what data is valuable, identify security constraints, and map out the exact RAG architecture needed to solve your specific business problem without over-engineering.',
    },
    {
        title: 'Vector Pipeline Setup',
        icon: Database,
        description:
            'Raw data is messy. We build automated ingestion pipelines that clean your data, break it into optimal semantic "chunks", and convert it into vector embeddings. This ensures the AI can quickly and accurately retrieve the exact context it needs when queried.',
    },
    {
        title: 'LLM Integration & Tuning',
        icon: Network,
        description:
            'We connect the retrieval pipeline to a Large Language Model (like GPT-4 or Claude). We craft strict system prompts to enforce boundaries, prevent hallucinations, and tune the hybrid search (semantic + keyword) so the AI responds factually.',
    },
    {
        title: 'Deployment & Scaling',
        icon: Zap,
        description:
            'The finished AI system is deployed as a robust microservice or API integrated directly into your existing product. We include rate limiting, cost-monitoring, observability logging, and provide comprehensive handoff documentation for your team.',
    },
];

const tiers = [
    {
        title: 'Project',
        icon: Package,
        description: 'Fixed scope, fixed price. Best for a defined deliverable with a clear finish line.',
        goodFor: [
            'Founders building a first product or MVP',
            'Teams with a clear deliverable and a deadline',
            'A second pair of eyes on an existing system before launch',
        ],
        includes: [
            'Web, mobile or AI product builds',
            'Backend systems, APIs and integrations',
            'RAG pipeline design and build',
            'Pre-launch system audit',
            'Documentation and handoff at completion',
        ],
    },
    {
        title: 'Retainer',
        icon: Repeat,
        description: 'An ongoing monthly engagement for teams shipping continuously.',
        goodFor: [
            'Teams that need continuous development without a full-time hire',
            'Startups scaling their product and infrastructure',
            'Teams onboarding engineers who need hands-on mentorship',
        ],
        includes: [
            'Defined monthly scope of work',
            'Architecture and code review',
            'Technical mentorship',
            'Priority turnaround',
        ],
    },
];

const faqs = [
    {
        q: 'Do you only build AI products?',
        a: 'No. AI and RAG systems are our specialty, but we design and build all kinds of software: web applications, SaaS platforms, native iOS and Android apps, PWAs, inventory and point-of-sale systems, and websites. Many of our projects have no AI in them at all.',
    },
    {
        q: 'Do you build native mobile apps?',
        a: 'Yes. We build native iOS and Android apps with React Native, so you get both platforms from one codebase. When an installable web app is the better fit, for example for users on low-end phones or poor connectivity, we build a Progressive Web App instead.',
    },
    {
        q: 'Can you work on our existing product?',
        a: 'Yes. We can add new features, take over and improve an existing codebase, or build APIs and services that plug into your current backend and frontend. That includes adding AI features such as smart search, a chatbot or automated data extraction.',
    },
    {
        q: 'How long does a project take?',
        a: 'It depends on scope, and you get a fixed timeline in the proposal after our discovery audit. A focused AI proof-of-concept can take 2-4 weeks. Full production systems with complex data, user accounts and integrations usually take 1-3 months.',
    },
    {
        q: 'What exactly is a RAG pipeline and do I need one?',
        a: 'Retrieval-Augmented Generation (RAG) allows Large Language Models (LLMs) to securely query your private data to generate accurate answers. If you want an AI assistant or feature that actually knows about your business documents, codebase, or customer data without hallucinating, you need a RAG pipeline.',
    },
    {
        q: 'How do you prevent the AI from hallucinating or giving wrong answers?',
        a: 'We design the architecture with strict context boundaries, advanced chunking strategies, and hybrid search (keyword + semantic) to ensure the LLM only answers based on the retrieved factual data. We also implement confidence scoring and fallback mechanisms.',
    },
    {
        q: 'Is our data secure?',
        a: 'Yes. We deploy to your own cloud or private infrastructure when required, use role-based access control, and for AI features we use enterprise-grade APIs (like OpenAI Enterprise or Anthropic) so your customer data is never used to train public models.',
    },
];

function FaqItem({ q, a, index }: { q: string; a: string; index: number }) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.08 }}
            className="border-b border-border/50 py-6 group"
        >
            <button
                onClick={() => setIsOpen((v) => !v)}
                className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                aria-expanded={isOpen}
            >
                <h3 className="text-lg font-medium text-foreground">{q}</h3>
                <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${isOpen ? 'bg-lime text-primary' : 'bg-secondary/50 text-muted-foreground group-hover:bg-lime/40'}`}
                >
                    <ChevronDown className="w-4 h-4" />
                </motion.div>
            </button>
            <AnimatePresence initial={false}>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                        className="overflow-hidden"
                    >
                        <p className="text-muted-foreground leading-relaxed pt-4 pr-12">{a}</p>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}

function WorkLinks({ slugs, onFill }: { slugs: string[]; onFill?: boolean }) {
    const studies = slugs.map(getCaseStudy).filter((c) => c !== undefined);
    if (studies.length === 0) return null;
    return (
        <div className="flex flex-wrap items-center gap-2">
            <span className={`font-mono text-[10px] uppercase tracking-wider ${onFill ? 'text-white/70' : 'text-muted-foreground'}`}>
                Recent work
            </span>
            {studies.map((study) => (
                <Link
                    key={study.slug}
                    to={`/work/${study.slug}`}
                    className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium transition-all hover:-translate-y-0.5 ${
                        onFill
                            ? 'bg-white/15 text-white hover:bg-white hover:text-ultramarine'
                            : 'border border-border bg-background text-foreground hover:border-primary/30 hover:bg-sunflower'
                    }`}
                >
                    {study.title.split(':')[0]}
                    <ArrowRight className="h-3 w-3" />
                </Link>
            ))}
        </div>
    );
}

function ServiceCard({ area }: { area: ServiceArea }) {
    const Icon = area.icon;
    const tone = TONES[area.tone];

    if (area.featured) {
        return (
            <article
                id={area.id}
                className="group relative flex scroll-mt-28 flex-col justify-between gap-10 overflow-hidden rounded-[2rem] bg-ultramarine p-8 text-white md:col-span-2 md:p-10"
            >
                <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-sunflower/30 blur-3xl" />
                <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-coral/30 blur-3xl" />

                <div className="relative">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-ultramarine transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                            <Icon className="h-6 w-6" />
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-sunflower px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-primary">
                            <Sparkles className="h-3.5 w-3.5" />
                            Our specialty
                        </span>
                    </div>
                    <h3 className="mt-8 font-display text-3xl font-extrabold tracking-[-0.03em] md:text-4xl">{area.title}</h3>
                    <p className="mt-3 max-w-2xl text-base leading-relaxed text-white/85 md:text-lg">{area.description}</p>
                    <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                        {area.deliver.map((item) => (
                            <li key={item} className="flex items-start gap-3 text-sm md:text-base">
                                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white text-ultramarine">
                                    <Check className="h-3 w-3" />
                                </span>
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="relative flex flex-wrap items-center justify-between gap-4 border-t border-white/20 pt-6">
                    <WorkLinks slugs={area.work} onFill />
                    <a href="#ai-process" className="inline-flex items-center gap-1.5 text-sm font-semibold hover:underline">
                        How we build AI
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </a>
                </div>
            </article>
        );
    }

    return (
        <article
            id={area.id}
            className={`group flex scroll-mt-28 flex-col justify-between gap-8 rounded-[2rem] border border-border bg-card p-8 transition-all duration-300 hover:-translate-y-1 motion-reduce:hover:translate-y-0 ${tone.hoverBorder} ${tone.hoverGlow}`}
        >
            <div>
                <span className={`flex h-12 w-12 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110 ${tone.fill}`}>
                    <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-6 font-display text-2xl font-bold tracking-tight">{area.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">{area.description}</p>
                <ul className="mt-6 space-y-2.5">
                    {area.deliver.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-foreground/90">
                            <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${tone.dot}`} />
                            {item}
                        </li>
                    ))}
                </ul>
            </div>
            <div className="border-t border-border pt-5">
                <WorkLinks slugs={area.work} />
            </div>
        </article>
    );
}

export default function Services() {
    const timelineRef = useRef<HTMLDivElement>(null);
    const [timelineProgress, setTimelineProgress] = useState(0);

    // Fill the AI timeline as it scrolls through the viewport.
    useEffect(() => {
        const update = () => {
            const el = timelineRef.current;
            if (!el) return;
            const rect = el.getBoundingClientRect();
            const progress = (window.innerHeight * 0.6 - rect.top) / rect.height;
            setTimelineProgress(Math.min(1, Math.max(0, progress)));
        };
        update();
        window.addEventListener('scroll', update, { passive: true });
        window.addEventListener('resize', update);
        return () => {
            window.removeEventListener('scroll', update);
            window.removeEventListener('resize', update);
        };
    }, []);

    return (
        <>
            <Seo {...routeMeta['/services']}>
                <script type="application/ld+json">
                    {JSON.stringify({
                        '@context': 'https://schema.org',
                        '@type': 'BreadcrumbList',
                        itemListElement: [
                            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://mills.co.ke/' },
                            { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://mills.co.ke/services' },
                        ],
                    })}
                </script>
                <script type="application/ld+json">
                    {JSON.stringify({
                        '@context': 'https://schema.org',
                        '@type': 'Service',
                        serviceType: 'Software Development',
                        provider: { '@type': 'Organization', name: 'Mills', url: 'https://mills.co.ke' },
                        areaServed: ['KE', 'Global'],
                        hasOfferCatalog: {
                            '@type': 'OfferCatalog',
                            name: 'Software Development & AI Services',
                            itemListElement: SERVICE_AREAS.map((area) => ({
                                '@type': 'Offer',
                                itemOffered: { '@type': 'Service', name: area.title, description: area.description },
                            })),
                        },
                    })}
                </script>
            </Seo>
            <main className="min-h-dvh w-full flex flex-col relative bg-background overflow-hidden" data-testid="page-services">
                <AgencyNavbar />
                <NetworkBackground />
                <div className="absolute inset-0 pointer-events-none z-0" style={DOT_GRID} />

                <div className="grow relative z-10">
                    {/* Hero */}
                    <section className="relative pt-40 pb-20 px-6 md:px-12">
                        <div className="max-w-5xl mx-auto text-center">
                            <Eyebrow tone="ultramarine" center className="mb-8">
                                Services
                            </Eyebrow>
                            <h1 className="text-balance font-display text-5xl font-extrabold leading-[0.98] tracking-[-0.035em] md:text-7xl">
                                We build the software your business <span className={`marker ${TONES.ultramarine.marker}`}>runs on.</span>
                            </h1>
                            <p className="mt-8 text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                                Web apps, native iOS and Android apps, business systems and websites, designed and
                                built end to end. And when you need AI that truly knows your business, that is our specialty.
                            </p>

                            <nav aria-label="Service areas" className="mt-10 flex flex-wrap justify-center gap-2.5">
                                {SERVICE_AREAS.map((area) => (
                                    <a
                                        key={area.id}
                                        href={`#${area.id}`}
                                        className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium transition-all hover:-translate-y-0.5 hover:border-primary/30 hover:bg-sunflower"
                                    >
                                        <span className={`h-2 w-2 rounded-full ${TONES[area.tone].dot}`} />
                                        {area.title}
                                    </a>
                                ))}
                            </nav>

                            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
                                <Link
                                    to="/contact"
                                    className="lift inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground"
                                >
                                    Start a project
                                    <ArrowRight className="h-4 w-4" />
                                </Link>
                                <Link
                                    to="/#work"
                                    className="lift inline-flex items-center gap-2 rounded-full border border-primary/80 bg-background px-6 py-3.5 text-sm font-medium text-foreground hover:bg-sunflower"
                                >
                                    See our work
                                </Link>
                            </div>
                        </div>
                    </section>

                    {/* What we build */}
                    <section className="px-6 md:px-12 max-w-6xl mx-auto pb-28">
                        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                            <div>
                                <Eyebrow tone="coral">What we build</Eyebrow>
                                <h2 className="mt-5 max-w-2xl text-balance font-display text-4xl font-bold leading-[1.02] tracking-[-0.03em] md:text-5xl">
                                    From first idea to <span className="marker">production.</span>
                                </h2>
                            </div>
                            <p className="max-w-md text-pretty leading-relaxed text-muted-foreground">
                                One team for the whole build: product design, frontend, backend, data and AI, so
                                nothing gets lost between vendors.
                            </p>
                        </div>

                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {SERVICE_AREAS.map((area) => (
                                <ServiceCard key={area.id} area={area} />
                            ))}
                        </div>
                    </section>

                    {/* AI specialty: process timeline */}
                    <section id="ai-process" className="scroll-mt-24 px-6 md:px-12 max-w-5xl mx-auto pb-28">
                        <div className="text-center mb-20">
                            <Eyebrow tone="ultramarine" center>
                                Our specialty
                            </Eyebrow>
                            <h2 className="mt-5 text-balance font-display text-4xl font-bold leading-[1.02] tracking-[-0.03em] md:text-5xl">
                                How we build AI on <span className={`marker ${TONES.ultramarine.marker}`}>your data.</span>
                            </h2>
                            <p className="mt-4 text-muted-foreground">
                                Our RAG process, from unstructured documents to answers you can trust.
                            </p>
                        </div>

                        <div className="relative" ref={timelineRef}>
                            <div className="absolute left-[31px] md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-0.5 bg-border/50">
                                <div
                                    className="w-full bg-gradient-to-b from-coral via-ultramarine to-lime-deep"
                                    style={{ height: `${timelineProgress * 100}%` }}
                                />
                            </div>

                            <div className="space-y-16">
                                {AI_PROCESS.map((step, i) => {
                                    const isEven = i % 2 === 0;
                                    const tone = toneAt(i);
                                    return (
                                        <motion.div
                                            key={step.title}
                                            initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            viewport={{ once: true, margin: '-100px' }}
                                            transition={{ type: 'spring', stiffness: 50, damping: 20 }}
                                            className={`relative flex flex-col md:flex-row items-center gap-8 md:gap-16 group ${isEven ? 'md:flex-row-reverse' : ''}`}
                                        >
                                            <div className={`absolute left-6 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full ring-4 ring-background z-10 group-hover:scale-150 transition-transform duration-300 ${tone.dot}`} />

                                            <div className={`pl-20 md:pl-0 w-full md:w-1/2 ${isEven ? 'md:text-right' : 'md:text-left'}`}>
                                                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-2xl mb-6 group-hover:-translate-y-1 group-hover:-rotate-6 transition-transform ${tone.fill} ${isEven ? 'md:ml-auto' : ''}`}>
                                                    <step.icon className="w-5 h-5" />
                                                </div>
                                                <h3 className="font-display text-2xl font-bold tracking-tight mb-3">{step.title}</h3>
                                                <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                                            </div>

                                            <div className="hidden md:block w-1/2" />
                                        </motion.div>
                                    );
                                })}
                            </div>
                        </div>
                    </section>

                    {/* Tools we build with */}
                    <section className="border-y border-border bg-sunflower/12 py-24">
                        <div className="px-6 md:px-12 max-w-6xl mx-auto">
                            <Eyebrow tone="sunflower">Our toolkit</Eyebrow>
                            <h2 className="mt-5 max-w-2xl text-balance font-display text-4xl font-bold leading-[1.02] tracking-[-0.03em] md:text-5xl">
                                Proven tools, chosen for the <span className={`marker ${TONES.sunflower.marker}`}>job.</span>
                            </h2>
                            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                                {personalProfile.skills.map((group, i) => {
                                    const tone = toneAt(i, 1);
                                    return (
                                        <div key={group.category} className={`rounded-3xl border border-border bg-card p-6 transition-colors ${tone.hoverBorder}`}>
                                            <h3 className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-muted-foreground">
                                                <span className={`h-2 w-2 rounded-full ${tone.dot}`} />
                                                {group.category}
                                            </h3>
                                            <ul className="mt-5 flex flex-wrap gap-2">
                                                {group.skills.map((skill) => (
                                                    <li key={skill} className="rounded-full bg-background px-3 py-1 font-mono text-xs text-foreground">
                                                        {skill}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </section>

                    {/* Engagement models */}
                    <section className="px-6 md:px-12 max-w-6xl mx-auto py-28">
                        <div className="text-center mb-16">
                            <Eyebrow tone="coral" center>
                                Ways to work with us
                            </Eyebrow>
                            <h2 className="mt-5 text-balance font-display text-4xl font-bold leading-[1.02] tracking-[-0.03em] md:text-5xl">
                                Pick the shape that fits.
                            </h2>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {tiers.map((t, i) => {
                                const tone = toneAt(i);
                                return (
                                    <motion.div
                                        key={t.title}
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.5, delay: i * 0.2 }}
                                        className={`relative group bg-card rounded-[2rem] border border-border p-10 overflow-hidden transition-[border-color,box-shadow] duration-300 ${tone.hoverBorder} ${tone.hoverGlow}`}
                                    >
                                        <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${tone.soft}`} />

                                        <div className="relative z-10 flex flex-col h-full">
                                            <div className="flex items-center justify-between mb-8">
                                                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110 ${tone.fill}`}>
                                                    <t.icon className="w-6 h-6" />
                                                </div>
                                                <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Option 0{i + 1}</span>
                                            </div>

                                            <h3 className="font-display text-3xl font-extrabold tracking-tight mb-4">{t.title}</h3>
                                            <p className="text-muted-foreground mb-10 text-base leading-relaxed">{t.description}</p>

                                            <div className="space-y-8 mt-auto">
                                                <div>
                                                    <p className="text-xs uppercase tracking-widest font-semibold text-foreground/50 mb-4">Good fit for</p>
                                                    <ul className="space-y-3">
                                                        {t.goodFor.map((item) => (
                                                            <li key={item} className="flex items-start gap-3 text-sm text-muted-foreground">
                                                                <div className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${tone.dot}`} />
                                                                {item}
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>

                                                <div className="pt-8 border-t border-border/50">
                                                    <p className="text-xs uppercase tracking-widest font-semibold text-foreground/50 mb-4">Includes</p>
                                                    <ul className="space-y-3">
                                                        {t.includes.map((item) => (
                                                            <li key={item} className="flex items-center gap-3 text-sm font-medium">
                                                                <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${tone.fill}`}>
                                                                    <Check className="h-3 w-3" />
                                                                </span>
                                                                {item}
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </section>

                    {/* FAQ */}
                    <section className="px-6 md:px-12 max-w-4xl mx-auto pb-28">
                        <div className="text-center mb-16">
                            <Eyebrow as="h2" tone="lime" center className="mb-4">
                                FAQ
                            </Eyebrow>
                            <p className="font-display text-3xl font-bold tracking-tight md:text-4xl">
                                Questions, <span className={`marker ${TONES.lime.marker}`}>answered.</span>
                            </p>
                        </div>
                        <div className="border-t border-border/50">
                            {faqs.map((f, i) => (
                                <FaqItem key={f.q} q={f.q} a={f.a} index={i} />
                            ))}
                        </div>
                    </section>

                    {/* CTA */}
                    <section className="px-6 md:px-12 max-w-5xl mx-auto pb-32">
                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ type: 'spring', stiffness: 80, damping: 20 }}
                            className="bg-ultramarine text-white rounded-[2.5rem] p-10 md:p-16 flex flex-col items-center text-center relative overflow-hidden"
                        >
                            <div className="absolute inset-0 opacity-15 bg-[radial-gradient(circle_at_center,white_1px,transparent_1px)] [background-size:20px_20px]" />
                            <div aria-hidden="true" className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-sunflower/40 blur-3xl" />
                            <div aria-hidden="true" className="absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-coral/40 blur-3xl" />

                            <div className="relative z-10">
                                <h2 className="text-balance font-display text-3xl md:text-5xl font-extrabold mb-6 tracking-[-0.03em]">
                                    Have something to build?
                                </h2>
                                <p className="text-white/85 text-lg md:text-xl max-w-2xl mx-auto mb-10">
                                    An app, a platform, a website or an AI system. Tell us what you have in mind and we
                                    will come back with a fixed-scope proposal.
                                </p>
                                <Link
                                    to="/contact"
                                    className="px-8 py-4 bg-sunflower text-primary text-base font-bold rounded-full hover:scale-105 motion-reduce:hover:scale-100 transition-transform inline-flex items-center gap-3 mx-auto shadow-xl shadow-black/15"
                                >
                                    Start a Conversation
                                    <ArrowRight className="w-5 h-5" />
                                </Link>
                            </div>
                        </motion.div>
                    </section>
                </div>

                <AgencyFooter />
            </main>
        </>
    );
}
