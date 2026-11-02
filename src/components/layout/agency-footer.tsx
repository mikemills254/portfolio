import { Link } from 'react-router-dom';

export function AgencyFooter() {
    return (
        <footer className="border-t border-border bg-background py-16">
            <div className="mx-auto max-w-6xl px-6">
                <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
                    <div className="max-w-sm">
                        <div className="flex items-baseline gap-2">
                            <span className="text-xl font-semibold tracking-tight">Mills</span>
                            <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                                AI &amp; RAG Systems Studio
                            </span>
                        </div>
                        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                            Software engineering agency specializing in production Retrieval-Augmented
                            Generation (RAG), agentic workflows, and full-stack web applications for
                            businesses in Nairobi and international teams.
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-16">
                        <div>
                            <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                                Studio
                            </p>
                            <ul className="mt-4 flex flex-col gap-3 text-sm">
                                <li>
                                    <a href="/#work" className="text-muted-foreground transition-colors hover:text-foreground">
                                        Case Studies
                                    </a>
                                </li>
                                <li>
                                    <a href="/#services" className="text-muted-foreground transition-colors hover:text-foreground">
                                        Services
                                    </a>
                                </li>
                                <li>
                                    <a href="/#process" className="text-muted-foreground transition-colors hover:text-foreground">
                                        How We Work
                                    </a>
                                </li>
                                <li>
                                    <Link to="/services" className="text-muted-foreground transition-colors hover:text-foreground">
                                        Engagement Tiers
                                    </Link>
                                </li>
                                <li>
                                    <a href="/#faq" className="text-muted-foreground transition-colors hover:text-foreground">
                                        FAQ
                                    </a>
                                </li>
                            </ul>
                        </div>
                        <div>
                            <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                                Contact
                            </p>
                            <ul className="mt-4 flex flex-col gap-3 text-sm">
                                <li>
                                    <a
                                        href="mailto:hello@mills.co.ke"
                                        className="text-muted-foreground transition-colors hover:text-foreground"
                                    >
                                        hello@mills.co.ke
                                    </a>
                                </li>
                                <li>
                                    <Link
                                        to="/contact"
                                        className="text-muted-foreground transition-colors hover:text-foreground"
                                    >
                                        Request Proposal
                                    </Link>
                                </li>
                                <li>
                                    <a
                                        href="https://www.linkedin.com/in/mills-mike/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-muted-foreground transition-colors hover:text-foreground"
                                    >
                                        LinkedIn
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="https://github.com/mikemills254"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-muted-foreground transition-colors hover:text-foreground"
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
