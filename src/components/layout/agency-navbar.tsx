import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// One entry per destination. `hash` links scroll to a home-page section,
// `to` links open their own page. Each owns one Signal colour.
type NavItem = { label: string; dot: string; underline: string } & (
    | { hash: string; to?: never }
    | { to: string; hash?: never }
);

const NAV: NavItem[] = [
    { label: 'Work', hash: 'work', dot: 'bg-coral', underline: 'after:bg-coral' },
    { label: 'Services', to: '/services', dot: 'bg-ultramarine', underline: 'after:bg-ultramarine' },
    { label: 'Process', hash: 'process', dot: 'bg-sunflower', underline: 'after:bg-sunflower' },
    { label: 'FAQ', hash: 'faq', dot: 'bg-lime-deep', underline: 'after:bg-lime-deep' },
    {
        label: 'About',
        to: '/about',
        // About represents the whole studio, so its dot carries all four colours
        dot: 'bg-[conic-gradient(var(--coral)_0_25%,var(--ultramarine)_0_50%,var(--sunflower)_0_75%,var(--lime)_0)]',
        underline: 'after:bg-primary',
    },
];

const linkClass =
    'group/link relative inline-flex items-center gap-2 text-sm transition-colors hover:text-foreground after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-full after:origin-left after:rounded-full after:transition-transform after:duration-300 hover:after:scale-x-100';
const dotClass = 'h-2 w-2 rounded-full transition-transform duration-300 group-hover/link:scale-150';
const mobileLinkClass =
    'inline-flex items-center gap-3 py-1 text-base font-medium transition-colors hover:text-foreground';

export function AgencyNavbar() {
    const [scrolled, setScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 24);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const closeMenu = () => setIsMobileMenuOpen(false);

    // On the home page, scroll straight to the section; elsewhere, go home and
    // let ScrollToTop (App.tsx) scroll to the hash once the page has rendered.
    const handleHashClick = (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
        e.preventDefault();
        closeMenu();
        if (location.pathname === '/') {
            document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
        } else {
            navigate(`/#${hash}`);
        }
    };

    const isCurrent = (item: NavItem) => Boolean(item.to && location.pathname === item.to);

    const renderLink = (item: NavItem, mobile: boolean) => {
        const current = isCurrent(item);
        const className = mobile
            ? `${mobileLinkClass} ${current ? 'text-foreground' : 'text-muted-foreground'}`
            : `${linkClass} ${item.underline} ${current ? 'text-foreground after:scale-x-100' : 'text-muted-foreground after:scale-x-0'}`;
        const dot = (
            <span
                className={mobile ? `h-2.5 w-2.5 rounded-full ${item.dot}` : `${dotClass} ${item.dot}`}
                aria-hidden="true"
            />
        );

        const { hash } = item;
        if (hash !== undefined) {
            return (
                <a key={item.label} href={`/#${hash}`} onClick={(e) => handleHashClick(e, hash)} className={className}>
                    {dot}
                    {item.label}
                </a>
            );
        }
        return (
            <Link
                key={item.label}
                to={item.to}
                onClick={closeMenu}
                aria-current={current ? 'page' : undefined}
                className={className}
            >
                {dot}
                {item.label}
            </Link>
        );
    };

    return (
        <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4">
            <nav
                className={`relative flex w-full max-w-6xl items-center justify-between rounded-full px-5 py-3 transition-all duration-300 md:px-6 ${
                    scrolled
                        ? 'border border-border bg-background/85 shadow-sm backdrop-blur-md'
                        : 'border border-transparent'
                }`}
                aria-label="Agency Navigation"
            >
                {/* Logo */}
                <Link to="/" onClick={closeMenu} className="group/logo flex items-baseline gap-2 z-50">
                    <span className="font-display text-2xl font-extrabold tracking-[-0.03em]">
                        Mills
                        <span className="inline-block text-coral transition-transform duration-300 group-hover/logo:-translate-y-1">.</span>
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                        Software &amp; AI Studio
                    </span>
                </Link>

                {/* Desktop links */}
                <div className="hidden items-center gap-8 md:flex">{NAV.map((item) => renderLink(item, false))}</div>

                {/* Desktop and Mobile CTAs */}
                <div className="flex items-center gap-2 z-50">
                    <Link
                        to="/contact"
                        onClick={closeMenu}
                        className="group/cta hidden sm:inline-flex items-center gap-1.5 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-all hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-12px_var(--coral)]"
                    >
                        <span>Request a Proposal</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/cta:translate-x-0.5" />
                    </Link>

                    {/* Hamburger Button */}
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        aria-label="Toggle mobile menu"
                        aria-expanded={isMobileMenuOpen}
                        className="rounded-full p-2.5 text-foreground hover:bg-foreground/5 md:hidden cursor-pointer"
                    >
                        {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                    </button>
                </div>

                {/* Mobile Dropdown Menu Card */}
                <AnimatePresence>
                    {isMobileMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: -15, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -15, scale: 0.95 }}
                            transition={{ duration: 0.2, ease: 'easeOut' }}
                            className="absolute top-full left-0 right-0 mt-3 flex flex-col gap-4 rounded-3xl border border-border bg-background/95 p-6 shadow-lg backdrop-blur-md md:hidden"
                        >
                            <div className="flex flex-col gap-3">{NAV.map((item) => renderLink(item, true))}</div>

                            <hr className="border-border my-1" />

                            <Link
                                to="/contact"
                                onClick={closeMenu}
                                className="lift inline-flex w-full items-center justify-center rounded-full bg-primary py-3 text-sm font-medium text-primary-foreground"
                            >
                                Request a Proposal
                            </Link>
                        </motion.div>
                    )}
                </AnimatePresence>
            </nav>
        </header>
    );
}
