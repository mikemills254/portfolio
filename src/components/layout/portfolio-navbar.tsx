import { useEffect, useState } from 'react';
import { Download, FileText, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toneAt } from '../../lib/palette';
import { personalProfile } from '../../data/personal-profile';

// Same order as the sections on the page. The name links back to the overview.
const NAV_LINKS = [
    { label: 'Experience', id: 'experience' },
    { label: 'Research', id: 'research' },
    { label: 'Products', id: 'products' },
    { label: 'Projects', id: 'projects' },
    { label: 'Stack', id: 'stack' },
    { label: 'Education', id: 'education' },
];
const MOBILE_LINKS = [{ label: 'Overview', id: 'overview' }, ...NAV_LINKS];

export function PortfolioNavbar() {
    const [scrolled, setScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [activeId, setActiveId] = useState('overview');

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    // Highlight the section currently in the middle band of the screen.
    useEffect(() => {
        const sections = MOBILE_LINKS.map((l) => document.getElementById(l.id)).filter(
            (el): el is HTMLElement => el !== null,
        );
        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries.filter((e) => e.isIntersecting);
                if (visible.length > 0) setActiveId(visible[0].target.id);
            },
            { rootMargin: '-45% 0px -50% 0px' },
        );
        sections.forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, []);

    const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
        e.preventDefault();
        setIsMobileMenuOpen(false);
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <header className="fixed inset-x-0 top-0 z-50 flex flex-col items-center px-4 pt-4">
            <nav
                className={`relative flex w-full max-w-6xl items-center justify-between gap-4 rounded-full py-2.5 pl-5 pr-2.5 transition-all duration-300 md:pl-6 ${
                    scrolled
                        ? 'border border-border bg-background/90 shadow-sm backdrop-blur-md'
                        : 'border border-border/60 bg-background/60 backdrop-blur-sm'
                }`}
                aria-label="Personal Portfolio Navigation"
            >
                {/* Brand */}
                <a
                    href="#overview"
                    onClick={(e) => scrollToSection(e, 'overview')}
                    className="flex min-w-0 shrink-0 items-baseline gap-3 whitespace-nowrap"
                >
                    <span className="font-display text-lg font-extrabold tracking-tight">
                        <span className="sm:hidden">Michael Mills</span>
                        <span className="hidden sm:inline">{personalProfile.name}</span>
                        <span className="text-lime-deep">.</span>
                    </span>
                    {/* Tagline only where there is room for it (the links take this space on wide screens) */}
                    <span className="hidden font-mono text-[10px] uppercase tracking-wider text-muted-foreground md:inline xl:hidden">
                        {personalProfile.title}
                    </span>
                </a>

                {/* Desktop links */}
                <div className="hidden items-center gap-5 xl:flex">
                    {NAV_LINKS.map((link, i) => {
                        const active = activeId === link.id;
                        return (
                            <a
                                key={link.id}
                                href={`#${link.id}`}
                                onClick={(e) => scrollToSection(e, link.id)}
                                aria-current={active ? 'location' : undefined}
                                className={`group/link inline-flex items-center gap-1.5 whitespace-nowrap text-xs font-medium transition-colors hover:text-foreground ${
                                    active ? 'text-foreground' : 'text-muted-foreground'
                                }`}
                            >
                                <span
                                    aria-hidden="true"
                                    className={`h-1.5 w-1.5 rounded-full transition-transform group-hover/link:scale-150 ${toneAt(i + 1, 3).dot} ${active ? 'scale-150' : ''}`}
                                />
                                {link.label}
                            </a>
                        );
                    })}
                </div>

                {/* Actions */}
                <div className="flex shrink-0 items-center gap-1.5">
                    <a
                        href={personalProfile.cvPath}
                        download="Michael_Mills_Ngaira_CV.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="lift inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-primary px-4 py-2.5 text-xs font-medium text-primary-foreground [--lift-glow:var(--lime-deep)]"
                    >
                        <FileText className="h-3.5 w-3.5" />
                        <span className="sm:hidden">CV</span>
                        <span className="hidden sm:inline">Download CV</span>
                        <Download className="hidden h-3 w-3 opacity-70 sm:block" />
                    </a>

                    <button
                        type="button"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        aria-label="Toggle navigation menu"
                        aria-expanded={isMobileMenuOpen}
                        className="cursor-pointer rounded-full p-2.5 text-foreground hover:bg-foreground/5 xl:hidden"
                    >
                        {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                    </button>
                </div>

                {/* Menu for screens without the desktop links */}
                <AnimatePresence>
                    {isMobileMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: -10, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -10, scale: 0.98 }}
                            transition={{ duration: 0.2 }}
                            className="absolute left-0 right-0 top-full mt-3 rounded-3xl border border-border bg-background/95 p-4 shadow-lg backdrop-blur-md sm:p-5 xl:hidden"
                        >
                            <p className="px-2 pb-3 font-mono text-[10px] uppercase tracking-wider text-muted-foreground md:hidden">
                                {personalProfile.title}
                            </p>
                            <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
                                {MOBILE_LINKS.map((link, i) => {
                                    const active = activeId === link.id;
                                    return (
                                        <a
                                            key={link.id}
                                            href={`#${link.id}`}
                                            onClick={(e) => scrollToSection(e, link.id)}
                                            aria-current={active ? 'location' : undefined}
                                            className={`inline-flex items-center gap-2.5 rounded-2xl px-3 py-2.5 text-sm font-medium transition-colors ${
                                                active ? 'bg-secondary text-foreground' : 'text-muted-foreground hover:bg-secondary/60 hover:text-foreground'
                                            }`}
                                        >
                                            <span aria-hidden="true" className={`h-2 w-2 shrink-0 rounded-full ${toneAt(i, 3).dot}`} />
                                            {link.label}
                                        </a>
                                    );
                                })}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </nav>
        </header>
    );
}
