import { useState } from 'react';
import { Seo } from '../components/seo';
import { routeMeta } from '../lib/route-meta';
import { AgencyNavbar } from '../components/layout/agency-navbar';
import { AgencyFooter } from '../components/layout/agency-footer';
import { Eyebrow } from '../components/ui/eyebrow';
import { Confetti } from '../components/ui/confetti';
import { toneAt } from '../lib/palette';
import { ArrowRight, Mail, Clock, MapPin, Send, CheckCircle2 } from 'lucide-react';

function LinkedinIcon({ className }: { className?: string }) {
    return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" width="24" height="24">
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
    );
}

const CHANNELS = [
    {
        label: 'Direct Email',
        value: 'hello@mills.co.ke',
        href: 'mailto:hello@mills.co.ke?subject=Project%20Inquiry%20%E2%80%94%20Mills',
        description: 'For scoping, RFPs, or architecture audits. Response guaranteed within 24 hours.',
        icon: Mail,
    },
    {
        label: 'LinkedIn Studio',
        value: 'linkedin.com/in/mills-mike',
        href: 'https://www.linkedin.com/in/mills-mike/',
        description: 'Direct messaging and network verification.',
        icon: LinkedinIcon,
    },
];

const SERVICES_OPTIONS = [
    'AI & RAG Systems Architecture',
    'Agentic AI Pipelines & Workflow Automation',
    'Full-Stack Web Application Build',
    'Modern Website Design & Build',
    'System Pre-Launch Audit / Advisory',
];

