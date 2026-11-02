import { Link } from 'react-router-dom';
import { ArrowRight, Bot, Cpu, Globe, Layers } from 'lucide-react';

const SERVICES = [
    {
        icon: Bot,
        title: 'AI & RAG Systems',
        tag: 'CORE SPECIALTY',
        description:
            'Grounded Retrieval-Augmented Generation that queries your private corporate data, contracts, and knowledge bases without hallucinating. Built with Pinecone, pgvector, and cosine safety boundaries.',
        deliverables: [
            'Vector search ingestion & chunking pipelines',
            'Strict citation & grounding guardrails',
            'Hallucination prevention & evaluation suites',
            'Domain knowledge assistant deployments',
        ],
    },
    {
        icon: Cpu,
        title: 'Agentic Pipelines & Automation',
        tag: 'WORKFLOW AI',
        description:
            'Autonomous agents and multi-step tool-calling workflows that orchestrate internal business tasks, extract structured data from documents, and integrate directly with your databases and APIs.',
        deliverables: [
            'Multi-step reasoning & tool calling',
            'Automated document & invoice parsing',
            'API & webhook workflow integrations',
            'Observability, rate limiting & cost monitoring',
        ],
    },
    {
        icon: Layers,
        title: 'Full-Stack Web Applications',
        tag: 'ENGINEERING',
        description:
            'Scalable SaaS architectures, internal portals, and REST/GraphQL APIs built to handle real traffic. Structured with Node.js/TypeScript, NestJS, PostgreSQL, Redis, and React.',
        deliverables: [
            'Multi-tenant database schema architecture',
            'Role-based access control (RBAC) security',
            'High-throughput asynchronous job queues (BullMQ)',
            'Third-party software & payment integrations',
        ],
    },
    {
        icon: Globe,
        title: 'Modern Website Design & Build',
        tag: 'DIGITAL PRESENCE',
        description:
            'High-conversion, accessible, and ultra-fast web platforms engineered for Nairobi SMEs and international businesses. Bespoke design systems, SEO-first architecture, and mobile-first responsiveness.',
        deliverables: [
            'Performance-first React / Next.js builds',
            'Structured SEO, canonicals, & Open Graph',
            'Interactive product catalogs & quotation funnels',
            'Fast delivery on Kenyan mobile networks',
        ],
    },
];

export function ServicesOverview() {
    return (
        <section id="services" className="border-b border-border py-28 md:py-36">
            <div className="mx-auto max-w-6xl px-6">
                <div className="flex items-center gap-3">
                    <span className="h-px w-8 bg-foreground" />
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                        Core Capabilities
                    </span>
                </div>

                <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                    <div>
                        <h2 className="max-w-2xl text-balance text-4xl font-medium leading-[1.02] tracking-tight md:text-6xl">
                            Specialized in AI.
                            <br />
                            Proven across the stack.
                        </h2>
                    </div>
                    <p className="max-w-md text-pretty leading-relaxed text-muted-foreground">
                        We build intelligent systems that ground on private data, paired with the full-stack
                        web infrastructure required to deploy them into real business operations.
                    </p>
                </div>

                <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2">
                    {SERVICES.map((service, index) => {
                        const Icon = service.icon;
                        return (
                            <div
                                key={service.title}
                                className="group relative flex flex-col justify-between rounded-2xl border border-border bg-card/40 p-8 transition-all duration-300 hover:border-foreground/30 hover:bg-card hover:shadow-md"
                            >
                                <div>
                                    <div className="flex items-center justify-between border-b border-border pb-4">
                                        <div className="flex items-center gap-3">
                                            <div className="rounded-lg bg-primary/5 p-2.5 text-foreground">
                                                <Icon className="h-5 w-5" />
                                            </div>
                                            <span className="font-mono text-xs text-muted-foreground">
                                                0{index + 1}
                                            </span>
                                        </div>
                                        <span className="rounded-full border border-border bg-background px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
                                            {service.tag}
                                        </span>
                                    </div>

                                    <h3 className="mt-6 text-2xl font-medium tracking-tight text-foreground">
                                        {service.title}
                                    </h3>
                                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                                        {service.description}
                                    </p>

                                    <div className="mt-6 border-t border-border/70 pt-6">
                                        <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground mb-3">
                                            Typical Deliverables
                                        </p>
                                        <ul className="space-y-2 text-xs text-foreground/80 font-mono">
                                            {service.deliverables.map((item) => (
                                                <li key={item} className="flex items-center gap-2">
                                                    <span className="h-1 w-1 rounded-full bg-foreground" />
                                                    <span>{item}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>

                                <div className="mt-8 pt-4">
                                    <Link
                                        to="/services"
                                        className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-foreground hover:opacity-80"
                                    >
                                        <span>View engagement details</span>
                                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                                    </Link>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
