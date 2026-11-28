import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
    ArrowRight,
    ArrowUpRight,
    CheckCircle2,
    Code2,
    Download,
    FileText,
    GraduationCap,
    Mail,
    MapPin,
    Quote,
    ScrollText,
    Sparkles,
} from 'lucide-react';
import { Seo } from '../components/seo';
import { routeMeta } from '../lib/route-meta';
import { PortfolioLayout } from '../components/layout/portfolio-layout';
import { Eyebrow } from '../components/ui/eyebrow';
import { personalProfile } from '../data/personal-profile';
import { caseStudies, OGP_FEATURE_URL, publicOutcome } from '../data/case-studies';

// Case studies shown on the portfolio. ProofPoint stays on the studio site only.
const PORTFOLIO_EXCLUDE = new Set(['proofpoint']);
const portfolioProjects = caseStudies.filter((p) => !PORTFOLIO_EXCLUDE.has(p.slug));
import { products } from '../data/products';
import { TONES, toneAt, type Tone } from '../lib/palette';

function GithubIcon({ className }: { className?: string }) {
    return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" width="20" height="20">
            <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
            />
        </svg>
    );
}

function LinkedinIcon({ className }: { className?: string }) {
    return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" width="20" height="20">
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
    );
}

// Highlights: every figure comes from the case studies, products or profile.
const paper = personalProfile.publications[0];

const HIGHLIGHTS = [
    ...(paper ? [{ value: 'IEEE', label: `Published co-author, ${paper.venue} ${paper.year}` }] : []),
    { value: 'OGP', label: 'Sauti ya Bajeti, featured by the Open Government Partnership' },
    { value: String(portfolioProjects.length), label: 'Production systems shipped' },
    { value: String(products.length), label: `Products built and run: ${products.map((p) => p.name).join(' & ')}` },
];

// Project filters by kind of work (tech tags overlap too much to be useful with this many projects)
type Kind = 'ai' | 'web' | 'business';
const KINDS: { key: Kind | 'all'; label: string; tone?: Tone }[] = [
    { key: 'all', label: 'All work' },
    { key: 'ai', label: 'AI & RAG', tone: 'ultramarine' },
    { key: 'web', label: 'Web & products', tone: 'coral' },
    { key: 'business', label: 'Business systems', tone: 'lime' },
];
const KIND_BY_SLUG: Record<string, Kind> = {
    'sauti-ya-bajeti': 'ai',
    'civic-rag-assistant': 'ai',
    'business-management-platform': 'business',
    'pharmacy-inventory-system': 'business',
};
const kindOf = (slug: string): Kind => KIND_BY_SLUG[slug] ?? 'web';
const toneOfKind: Record<Kind, Tone> = { ai: 'ultramarine', web: 'coral', business: 'lime' };

const outlineButton =
    'lift inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-3.5 text-sm font-medium text-foreground hover:bg-sunflower';