export default function ContactPage() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [company, setCompany] = useState('');
    const [service, setService] = useState(SERVICES_OPTIONS[0]);
    const [message, setMessage] = useState('');
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const subject = encodeURIComponent(`Project Proposal Request: ${service} — ${company || name}`);
        const body = encodeURIComponent(
            `Name: ${name}\nEmail: ${email}\nCompany / Organization: ${company}\nService Requested: ${service}\n\nProject Scope & Brief:\n${message}\n`
        );
        window.location.href = `mailto:hello@mills.co.ke?subject=${subject}&body=${body}`;
        setSubmitted(true);
    };

    return (
        <>
            <Seo {...routeMeta['/contact']}>
                <script type="application/ld+json">
                    {JSON.stringify({
                        '@context': 'https://schema.org',
                        '@type': 'BreadcrumbList',
                        itemListElement: [
                            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://mills.co.ke/' },
                            { '@type': 'ListItem', position: 2, name: 'Contact', item: 'https://mills.co.ke/contact' },
                        ],
                    })}
                </script>
            </Seo>
            <main className="min-h-dvh w-full flex flex-col relative bg-background" data-testid="page-contact">
                <AgencyNavbar />
                {submitted && <Confetti />}

                <div className="grow pt-36 md:pt-44 pb-24">
                    <div className="mx-auto max-w-5xl px-6">
                        {/* Header */}
                        <Eyebrow tone="coral">Client Engagement</Eyebrow>
                        <h1 className="mt-6 text-balance font-display text-5xl font-extrabold leading-[0.98] tracking-[-0.035em] md:text-7xl">
                            Request a
                            <br />
                            <span className="marker">proposal.</span>
                        </h1>

                        <p className="mt-8 text-pretty text-lg leading-relaxed text-muted-foreground max-w-2xl">
                            Tell us what you are building. Whether you need a production RAG pipeline,
                            agentic workflow automation, or a modern full-stack application, we provide
                            fixed-scope estimates and architectural feasibility within 48 hours.
                        </p>

                        <div className="mt-16 grid gap-12 lg:grid-cols-12">
                            {/* Left Form Column (7 cols) */}
                            <div className="lg:col-span-7">
                                <div className="rounded-3xl border border-border bg-card p-7 md:p-9 shadow-[0_18px_40px_-28px_rgba(31,42,37,0.45)]">
                                    <h2 className="font-display text-2xl font-bold tracking-tight mb-6">
                                        Project Inquiry Form
                                    </h2>

                                    {submitted ? (
                                        <div className="rounded-2xl border border-lime-deep/40 bg-lime/25 p-8 text-center space-y-3">
                                            <div className="mx-auto w-12 h-12 rounded-full bg-lime text-primary flex items-center justify-center">
                                                <CheckCircle2 className="w-5 h-5" />
                                            </div>
                                            <h3 className="font-display text-xl font-bold text-foreground">Inquiry ready to send</h3>
                                            <p className="text-sm text-muted-foreground max-w-md mx-auto">
                                                Your email client should have opened with your project brief. You can also email us directly at{' '}
                                                <a href="mailto:hello@mills.co.ke" className="text-foreground underline font-medium">
                                                    hello@mills.co.ke
                                                </a>.
                                            </p>
                                        </div>
                                    ) : (
                                        <form onSubmit={handleSubmit} className="space-y-5">
                                            <div className="grid gap-5 sm:grid-cols-2">
                                                <div className="space-y-1.5">
                                                    <label className="font-mono text-xs text-muted-foreground uppercase tracking-wider">
                                                        Your Name *
                                                    </label>
                                                    <input
                                                        type="text"
                                                        required
                                                        value={name}
                                                        onChange={(e) => setName(e.target.value)}
                                                        placeholder="e.g. Alex Kamau"
                                                        className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground transition-shadow focus:outline-none focus:border-ultramarine focus:ring-2 focus:ring-ultramarine/20"
                                                    />
                                                </div>
                                                <div className="space-y-1.5">
                                                    <label className="font-mono text-xs text-muted-foreground uppercase tracking-wider">
                                                        Work Email *
                                                    </label>
                                                    <input
                                                        type="email"
                                                        required
                                                        value={email}
                                                        onChange={(e) => setEmail(e.target.value)}
                                                        placeholder="alex@company.com"
                                                        className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground transition-shadow focus:outline-none focus:border-ultramarine focus:ring-2 focus:ring-ultramarine/20"
                                                    />
                                                </div>
                                            </div>

                                            <div className="space-y-1.5">
                                                <label className="font-mono text-xs text-muted-foreground uppercase tracking-wider">
                                                    Company / Organization
                                                </label>
                                                <input
                                                    type="text"
                                                    value={company}
                                                    onChange={(e) => setCompany(e.target.value)}
                                                    placeholder="Company or venture name"
                                                    className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground transition-shadow focus:outline-none focus:border-ultramarine focus:ring-2 focus:ring-ultramarine/20"
                                                />
                                            </div>

                                            <div className="space-y-1.5">
                                                <label className="font-mono text-xs text-muted-foreground uppercase tracking-wider">
                                                    Primary Service Needed *
                                                </label>
                                                <select
                                                    value={service}
                                                    onChange={(e) => setService(e.target.value)}
                                                    className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground transition-shadow focus:outline-none focus:border-ultramarine focus:ring-2 focus:ring-ultramarine/20"
                                                >
                                                    {SERVICES_OPTIONS.map((opt) => (
                                                        <option key={opt} value={opt}>
                                                            {opt}
                                                        </option>
                                                    ))}
                                                </select>
                                            </div>

                                            <div className="space-y-1.5">
                                                <label className="font-mono text-xs text-muted-foreground uppercase tracking-wider">
                                                    Project Scope &amp; Deliverables *
                                                </label>
                                                <textarea
                                                    required
                                                    rows={4}
                                                    value={message}
                                                    onChange={(e) => setMessage(e.target.value)}
                                                    placeholder="Briefly describe your use case, data sources, or target deadline..."
                                                    className="w-full rounded-xl border border-border bg-background p-4 text-sm text-foreground placeholder:text-muted-foreground transition-shadow focus:outline-none focus:border-ultramarine focus:ring-2 focus:ring-ultramarine/20"
                                                />
                                            </div>

                                            <button
                                                type="submit"
                                                className="lift w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary py-3.5 text-sm font-medium text-primary-foreground cursor-pointer"
                                            >
                                                <Send className="h-4 w-4" />
                                                <span>Send Proposal Request</span>
                                            </button>
                                        </form>
                                    )}
                                </div>
                            </div>

                            {/* Right Channels & Info Column (5 cols) */}
                            <div className="lg:col-span-5 flex flex-col gap-6">
                                <div className="rounded-3xl bg-sunflower/25 p-7 md:p-8 flex flex-col gap-5">
                                    <h2 className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                                        Studio Location &amp; Status
                                    </h2>

                                    <div className="flex items-start gap-3.5">
                                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-coral text-primary">
                                            <MapPin className="h-4 w-4" />
                                        </span>
                                        <div>
                                            <p className="font-medium text-foreground text-sm">Nairobi, Kenya</p>
                                            <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                                                Serving East African businesses and remote teams across Europe, North America, and globally.
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-3.5">
                                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-ultramarine text-white">
                                            <Clock className="h-4 w-4" />
                                        </span>
                                        <div>
                                            <p className="font-medium text-foreground text-sm">Response Time</p>
                                            <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                                                We reply to all qualified client inquiries within 24 hours with architectural feedback.
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex flex-col gap-4">
                                    <h2 className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                                        Direct Channels
                                    </h2>

                                    {CHANNELS.map((channel, i) => {
                                        const Icon = channel.icon;
                                        const tone = toneAt(i, 2);
                                        return (
                                            <a
                                                key={channel.label}
                                                href={channel.href}
                                                target={channel.label === 'LinkedIn Studio' ? '_blank' : undefined}
                                                rel={channel.label === 'LinkedIn Studio' ? 'noopener noreferrer' : undefined}
                                                className={`lift group rounded-2xl border border-border bg-card p-5 block text-left ${tone.hoverBorder}`}
                                            >
                                                <div className="flex items-center gap-3">
                                                    <div className={`rounded-full p-2 ${tone.fill}`}>
                                                        <Icon className="h-4 w-4" />
                                                    </div>
                                                    <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                                                        {channel.label}
                                                    </span>
                                                </div>
                                                <p className="mt-3 flex items-center gap-1.5 text-base font-medium text-foreground">
                                                    {channel.value}
                                                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                                                </p>
                                                <p className="mt-1 text-xs text-muted-foreground">
                                                    {channel.description}
                                                </p>
                                            </a>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <AgencyFooter />
            </main>
        </>
    );
}
