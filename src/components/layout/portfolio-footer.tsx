import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export function PortfolioFooter() {
    return (
        <footer className="border-t border-border bg-background py-14">
            <div className="mx-auto max-w-6xl px-6">
                <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <p className="font-medium text-foreground">Michael Mills Ngaira</p>
                        <p className="font-mono text-xs text-muted-foreground mt-1">
                            AI &amp; RAG Engineer &bull; Nairobi, Kenya &bull; BSc Computer Science (2023)
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-6 text-xs font-mono text-muted-foreground">
                        <a
                            href="https://github.com/mikemills254"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 hover:text-foreground transition-colors"
                        >
                            GitHub
                            <ArrowUpRight className="h-3 w-3" />
                        </a>
                        <a
                            href="https://www.linkedin.com/in/mills-mike/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 hover:text-foreground transition-colors"
                        >
                            LinkedIn
                            <ArrowUpRight className="h-3 w-3" />
                        </a>
                        <a
                            href="mailto:mike@mills.co.ke"
                            className="hover:text-foreground transition-colors"
                        >
                            mike@mills.co.ke
                        </a>
                        <Link
                            to="/"
                            className="hover:text-foreground transition-colors underline"
                        >
                            mills.co.ke Agency Root
                        </Link>
                    </div>
                </div>

                <div className="mt-8 border-t border-border/60 pt-6 flex flex-col sm:flex-row items-center justify-between text-[11px] font-mono text-muted-foreground gap-2">
                    <p>&copy; {new Date().getFullYear()} Michael Mills Ngaira. Direct recruiter profile.</p>
                    <p>noindex &bull; direct link access only</p>
                </div>
            </div>
        </footer>
    );
}