export default function Portfolio() {
    const [kind, setKind] = useState<Kind | 'all'>('all');
    const projects = portfolioProjects.filter((p) => kind === 'all' || kindOf(p.slug) === kind);
    // Only offer filters that match at least one project
    const kinds = KINDS.map((k) => ({
        ...k,
        count: k.key === 'all' ? portfolioProjects.length : portfolioProjects.filter((p) => kindOf(p.slug) === k.key).length,
    })).filter((k) => k.count > 0);
    const degree = personalProfile.education[0];
    const current = personalProfile.experience.find((e) => /present/i.test(e.period));

    return (
        <>
            <Seo {...routeMeta['/portfolio']}>
                {/* Person JSON-LD strictly isolated on /portfolio */}
                <script type="application/ld+json">
                    {JSON.stringify({
                        '@context': 'https://schema.org',
                        '@type': 'Person',
                        name: personalProfile.name,
                        jobTitle: personalProfile.title,
                        url: 'https://mills.co.ke/portfolio',
                        homeLocation: { '@type': 'Place', name: personalProfile.location },
                        alumniOf: { '@type': 'CollegeOrUniversity', name: degree?.institution ?? 'Maasai Mara University' },
                        knowsAbout: personalProfile.coreStack,
                        sameAs: [personalProfile.socials.linkedin, personalProfile.socials.github],
                    })}
                </script>
            </Seo>

            <PortfolioLayout>
                {/* ------------------------------------------------------------ Overview */}
                <section id="overview" className="scroll-mt-28 border-b border-border pt-32 pb-20 md:pt-40 md:pb-24">
                    <div className="mx-auto max-w-7xl px-6">
                        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
                            <div className="max-w-3xl">
                                <span className="inline-flex items-center gap-2 rounded-full bg-lime px-3.5 py-1.5 font-mono text-xs text-primary">
                                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
                                    Open to engineering roles &amp; contracts
                                </span>

                                <h1 className="mt-6 text-balance font-display text-5xl font-extrabold leading-[0.96] tracking-[-0.035em] sm:text-6xl md:text-7xl">
                                    {personalProfile.name.split(' ').map((word, i, words) => (
                                        <span key={word}>
                                            {word === 'Mills' ? <span className={`marker ${TONES.lime.marker}`}>{word}</span> : word}
                                            {i < words.length - 1 ? ' ' : ''}
                                        </span>
                                    ))}
                                </h1>

                                <p className="mt-5 inline-flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-sm text-foreground md:text-base">
                                    <span>{personalProfile.title}</span>
                                    <span className="h-1.5 w-1.5 rounded-full bg-lime-deep" />
                                    <span className="inline-flex items-center gap-1.5">
                                        <MapPin className="h-4 w-4" />
                                        {personalProfile.location}
                                    </span>
                                </p>

                                <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
                                    {personalProfile.summary}
                                </p>

                                <div className="mt-8 flex flex-wrap items-center gap-3">
                                    <a
                                        href={personalProfile.cvPath}
                                        download="Michael_Mills_Ngaira_CV.pdf"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="lift inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground [--lift-glow:var(--lime-deep)]"
                                    >
                                        <FileText className="h-4 w-4" />
                                        Download CV
                                        <Download className="h-3.5 w-3.5 opacity-70" />
                                    </a>
                                    <a href={`mailto:${personalProfile.socials.email}`} className={outlineButton}>
                                        <Mail className="h-4 w-4" />
                                        Email me
                                    </a>
                                    <a href={personalProfile.socials.linkedin} target="_blank" rel="noopener noreferrer" className={outlineButton}>
                                        <LinkedinIcon className="h-4 w-4" />
                                        LinkedIn
                                        <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground" />
                                    </a>
                                    <a href={personalProfile.socials.github} target="_blank" rel="noopener noreferrer" className={outlineButton}>
                                        <GithubIcon className="h-4 w-4" />
                                        GitHub
                                        <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground" />
                                    </a>
                                </div>
                            </div>

                            {/* At a glance */}
                            <aside className="w-full shrink-0 rounded-3xl bg-sunflower p-6 text-primary transition-transform duration-300 hover:-rotate-1 motion-reduce:hover:rotate-0 md:w-72">
                                <p className="font-mono text-[10px] uppercase tracking-wider text-primary/70">Open to</p>
                                <p className="mt-1 font-display text-xl font-extrabold leading-tight">
                                    AI, RAG, backend &amp; full-stack roles
                                </p>
                                <p className="mt-1 text-xs text-primary/70">Full-time roles or contracts</p>

                                {current && (
                                    <div className="mt-4 border-t border-primary/20 pt-4">
                                        <p className="font-mono text-[10px] uppercase tracking-wider text-primary/70">Currently</p>
                                        <p className="mt-1 text-sm font-medium">{current.role}</p>
                                        <p className="text-xs text-primary/70">{current.organization}</p>
                                    </div>
                                )}

                                {degree && (
                                    <div className="mt-4 border-t border-primary/20 pt-4">
                                        <p className="font-mono text-[10px] uppercase tracking-wider text-primary/70">Degree</p>
                                        <p className="mt-1 text-sm font-medium">{degree.degree}</p>
                                        <p className="text-xs text-primary/70">{degree.institution}</p>
                                    </div>
                                )}

                                <div className="mt-4 border-t border-primary/20 pt-4">
                                    <p className="font-mono text-[10px] uppercase tracking-wider text-primary/70">Based in</p>
                                    <p className="mt-1 text-sm font-medium">{personalProfile.location}</p>
                                    <p className="text-xs text-primary/70">Remote worldwide &bull; UTC+3</p>
                                </div>
                            </aside>
                        </div>

                        {/* Highlights */}
                        <div className="mt-16 grid grid-cols-2 gap-4 lg:grid-cols-4">
                            {HIGHLIGHTS.map((item, i) => {
                                const tone = toneAt(i, 1);
                                return (
                                    <div
                                        key={item.label}
                                        className={`flex flex-col justify-between gap-5 rounded-3xl p-5 transition-transform duration-300 ease-[cubic-bezier(.2,.9,.3,1.3)] hover:-translate-y-1.5 motion-reduce:hover:translate-y-0 ${i % 2 === 0 ? 'hover:-rotate-1' : 'hover:rotate-1'} ${tone.fill}`}
                                    >
                                        <span className="font-display text-4xl font-extrabold tracking-[-0.04em] tabular-nums">{item.value}</span>
                                        <span className={`text-sm leading-snug ${tone.fillMuted}`}>{item.label}</span>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </section>

                {/* ------------------------------------------------------------ Experience */}
                <section id="experience" className="scroll-mt-28 border-b border-border py-24 md:py-28">
                    <div className="mx-auto max-w-6xl px-6">
                        <Eyebrow tone="sunflower">Experience</Eyebrow>
                        <h2 className="mt-6 text-balance font-display text-3xl font-bold tracking-[-0.03em] md:text-5xl">
                            Where I&apos;ve <span className={`marker ${TONES.sunflower.marker}`}>worked.</span>
                        </h2>

                        <ol className="relative mt-14 space-y-10 border-l-2 border-dashed border-primary/15 pl-8 md:ml-4 md:pl-12">
                            {personalProfile.experience.map((item, index) => {
                                const tone = toneAt(index, 2);
                                return (
                                    <li key={item.role + item.period} className="group relative">
                                        <span
                                            aria-hidden="true"
                                            className={`absolute -left-[2.6rem] top-1.5 flex h-5 w-5 items-center justify-center rounded-full ring-4 ring-background transition-transform group-hover:scale-125 md:-left-[3.6rem] ${tone.dot}`}
                                        />
                                        <div className={`rounded-3xl border border-border bg-card p-7 transition-all duration-300 md:p-9 ${tone.hoverBorder} ${tone.hoverGlow}`}>
                                            <div className="flex flex-wrap items-center justify-between gap-3">
                                                <span className={`inline-flex rounded-full px-2.5 py-0.5 font-mono text-xs ${tone.soft}`}>{item.period}</span>
                                                {item.location && <span className="font-mono text-xs text-muted-foreground">{item.location}</span>}
                                            </div>
                                            <h3 className="mt-4 font-display text-2xl font-bold tracking-tight">{item.role}</h3>
                                            <p className="mt-0.5 font-mono text-sm text-foreground/80">{item.organization}</p>
                                            <p className="mt-5 text-sm leading-relaxed text-muted-foreground md:text-base">{item.description}</p>
                                            <ul className="mt-5 space-y-2.5">
                                                {item.highlights.map((highlight) => (
                                                    <li key={highlight} className="flex items-start gap-3 text-sm text-foreground/90">
                                                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                                                        {highlight}
                                                    </li>
                                                ))}
                                            </ul>
                                            <div className="mt-6 flex flex-wrap gap-2 border-t border-border pt-5">
                                                {item.stack.map((tech) => (
                                                    <span key={tech} className="rounded-full border border-border bg-background px-3 py-1 font-mono text-xs text-muted-foreground">
                                                        {tech}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </li>
                                );
                            })}
                        </ol>

                        {personalProfile.earlierExperience.length > 0 && (
                            <div className="mt-14">
                                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Earlier experience</p>
                                <ul className="mt-5 grid gap-4 md:grid-cols-2">
                                    {personalProfile.earlierExperience.map((role) => (
                                        <li key={role.organization + role.period} className="rounded-2xl border border-border bg-card p-5">
                                            <div className="flex flex-wrap items-center justify-between gap-2">
                                                <p className="font-display text-base font-bold">{role.role}</p>
                                                <span className="font-mono text-xs text-muted-foreground">{role.period}</span>
                                            </div>
                                            <p className="mt-0.5 font-mono text-xs text-foreground/70">{role.organization}</p>
                                            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{role.description}</p>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                </section>

                {/* ------------------------------------------------------------ Research */}
                {paper && (
                    <section id="research" className="scroll-mt-28 border-b border-border bg-lime/15 py-24 md:py-28">
                        <div className="mx-auto max-w-6xl px-6">
                            <Eyebrow tone="lime">Research</Eyebrow>
                            <h2 className="mt-6 text-balance font-display text-3xl font-bold tracking-[-0.03em] md:text-5xl">
                                Published at <span className={`marker ${TONES.lime.marker}`}>{paper.venue}.</span>
                            </h2>

                            <article className="mt-12 grid overflow-hidden rounded-[2rem] border border-border bg-card lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
                                {/* Paper identity */}
                                <div className="relative flex flex-col justify-between gap-8 overflow-hidden bg-primary p-8 text-primary-foreground md:p-10">
                                    <ScrollText
                                        aria-hidden="true"
                                        className="pointer-events-none absolute -bottom-10 -right-10 h-56 w-56 text-primary-foreground/10"
                                    />
                                    <div className="flex flex-wrap items-center gap-2">
                                        <span className="rounded-full bg-lime px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-primary">
                                            {paper.venue} {paper.year}
                                        </span>
                                        <span className="rounded-full border border-primary-foreground/25 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-primary-foreground/80">
                                            {paper.type}
                                        </span>
                                    </div>
                                    <div className="relative">
                                        <h3 className="text-balance font-display text-2xl font-extrabold leading-tight tracking-[-0.02em] md:text-3xl">
                                            {paper.title}
                                        </h3>
                                        <p className="mt-4 text-sm leading-relaxed text-primary-foreground/80">{paper.role}</p>
                                    </div>
                                    <div className="relative flex flex-col gap-4">
                                        <a
                                            href={paper.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="lift inline-flex w-fit items-center gap-2 rounded-full bg-lime px-5 py-2.5 text-sm font-semibold text-primary [--lift-glow:var(--lime)]"
                                        >
                                            Read on IEEE Xplore
                                            <ArrowUpRight className="h-4 w-4" />
                                        </a>
                                        <p className="font-mono text-[11px] text-primary-foreground/60">DOI {paper.doi}</p>
                                    </div>
                                </div>

                                {/* What it found */}
                                <div className="flex flex-col gap-8 p-8 md:p-10">
                                    <div className="grid gap-6 md:grid-cols-2">
                                        <div>
                                            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">The study</p>
                                            <p className="mt-2 text-sm leading-relaxed text-foreground/90">{paper.summary}</p>
                                            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{paper.study}</p>
                                        </div>
                                        <div>
                                            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">How the system works</p>
                                            <p className="mt-2 text-sm leading-relaxed text-foreground/90">{paper.howItWorks}</p>
                                        </div>
                                    </div>

                                    <div>
                                        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">What it found</p>
                                        <ul className="mt-4 grid grid-cols-2 gap-3 xl:grid-cols-4">
                                            {paper.findings.map((finding, i) => {
                                                const tone = toneAt(i, 3);
                                                return (
                                                    <li key={finding.label} className={`flex flex-col gap-2 rounded-2xl p-4 ${tone.fill}`}>
                                                        <span className="font-display text-3xl font-extrabold tracking-[-0.04em] tabular-nums">{finding.value}</span>
                                                        <span className={`text-xs leading-snug ${tone.fillMuted}`}>{finding.label}</span>
                                                    </li>
                                                );
                                            })}
                                        </ul>
                                    </div>

                                    <figure className="rounded-2xl border-l-4 border-lime-deep bg-lime/20 p-5">
                                        <Quote aria-hidden="true" className="h-5 w-5 text-lime-deep" />
                                        <blockquote className="mt-2 font-display text-lg font-bold leading-snug">
                                            &ldquo;{paper.quote.text}&rdquo;
                                        </blockquote>
                                        <figcaption className="mt-2 font-mono text-xs text-muted-foreground">{paper.quote.source}</figcaption>
                                    </figure>

                                    <p className="border-t border-border pt-5 text-xs leading-relaxed text-muted-foreground">
                                        <span className="font-mono uppercase tracking-wider">Authors: </span>
                                        {paper.authors.map((author, i) => (
                                            <span key={author}>
                                                {author === paper.authorAs ? (
                                                    <strong className="font-semibold text-foreground">{author}</strong>
                                                ) : (
                                                    author
                                                )}
                                                {i < paper.authors.length - 1 ? ', ' : ''}
                                            </span>
                                        ))}
                                    </p>
                                </div>
                            </article>
                        </div>
                    </section>
                )}

                {/* ------------------------------------------------------------ Products */}
                <section id="products" className="scroll-mt-28 border-b border-border bg-ultramarine/5 py-24 md:py-28">
                    <div className="mx-auto max-w-6xl px-6">
                        <Eyebrow tone="ultramarine">Products I built</Eyebrow>
                        <h2 className="mt-6 text-balance font-display text-3xl font-bold tracking-[-0.03em] md:text-5xl">
                            Products I build and <span className={`marker ${TONES.ultramarine.marker}`}>run.</span>
                        </h2>
                        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">
                            Products I designed and built, from first idea to software people use.
                        </p>

                        <div className="mt-12 grid gap-6 lg:grid-cols-2">
                            {products.map((product) => {
                                const tone = TONES[product.tone];
                                return (
                                    <article key={product.name} className="flex flex-col overflow-hidden rounded-[2rem] border border-border bg-card">
                                        <div className={`relative overflow-hidden p-7 md:p-8 ${tone.fill}`}>
                                            <span
                                                aria-hidden="true"
                                                className="pointer-events-none absolute -bottom-8 -right-3 select-none font-display text-[8rem] font-extrabold leading-none tracking-[-0.06em] opacity-15"
                                            >
                                                {product.name.slice(0, 2)}
                                            </span>
                                            <span className="inline-flex items-center gap-2 rounded-full bg-background/90 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-primary">
                                                <span className={`h-1.5 w-1.5 animate-pulse rounded-full ${tone.dot}`} />
                                                {product.status}
                                            </span>
                                            <h3 className="relative mt-6 font-display text-4xl font-extrabold tracking-[-0.04em]">{product.name}</h3>
                                            <p className="relative mt-2 font-display text-lg font-bold leading-snug">{product.tagline}</p>
                                        </div>

                                        <div className="flex flex-1 flex-col gap-6 p-7 md:p-8">
                                            <p className="text-sm leading-relaxed text-muted-foreground">{product.summary}</p>
                                            <ol className="grid gap-3 sm:grid-cols-2">
                                                {product.steps.map((step, i) => (
                                                    <li key={step.title} className="flex items-center gap-2.5 text-sm font-medium">
                                                        <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-semibold ${tone.fill}`}>
                                                            {i + 1}
                                                        </span>
                                                        {step.title}
                                                    </li>
                                                ))}
                                            </ol>
                                            <div className="mt-auto flex flex-wrap gap-1.5 border-t border-border pt-5">
                                                {product.builtWith.map((tech) => (
                                                    <span key={tech} className="rounded-full bg-secondary px-2.5 py-0.5 font-mono text-[11px]">
                                                        {tech}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </article>
                                );
                            })}
                        </div>
                    </div>
                </section>

                {/* ------------------------------------------------------------ Projects */}
                <section id="projects" className="scroll-mt-28 border-b border-border bg-coral/5 py-24 md:py-28">
                    <div className="mx-auto max-w-6xl px-6">
                        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                            <div>
                                <Eyebrow tone="coral">Case studies</Eyebrow>
                                <h2 className="mt-6 text-balance font-display text-3xl font-bold tracking-[-0.03em] md:text-5xl">
                                    Engineering <span className="marker">projects.</span>
                                </h2>
                            </div>
                            <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
                                {kinds.map((k) => {
                                    const count = k.count;
                                    const active = kind === k.key;
                                    return (
                                        <button
                                            key={k.key}
                                            type="button"
                                            aria-pressed={active}
                                            onClick={() => setKind(k.key)}
                                            className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                                                active
                                                    ? k.tone
                                                        ? TONES[k.tone].fill
                                                        : 'bg-primary text-primary-foreground'
                                                    : 'border border-border bg-card text-muted-foreground hover:border-primary/30 hover:text-foreground'
                                            }`}
                                        >
                                            {k.tone && !active && <span className={`h-1.5 w-1.5 rounded-full ${TONES[k.tone].dot}`} />}
                                            {k.label}
                                            <span className="font-mono opacity-70">{count}</span>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="mt-12 grid gap-6 md:grid-cols-2">
                            {projects.map((project) => {
                                const tone = TONES[toneOfKind[kindOf(project.slug)]];
                                const outcome = publicOutcome(project);
                                const role = project.role.split('—')[0].trim();
                                return (
                                    <article
                                        key={project.slug}
                                        className={`group flex flex-col rounded-[2rem] border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 motion-reduce:hover:translate-y-0 md:p-8 ${tone.hoverBorder} ${tone.hoverGlow}`}
                                    >
                                        <div className="flex flex-wrap items-center justify-between gap-3">
                                            <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                                                <span className={`h-2 w-2 rounded-full ${tone.dot}`} />
                                                {project.category}
                                            </span>
                                            {project.slug === 'sauti-ya-bajeti' && (
                                                <a
                                                    href={OGP_FEATURE_URL}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    title="See the Open Government Partnership feature"
                                                    className="inline-flex items-center gap-1 rounded-full bg-lime px-2.5 py-0.5 font-mono text-[10px] text-primary transition-transform hover:-translate-y-0.5"
                                                >
                                                    <Sparkles className="h-3 w-3" />
                                                    OGP Featured
                                                    <ArrowUpRight className="h-3 w-3" />
                                                </a>
                                            )}
                                        </div>

                                        <h3 className="mt-4 font-display text-2xl font-bold tracking-tight">{project.title}</h3>
                                        <p className="mt-1.5 font-mono text-xs text-foreground/70">Role: {role}</p>
                                        <p className="mt-4 line-clamp-4 text-sm leading-relaxed text-muted-foreground">{project.summary}</p>

                                        {outcome && (
                                            <div className={`mt-5 rounded-2xl p-4 ${tone.soft}`}>
                                                <p className="font-mono text-[10px] uppercase tracking-wider text-foreground/70">Outcome</p>
                                                <p className="mt-1 line-clamp-3 text-sm leading-relaxed text-foreground">{outcome}</p>
                                            </div>
                                        )}

                                        <div aria-hidden="true" className="min-h-6 flex-1" />
                                        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
                                            <div className="flex flex-wrap gap-1.5">
                                                {project.stack.slice(0, 4).map((tech) => (
                                                    <span key={tech} className="rounded-full border border-border bg-background px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground">
                                                        {tech}
                                                    </span>
                                                ))}
                                            </div>
                                            <Link
                                                to={`/work/${project.slug}`}
                                                className="inline-flex items-center gap-1.5 text-xs font-semibold text-foreground"
                                            >
                                                Read case study
                                                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                                            </Link>
                                        </div>
                                    </article>
                                );
                            })}
                        </div>
                    </div>
                </section>

                {/* ------------------------------------------------------------ Stack */}
                <section id="stack" className="scroll-mt-28 border-b border-border py-24 md:py-28">
                    <div className="mx-auto max-w-6xl px-6">
                        <Eyebrow tone="ultramarine">Technical Stack</Eyebrow>
                        <h2 className="mt-6 text-balance font-display text-3xl font-bold tracking-[-0.03em] md:text-5xl">
                            Tools I use in production.
                        </h2>

                        <div className="mt-10 flex flex-wrap gap-2.5">
                            {personalProfile.coreStack.map((tech, i) => (
                                <span
                                    key={tech}
                                    className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2 font-mono text-xs font-medium shadow-xs transition-transform hover:-translate-y-0.5"
                                >
                                    <span className={`h-1.5 w-1.5 rounded-full ${toneAt(i, 1).dot}`} />
                                    {tech}
                                </span>
                            ))}
                        </div>

                        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                            {personalProfile.skills.map((cat, i) => {
                                const tone = toneAt(i, 1);
                                return (
                                    <div
                                        key={cat.category}
                                        className={`group rounded-3xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 motion-reduce:hover:translate-y-0 ${tone.hoverBorder} ${tone.hoverGlow}`}
                                    >
                                        <div className="mb-4 flex items-center gap-2.5">
                                            <span className={`flex h-7 w-7 items-center justify-center rounded-lg transition-transform group-hover:-rotate-6 ${tone.fill}`}>
                                                <Code2 className="h-3.5 w-3.5" />
                                            </span>
                                            <h3 className="font-mono text-xs uppercase tracking-wider text-muted-foreground">{cat.category}</h3>
                                        </div>
                                        <ul className="space-y-2 font-mono text-xs text-foreground/90">
                                            {cat.skills.map((skill) => (
                                                <li key={skill} className="flex items-center gap-2">
                                                    <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${tone.dot}`} />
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

                {/* ------------------------------------------------------------ Education */}
                <section id="education" className="scroll-mt-28 border-b border-border py-20 md:py-24">
                    <div className="mx-auto max-w-6xl px-6">
                        <Eyebrow tone="lime">Education</Eyebrow>
                        <div className="mt-8 space-y-6">
                            {personalProfile.education.map((edu) => (
                                <div
                                    key={edu.degree + edu.institution}
                                    className="flex flex-col gap-5 rounded-3xl border border-border bg-card p-7 transition-colors hover:border-lime-deep md:flex-row md:items-center md:p-8"
                                >
                                    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-lime text-primary">
                                        <GraduationCap className="h-6 w-6" />
                                    </span>
                                    <div className="flex-1">
                                        <h3 className="font-display text-2xl font-bold tracking-tight">{edu.degree}</h3>
                                        <p className="mt-1 font-mono text-sm text-muted-foreground">
                                            {edu.institution} &bull; {edu.location}
                                        </p>
                                        {edu.notes && <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">{edu.notes}</p>}
                                    </div>
                                    <span className="self-start rounded-full bg-lime/40 px-3 py-1 font-mono text-xs md:self-center">{edu.period}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ------------------------------------------------------------ Contact */}
                <section id="contact" className="scroll-mt-28 bg-lime py-24 text-primary md:py-32">
                    <div className="mx-auto max-w-4xl px-6 text-center">
                        <div className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full bg-background px-3.5 py-1.5 font-mono text-xs text-foreground shadow-sm">
                            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                            Open for engineering roles &amp; contracts
                        </div>

                        <h2 className="text-balance font-display text-4xl font-extrabold tracking-[-0.035em] md:text-6xl">
                            Let&apos;s build <span className="marker">together.</span>
                        </h2>

                        <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-primary/75 md:text-lg">
                            Hiring for an AI, RAG, backend or full-stack role? Let&apos;s talk directly.
                        </p>

                        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                            <a
                                href={`mailto:${personalProfile.socials.email}`}
                                className="lift inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground [--lift-glow:var(--primary)]"
                            >
                                <Mail className="h-4 w-4" />
                                {personalProfile.socials.email}
                            </a>
                            <a
                                href={personalProfile.cvPath}
                                download="Michael_Mills_Ngaira_CV.pdf"
                                className="lift inline-flex items-center gap-2 rounded-full bg-background px-6 py-3.5 text-sm font-medium text-foreground hover:bg-sunflower [--lift-glow:var(--primary)]"
                            >
                                <Download className="h-4 w-4" />
                                Download CV (PDF)
                            </a>
                        </div>
                    </div>
                </section>
            </PortfolioLayout>
        </>
    );
}
