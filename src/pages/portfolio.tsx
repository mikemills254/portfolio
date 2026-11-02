import { useState } from 'react';
import { Seo } from '../components/seo';
import { PortfolioLayout } from '../components/layout/portfolio-layout';
import { personalProfile } from '../data/personal-profile';
import { caseStudies } from '../data/case-studies';
import {
    ArrowRight,
    ArrowUpRight,
    CheckCircle2,
    Code2,
    Download,
    FileText,
    GraduationCap,
    Mail,
    Search,
    X,
} from 'lucide-react';
import { Link } from 'react-router-dom';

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

// All unique stack technologies from projects
const ALL_TAGS = ['All', ...Array.from(new Set(caseStudies.flatMap((p) => p.stack)))];

export default function Portfolio() {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedTag, setSelectedTag] = useState('All');

    const filteredProjects = caseStudies.filter((project) => {
        const matchesSearch =
            project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            project.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
            project.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
            project.problem.toLowerCase().includes(searchQuery.toLowerCase());

        const matchesTag = selectedTag === 'All' || project.stack.includes(selectedTag);

        return matchesSearch && matchesTag;
    });

    return (
        <>
            <Seo
                title="Michael Mills Ngaira | AI & RAG Engineer — Portfolio"
                description="Personal engineering portfolio of Michael Mills Ngaira. Specializing in RAG pipelines, agentic workflows, and distributed systems. Based in Nairobi, Kenya."
                canonical="https://mills.co.ke/portfolio"
                noindex={true}
                nofollow={true}
            >
                {/* Person JSON-LD strictly isolated on /portfolio */}
                <script type="application/ld+json">
                    {JSON.stringify({
                        '@context': 'https://schema.org',
                        '@type': 'Person',
                        name: personalProfile.name,
                        jobTitle: personalProfile.title,
                        url: 'https://mills.co.ke/portfolio',
                        homeLocation: {
                            '@type': 'Place',
                            name: personalProfile.location,
                        },
                        alumniOf: {
                            '@type': 'CollegeOrUniversity',
                            name: 'Maasai Mara University',
                        },
                        knowsAbout: personalProfile.coreStack,
                        sameAs: [personalProfile.socials.linkedin, personalProfile.socials.github],
                    })}
                </script>
            </Seo>

            <PortfolioLayout>
                {/* Section 1: Personal Overview / Hero */}
                <section id="overview" className="border-b border-border pt-32 pb-20 md:pt-40 md:pb-28">
                    <div className="mx-auto max-w-6xl px-6">
                        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
                            <div className="max-w-3xl">
                                <div className="flex items-center gap-3">
                                    <span className="h-px w-8 bg-foreground" />
                                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                                        Personal Engineering Profile
                                    </span>
                                </div>

                                <h1 className="mt-6 text-balance text-5xl font-medium leading-[0.98] tracking-tight sm:text-6xl md:text-7xl">
                                    {personalProfile.name}
                                </h1>

                                <p className="mt-4 font-mono text-base md:text-lg text-primary">
                                    {personalProfile.title} &bull; {personalProfile.location}
                                </p>

                                <p className="mt-6 text-pretty text-base md:text-lg leading-relaxed text-muted-foreground max-w-2xl">
                                    {personalProfile.summary}
                                </p>

                                <div className="mt-8 flex flex-wrap items-center gap-4">
                                    <a
                                        href={personalProfile.cvPath}
                                        download="Michael_Mills_Ngaira_CV.pdf"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
                                    >
                                        <FileText className="h-4 w-4" />
                                        <span>Download CV</span>
                                        <Download className="h-3.5 w-3.5 opacity-70" />
                                    </a>

                                    <a
                                        href={personalProfile.socials.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-3.5 text-sm font-medium text-foreground transition-colors hover:bg-accent"
                                    >
                                        <GithubIcon className="h-4 w-4" />
                                        <span>GitHub</span>
                                        <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground" />
                                    </a>

                                    <a
                                        href={personalProfile.socials.linkedin}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-3.5 text-sm font-medium text-foreground transition-colors hover:bg-accent"
                                    >
                                        <LinkedinIcon className="h-4 w-4" />
                                        <span>LinkedIn</span>
                                        <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground" />
                                    </a>

                                    <a
                                        href={`mailto:${personalProfile.socials.email}`}
                                        className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-3.5 text-sm font-medium text-foreground transition-colors hover:bg-accent"
                                    >
                                        <Mail className="h-4 w-4" />
                                        <span>Contact Me</span>
                                    </a>
                                </div>
                            </div>

                            {/* Key Stats Card */}
                            <div className="w-full md:w-72 rounded-2xl border border-border bg-card p-6 flex flex-col gap-5 shrink-0 mt-8 md:mt-0">
                                <div>
                                    <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                                        Experience
                                    </span>
                                    <p className="text-2xl font-semibold text-foreground mt-1">
                                        {personalProfile.experienceYears}
                                    </p>
                                    <p className="text-xs text-muted-foreground mt-0.5">Production software &amp; AI systems</p>
                                </div>

                                <div className="border-t border-border pt-4">
                                    <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                                        Degree
                                    </span>
                                    <p className="text-sm font-medium text-foreground mt-1">
                                        BSc. Computer Science
                                    </p>
                                    <p className="text-xs text-muted-foreground">Maasai Mara University (2023)</p>
                                </div>

                                <div className="border-t border-border pt-4">
                                    <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                                        Location &amp; Work
                                    </span>
                                    <p className="text-sm font-medium text-foreground mt-1">
                                        Nairobi, Kenya
                                    </p>
                                    <p className="text-xs text-muted-foreground">Remote worldwide &bull; UTC+3</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Section 2: Core Stack & Technical Skills */}
                <section id="stack" className="border-b border-border py-24 md:py-32 bg-card/20">
                    <div className="mx-auto max-w-6xl px-6">
                        <div className="flex items-center gap-3">
                            <span className="h-px w-8 bg-foreground" />
                            <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                                Technical Stack
                            </span>
                        </div>
                        <h2 className="mt-6 text-3xl font-medium tracking-tight md:text-5xl">
                            Core technologies &amp; architecture.
                        </h2>
                        <p className="mt-4 max-w-2xl text-muted-foreground text-sm md:text-base leading-relaxed">
                            Technologies used in production across vector search, asynchronous queueing,
                            database modeling, and frontend applications.
                        </p>

                        {/* Core Stack Badges */}
                        <div className="mt-10 flex flex-wrap gap-2.5">
                            {personalProfile.coreStack.map((tech) => (
                                <span
                                    key={tech}
                                    className="rounded-full border border-border bg-background px-4 py-2 font-mono text-xs font-medium text-foreground shadow-xs"
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>

                        {/* Skills Breakdown Grid */}
                        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                            {personalProfile.skills.map((cat) => (
                                <div
                                    key={cat.category}
                                    className="rounded-2xl border border-border bg-card p-6 flex flex-col justify-between"
                                >
                                    <div>
                                        <div className="flex items-center gap-2 mb-4">
                                            <Code2 className="h-4 w-4 text-primary" />
                                            <h3 className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                                                {cat.category}
                                            </h3>
                                        </div>
                                        <ul className="space-y-2 text-xs text-foreground/90 font-mono">
                                            {cat.skills.map((skill) => (
                                                <li key={skill} className="flex items-center gap-2">
                                                    <span className="h-1 w-1 rounded-full bg-foreground" />
                                                    <span>{skill}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Section 3: Work History & Experience */}
                <section id="experience" className="border-b border-border py-24 md:py-32">
                    <div className="mx-auto max-w-6xl px-6">
                        <div className="flex items-center gap-3">
                            <span className="h-px w-8 bg-foreground" />
                            <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                                Experience
                            </span>
                        </div>
                        <h2 className="mt-6 text-3xl font-medium tracking-tight md:text-5xl">
                            Work history.
                        </h2>

                        <div className="mt-14 space-y-10">
                            {personalProfile.experience.map((item, index) => (
                                <div
                                    key={index}
                                    className="rounded-3xl border border-border bg-card/40 p-8 md:p-10 transition-all hover:bg-card"
                                >
                                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-border pb-5">
                                        <div>
                                            <span className="font-mono text-xs text-muted-foreground">{item.period}</span>
                                            <h3 className="text-2xl font-medium tracking-tight text-foreground mt-1">
                                                {item.role}
                                            </h3>
                                            <p className="font-mono text-sm text-primary mt-0.5">
                                                {item.organization} &bull; {item.location}
                                            </p>
                                        </div>
                                    </div>

                                    <p className="mt-6 text-sm md:text-base leading-relaxed text-muted-foreground">
                                        {item.description}
                                    </p>

                                    <div className="mt-6 space-y-2.5">
                                        {item.highlights.map((highlight, hIndex) => (
                                            <div key={hIndex} className="flex items-start gap-3 text-sm text-foreground/90">
                                                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                                                <span>{highlight}</span>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="mt-8 pt-6 border-t border-border flex flex-wrap gap-2">
                                        {item.stack.map((tech) => (
                                            <span
                                                key={tech}
                                                className="rounded-full border border-border bg-background px-3 py-1 font-mono text-xs text-muted-foreground"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Section 4: Engineering Projects Showcase */}
                <section id="projects" className="border-b border-border py-24 md:py-32 bg-card/10">
                    <div className="mx-auto max-w-6xl px-6">
                        <div className="flex items-center gap-3">
                            <span className="h-px w-8 bg-foreground" />
                            <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                                Technical Case Studies
                            </span>
                        </div>
                        <h2 className="mt-6 text-3xl font-medium tracking-tight md:text-5xl">
                            Engineering projects.
                        </h2>
                        <p className="mt-4 max-w-2xl text-muted-foreground text-sm md:text-base leading-relaxed">
                            Framed around architectural decisions, data modeling, role, and verified outcomes.
                        </p>

                        {/* Search and Filters Section */}
                        <div className="mt-12 flex flex-col gap-6 border-b border-border pb-8 lg:flex-row lg:items-center lg:justify-between">
                            {/* Tags list */}
                            <div className="flex flex-wrap gap-2 order-2 lg:order-1">
                                {ALL_TAGS.map((tag) => (
                                    <button
                                        key={tag}
                                        onClick={() => setSelectedTag(tag)}
                                        className={`rounded-full px-3.5 py-1.5 font-mono text-xs transition-all cursor-pointer ${
                                            selectedTag === tag
                                                ? 'bg-primary text-primary-foreground'
                                                : 'border border-border bg-card text-muted-foreground hover:border-foreground/50 hover:text-foreground'
                                        }`}
                                    >
                                        {tag}
                                    </button>
                                ))}
                            </div>

                            {/* Search bar */}
                            <div className="relative w-full max-w-md order-1 lg:order-2">
                                <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                <input
                                    type="text"
                                    placeholder="Search by keyword, domain, or tech..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full rounded-full border border-border bg-card py-2 pl-11 pr-10 text-sm placeholder-muted-foreground outline-none transition-all focus:border-foreground/50"
                                />
                                {searchQuery && (
                                    <button
                                        onClick={() => setSearchQuery('')}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer"
                                    >
                                        <X className="h-4 w-4" />
                                    </button>
                                )}
                            </div>
                        </div>

                        {/* Projects Grid */}
                        <div className="mt-12 grid gap-10">
                            {filteredProjects.length > 0 ? (
                                filteredProjects.map((project, i) => (
                                    <article
                                        key={project.slug}
                                        className="rounded-3xl border border-border bg-card p-8 md:p-10 transition-all hover:border-foreground/30 shadow-xs"
                                    >
                                        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
                                            <div className="flex items-center gap-3">
                                                <span className="font-mono text-sm text-muted-foreground">
                                                    {String(i + 1).padStart(2, '0')}
                                                </span>
                                                <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                                                    {project.category}
                                                </span>
                                            </div>
                                            {project.slug === 'sauti-ya-bajeti' && (
                                                <span className="rounded-full border border-border bg-background px-2.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                                                    OGP Recognized
                                                </span>
                                            )}
                                        </div>

                                        <h3 className="mt-6 text-2xl font-medium tracking-tight text-foreground md:text-3xl">
                                            {project.title}
                                        </h3>

                                        <p className="mt-2 text-xs font-mono text-primary">
                                            Role: {project.role}
                                        </p>

                                        <p className="mt-4 text-sm md:text-base leading-relaxed text-muted-foreground">
                                            {project.summary}
                                        </p>

                                        {/* Problem / Architecture / Outcome Breakdown */}
                                        <div className="mt-6 grid gap-4 md:grid-cols-2">
                                            <div className="rounded-xl border border-border/80 bg-background/60 p-4">
                                                <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                                                    Problem &amp; Challenge
                                                </p>
                                                <p className="mt-1.5 text-xs text-foreground/90 leading-relaxed">
                                                    {project.problem}
                                                </p>
                                            </div>

                                            <div className="rounded-xl border border-border/80 bg-background/60 p-4">
                                                <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                                                    What Was Built
                                                </p>
                                                <p className="mt-1.5 text-xs text-foreground/90 leading-relaxed">
                                                    {project.whatWeBuilt}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="mt-6 pt-5 border-t border-border flex flex-wrap items-center justify-between gap-4">
                                            <div className="flex flex-wrap gap-2">
                                                {project.stack.map((item) => (
                                                    <span
                                                        key={item}
                                                        className="rounded-full border border-border bg-background px-3 py-1 font-mono text-xs text-muted-foreground"
                                                    >
                                                        {item}
                                                    </span>
                                                ))}
                                            </div>

                                            <Link
                                                to={`/work/${project.slug}`}
                                                className="inline-flex items-center gap-1.5 text-xs font-semibold text-foreground hover:opacity-80"
                                            >
                                                <span>Read Architectural Case Study</span>
                                                <ArrowRight className="h-3.5 w-3.5" />
                                            </Link>
                                        </div>
                                    </article>
                                ))
                            ) : (
                                <div className="text-center py-20">
                                    <p className="text-lg text-muted-foreground">No engineering projects match your criteria.</p>
                                    <button
                                        onClick={() => {
                                            setSearchQuery('');
                                            setSelectedTag('All');
                                        }}
                                        className="mt-4 text-sm font-medium text-foreground underline hover:opacity-80 cursor-pointer"
                                    >
                                        Clear all filters
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </section>

                {/* Section 5: Education */}
                <section id="education" className="border-b border-border py-24 md:py-32">
                    <div className="mx-auto max-w-6xl px-6">
                        <div className="flex items-center gap-3">
                            <span className="h-px w-8 bg-foreground" />
                            <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                                Education
                            </span>
                        </div>
                        <h2 className="mt-6 text-3xl font-medium tracking-tight md:text-5xl">
                            Academic background.
                        </h2>

                        <div className="mt-12 space-y-6">
                            {personalProfile.education.map((edu, index) => (
                                <div
                                    key={index}
                                    className="rounded-2xl border border-border bg-card p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6"
                                >
                                    <div>
                                        <div className="flex items-center gap-2 text-primary mb-2">
                                            <GraduationCap className="h-5 w-5" />
                                            <span className="font-mono text-xs uppercase tracking-wider">{edu.period}</span>
                                        </div>
                                        <h3 className="text-2xl font-medium tracking-tight text-foreground">
                                            {edu.degree}
                                        </h3>
                                        <p className="text-sm font-mono text-muted-foreground mt-1">
                                            {edu.institution} &bull; {edu.location}
                                        </p>
                                        {edu.notes && (
                                            <p className="mt-3 text-sm text-muted-foreground leading-relaxed max-w-2xl">
                                                {edu.notes}
                                            </p>
                                        )}
                                    </div>

                                    <div className="rounded-xl border border-border bg-background p-4 text-xs font-mono text-muted-foreground shrink-0">
                                        <p className="font-medium text-foreground">Graduated: 2023</p>
                                        <p className="mt-1">Computer Science &bull; 4-Year B.S.</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Section 6: Contact & Recruiter Outreach */}
                <section id="contact" className="py-24 md:py-32 bg-card/30">
                    <div className="mx-auto max-w-4xl px-6 text-center">
                        <div className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-background px-3.5 py-1.5 font-mono text-xs text-muted-foreground">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            <span>Open for Engineering Roles &amp; Contracts</span>
                        </div>

                        <h2 className="text-3xl md:text-5xl font-medium tracking-tight">
                            Let&apos;s build together.
                        </h2>

                        <p className="mt-6 text-muted-foreground text-base md:text-lg leading-relaxed max-w-xl mx-auto">
                            Recruiting for an AI, RAG, or distributed backend engineering role?
                            Let&apos;s connect directly.
                        </p>

                        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                            <a
                                href={`mailto:${personalProfile.socials.email}`}
                                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
                            >
                                <Mail className="h-4 w-4" />
                                <span>{personalProfile.socials.email}</span>
                            </a>

                            <a
                                href={personalProfile.cvPath}
                                download="Michael_Mills_Ngaira_CV.pdf"
                                className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-6 py-3.5 text-sm font-medium text-foreground transition-colors hover:bg-accent"
                            >
                                <Download className="h-4 w-4" />
                                <span>Download CV (PDF)</span>
                            </a>
                        </div>
                    </div>
                </section>
            </PortfolioLayout>
        </>
    );
}
