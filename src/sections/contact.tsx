import { ArrowRight, Calendar, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { TONES, toneAt } from '../lib/palette';

const channels = [
    {
        label: 'Client Inquiries',
        value: 'hello@mills.co.ke',
        caption: 'Response within 24 hours',
        href: 'mailto:hello@mills.co.ke?subject=Agency%20Project%20Inquiry%20%E2%80%94%20Mills',
    },
    {
        label: 'Strategy Session',
        value: 'Book 30-min call',
        caption: 'Architecture & scoping session',
        href: 'mailto:hello@mills.co.ke?subject=Schedule%2030-min%20AI%20Strategy%20Call',
    },
    {
        label: 'Direct Channel',
        value: 'mike@mills.co.ke',
        caption: 'Lead engineer direct',
        href: 'mailto:mike@mills.co.ke',
    },
];

export default function Contact() {
    return (
        <section id="contact" className="relative overflow-hidden border-b border-primary/15 bg-coral py-28 text-primary md:py-40">
            {/* soft sunflower + ultramarine glows */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                    backgroundImage: [
                        'radial-gradient(ellipse 40% 50% at 0% 100%, rgba(255, 201, 60, 0.55), transparent 70%)',
                        'radial-gradient(ellipse 35% 45% at 100% 0%, rgba(183, 195, 255, 0.55), transparent 70%)',
                    ].join(', '),
                }}
            />
            <div className="relative mx-auto max-w-4xl px-6 text-center">
                {/* Availability Badge */}
                <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full bg-background px-3.5 py-1.5 font-mono text-xs text-foreground shadow-sm">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span>Accepting client projects for Q3 / Q4</span>
                </div>

                <div className="flex items-center justify-center gap-3">
                    <span className="h-1.5 w-8 rounded-full bg-primary" />
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-primary/80">
                        Let&apos;s Build Your System
                    </span>
                    <span className="h-1.5 w-8 rounded-full bg-primary" />
                </div>

                <h2 className="mx-auto mt-8 max-w-3xl text-balance font-display text-5xl font-bold leading-none tracking-[-0.03em] md:text-7xl">
                    Engineering
                    <br />
                    that <span className={`marker ${TONES.sunflower.marker}`}>delivers.</span>
                </h2>

                <p className="mx-auto mt-8 max-w-xl text-pretty text-lg leading-relaxed text-primary/80">
                    We partner with businesses in Nairobi and international teams who have
                    real engineering requirements — whether you need a production RAG pipeline,
                    agentic workflow automation, or a modern full-stack web application.
                </p>

                <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
                    <Link
                        to="/contact"
                        className="lift inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground [--lift-glow:var(--primary)]"
                    >
                        <Mail className="h-4 w-4" />
                        Request a Proposal
                        <ArrowRight className="h-4 w-4" />
                    </Link>
                    <a
                        href="mailto:hello@mills.co.ke?subject=Schedule%2030-min%20AI%20Strategy%20Call"
                        className="lift inline-flex items-center gap-2 rounded-full bg-background px-6 py-3.5 text-sm font-medium text-foreground hover:bg-sunflower [--lift-glow:var(--primary)]"
                    >
                        <Calendar className="h-4 w-4" />
                        Book a Strategy Call
                    </a>
                </div>

                <div className="mx-auto mt-16 grid max-w-3xl gap-4 sm:grid-cols-3">
                    {channels.map((channel, i) => (
                        <a
                            key={channel.label}
                            href={channel.href}
                            className="lift group rounded-2xl bg-background p-6 text-left [--lift-glow:var(--primary)]"
                        >
                            <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                                <span className={`h-2 w-2 rounded-full ${toneAt(i, 1).dot}`} />
                                {channel.label}
                            </p>
                            <p className="mt-2 flex items-center gap-1.5 text-base font-medium text-foreground">
                                {channel.value}
                                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                            </p>
                            <p className="mt-1 font-mono text-[11px] text-muted-foreground">
                                {channel.caption}
                            </p>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
}