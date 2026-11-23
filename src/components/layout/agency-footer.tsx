import { Link } from 'react-router-dom';
import { SignalStripe } from '../ui/eyebrow';

// Mirrors the navbar: one link per destination.
const STUDIO_LINKS = [
    { label: 'Case Studies', to: '/#work' },
    { label: 'Services', to: '/services' },
    { label: 'How We Work', to: '/#process' },
    { label: 'FAQ', to: '/#faq' },
    { label: 'About', to: '/about' },
];

export function AgencyFooter() {
    return (
        <footer className="bg-background">
            <SignalStripe />
            <div className="mx-auto max-w-6xl px-6 py-16">
                <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
                    <div className="max-w-sm">
                        <div className="flex items-baseline gap-2">
                            <span className="font-display text-2xl font-extrabold tracking-[-0.03em]">
                                Mills<span className="text-coral">.</span>
                            </span>
                            <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                                Software &amp; AI Studio
                            </span>
                        </div>
                        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                            Software studio building mobile apps, web platforms and business systems,
                            with a specialty in production AI: Retrieval-Augmented Generation (RAG) and
                            agentic workflows. For businesses in Nairobi and international teams.
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-16">
                        <div>
                            <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                                <span className="h-1.5 w-1.5 rounded-full bg-coral" />
                                Studio
                            </p>
                            <ul className="mt-4 flex flex-col gap-3 text-sm">
                                {STUDIO_LINKS.map((link) => (
                                    <li key={link.to}>
                                        <Link
                                            to={link.to}
                                            className="text-muted-foreground underline-offset-4 decoration-coral decoration-2 transition-colors hover:text-foreground hover:underline"
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                                <span className="h-1.5 w-1.5 rounded-full bg-ultramarine" />
                                Contact
                            </p>
                            <ul className="mt-4 flex flex-col gap-3 text-sm">
                                <li>
                                    <a
                                        href="mailto:hello@mills.co.ke"
                                        className="text-muted-foreground underline-offset-4 decoration-coral decoration-2 transition-colors hover:text-foreground hover:underline"
                                    >
                                        hello@mills.co.ke
                                    </a>
                                </li>
                                <li>
                                    <Link
                                        to="/contact"
                                        className="text-muted-foreground underline-offset-4 decoration-coral decoration-2 transition-colors hover:text-foreground hover:underline"
                                    >
                                        Request Proposal
                                    </Link>
                                </li>
                                <li>
                                    <a
                                        href="https://www.linkedin.com/in/mills-mike/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-muted-foreground underline-offset-4 decoration-coral decoration-2 transition-colors hover:text-foreground hover:underline"
                                    >
                                        LinkedIn
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="https://github.com/mikemills254"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-muted-foreground underline-offset-4 decoration-coral decoration-2 transition-colors hover:text-foreground hover:underline"
                                    >
                                        GitHub
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 text-xs text-muted-foreground sm:flex-row">
                    <p className="font-mono">
                        &copy; {new Date().getFullYear()} Mills. All rights reserved. Nairobi, Kenya.
                    </p>

                    <div className="flex items-center gap-6">
                        <div className="flex items-center gap-2 font-mono">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            <span>Accepting client projects</span>
                        </div>
                        {/* Allowed unobtrusive founder link */}
                        <Link
                            to="/portfolio"
                            className="font-mono text-muted-foreground/70 transition-colors hover:text-foreground hover:underline"
                            title="Founder engineering profile"
                        >
                            Meet the founder &rarr;
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
