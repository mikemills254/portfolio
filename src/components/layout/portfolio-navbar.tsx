import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Download, FileText, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_LINKS = [
    { label: 'Overview', href: '#overview' },
    { label: 'Stack', href: '#stack' },
    { label: 'Experience', href: '#experience' },
    { label: 'Engineering Projects', href: '#projects' },
    { label: 'Education', href: '#education' },
];

export function PortfolioNavbar() {
    const [scrolled, setScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        if (href.startsWith('#')) {
            e.preventDefault();
            setIsMobileMenuOpen(false);
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        }
    };

    return (
        <header className="fixed inset-x-0 top-0 z-50 flex flex-col items-center px-4 pt-3">
            {/* Top Backlink Bar */}
            <div className="w-full max-w-6xl pb-2 flex justify-between items-center text-xs font-mono text-muted-foreground">
                <Link
                    to="/"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
                >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    <span>Founder of <strong>mills.co.ke</strong> (Agency Studio)</span>
                </Link>

                <div className="hidden sm:flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    <span>Direct Hiring Candidate View</span>
                </div>
            </div>

            {/* Main Personal Nav */}
            <nav
                className={`relative flex w-full max-w-6xl items-center justify-between rounded-full px-5 py-2.5 transition-all duration-300 md:px-6 ${
                    scrolled
                        ? 'border border-border bg-background/90 shadow-sm backdrop-blur-md'
                        : 'border border-border/60 bg-background/60 backdrop-blur-sm'
                }`}
                aria-label="Personal Portfolio Navigation"
            >
                {/* Brand / Identity */}
                <a href="#overview" className="flex items-baseline gap-2">
                    <span className="text-base font-semibold tracking-tight">Michael Mills Ngaira</span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground hidden sm:inline">
                        AI &amp; RAG Engineer
                    </span>
                </a>

                {/* Nav Links */}
                <div className="hidden items-center gap-6 lg:flex">
                    {NAV_LINKS.map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            onClick={(e) => scrollToSection(e, link.href)}
                            className="text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
                        >
                            {link.label}
                        </a>
                    ))}
                </div>

                {/* Right Action: CV Download */}
                <div className="flex items-center gap-3">
                    <a
                        href="/cv-michael-mills.pdf"
                        download="Michael_Mills_Ngaira_CV.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90"
                    >
                        <FileText className="h-3.5 w-3.5" />
                        <span>Download CV</span>
                        <Download className="h-3 w-3 opacity-70" />
                    </a>

                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        aria-label="Toggle navigation menu"
                        className="rounded-full p-2 text-foreground hover:bg-foreground/5 lg:hidden cursor-pointer"
                    >
                        {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                    </button>
                </div>

                {/* Mobile Dropdown */}
                <AnimatePresence>
                    {isMobileMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: -10, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -10, scale: 0.98 }}
                            transition={{ duration: 0.2 }}
                            className="absolute top-full left-0 right-0 mt-3 flex flex-col gap-3 rounded-2xl border border-border bg-background/95 p-5 shadow-lg backdrop-blur-md lg:hidden"
                        >
                            {NAV_LINKS.map((link) => (
                                <a
                                    key={link.label}
                                    href={link.href}
                                    onClick={(e) => scrollToSection(e, link.href)}
                                    className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground py-1"
                                >
                                    {link.label}
                                </a>
                            ))}
                            <hr className="border-border my-1" />
                            <a
                                href="/cv-michael-mills.pdf"
                                download="Michael_Mills_Ngaira_CV.pdf"
                                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary py-2.5 text-xs font-medium text-primary-foreground"
                            >
                                <Download className="h-3.5 w-3.5" />
                                Download Curriculum Vitae
                            </a>
                        </motion.div>
                    )}
                </AnimatePresence>
            </nav>
        </header>
    );
}
