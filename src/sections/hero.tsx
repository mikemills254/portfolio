import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ShieldCheck, Cpu, Smartphone } from 'lucide-react'
import { ParticleSpiral } from '../components/ui/particle-spiral'
import { usePrefersReducedMotion } from '../hooks/use-prefers-reduced-motion'
import { BuildShowcase } from '../components/hero/build-showcase'
import { SHOWCASE } from '../components/hero/showcase-data'

const SIGNAL = [
    {
        title: 'Grounded by default',
        tag: 'DETERMINISTIC RETRIEVAL',
        description: "Every answer traces back to a retrieved source, not a model's guess.",
        card: 'bg-coral text-primary',
        muted: 'text-primary/75',
        line: 'border-primary/20',
    },
    {
        title: 'Proven in production',
        tag: 'OGP-FEATURED',
        description: "~50% faster builds via a reusable RAG pipeline, and featured by the Open Government Partnership for Machakos County's AI-powered budget platform.",
        card: 'bg-ultramarine text-white',
        muted: 'text-white/80',
        line: 'border-white/25',
    },
    {
        title: 'Built for adoption',
        tag: 'OFFLINE PWA',
        description: 'Shipped as an installable, offline-capable PWA — not just demoed and forgotten.',
        card: 'bg-sunflower text-primary',
        muted: 'text-primary/75',
        line: 'border-primary/20',
    },
]

// Cycles the marquee pills through the palette
const PILL_DOTS = ['bg-coral', 'bg-ultramarine', 'bg-sunflower', 'bg-lime-deep']

const TECH = [
    'TypeScript',
    'Node.js',
    'LangChain',
    'Agentic Workflows',
    'Vector Search',
    'Pinecone',
    'Weaviate',
    'OpenAI / GPT-4',
    'PostgreSQL',
    'AWS',
    'Docker',
    'React',
    'React Native',
    'Next.js',
    'NestJS',
]

export default function Hero() {
    // Which example the showcase (and the rotating headline word) is on.
    const [active, setActive] = useState(0)
    // No auto-rotation for visitors who prefer reduced motion.
    const reducedMotion = usePrefersReducedMotion()
    const [stopped, setStopped] = useState(false)
    const autoplay = !reducedMotion && !stopped
    const [hovered, setHovered] = useState(false)
    const [inView, setInView] = useState(true)
    const showcaseRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const el = showcaseRef.current
        if (!el) return
        const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting))
        observer.observe(el)
        return () => observer.disconnect()
    }, [])

    const select = (i: number) => {
        setStopped(true)
        setActive(i)
    }

    return (
        <section
            id="top"
            className="relative overflow-hidden border-b border-border"
        >
            {/* faint vertical grid lines */}
            <div
                aria-hidden="true"
                className="grid-lines pointer-events-none absolute inset-0 opacity-60"
            />

            {/* particle spiral, top-right */}
            <ParticleSpiral className="pointer-events-none absolute -right-48 -top-32 h-262.5 w-262.5 md:-right-16 lg:h-300 lg:w-300" />

            <div className="relative mx-auto max-w-6xl px-6 pt-32 md:pt-40">
                {/* Top Section: Split Hero (Headline on Left, Runtime Representation on Right) */}
                <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
                    {/* Left Column: Eyebrow, H1, Description, Actions */}
                    <div className="flex flex-col lg:col-span-6 xl:col-span-7">
                        <div className="flex items-center gap-3">
                            <span className="flex gap-1" aria-hidden="true">
                                <span className="h-1.5 w-1.5 rounded-full bg-coral" />
                                <span className="h-1.5 w-1.5 rounded-full bg-ultramarine" />
                                <span className="h-1.5 w-1.5 rounded-full bg-sunflower" />
                                <span className="h-1.5 w-1.5 rounded-full bg-lime-deep" />
                            </span>
                            <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                                Software &amp; AI Studio — Nairobi, Kenya
                            </span>
                        </div>

                        <h1 className="mt-6 font-display text-[2.75rem] font-extrabold leading-[0.95] tracking-[-0.035em] sm:text-6xl md:text-7xl lg:text-6xl xl:text-[5.25rem]">
                            {/* Full sentence for search engines and screen readers */}
                            <span className="sr-only">AI systems, mobile apps and web platforms that ship.</span>
                            <span aria-hidden="true" className="block">
                                <span className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
                                    <AnimatePresence mode="wait" initial={false}>
                                        <motion.span
                                            key={SHOWCASE[active].word}
                                            initial={{ y: '100%', opacity: 0 }}
                                            animate={{ y: 0, opacity: 1 }}
                                            exit={{ y: '-100%', opacity: 0 }}
                                            transition={{ duration: 0.4, ease: [0.2, 0.9, 0.3, 1] }}
                                            className="block whitespace-nowrap"
                                        >
                                            {SHOWCASE[active].word}
                                        </motion.span>
                                    </AnimatePresence>
                                </span>
                                <span className="block">
                                    that <span className="marker">ship.</span>
                                </span>
                            </span>
                        </h1>

                        <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground">
                            We design and build mobile apps, web platforms and business software for teams in
                            Nairobi and around the world. Our specialty is production AI: RAG pipelines and
                            agentic workflows that work in the real world, not just in a demo.
                        </p>

                        <div className="mt-8 flex flex-wrap items-center gap-3">
                            <a
                                href="#contact"
                                className="group/cta inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground transition-all hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-12px_var(--coral)]"
                            >
                                Request a Proposal
                                <ArrowRight className="h-4 w-4 transition-transform group-hover/cta:translate-x-0.5" />
                            </a>
                            <a
                                href="#work"
                                className="inline-flex items-center gap-2 rounded-full border border-primary/80 bg-background px-6 py-3.5 text-sm font-medium text-foreground transition-all hover:-translate-y-0.5 hover:bg-sunflower"
                            >
                                Explore Case Studies
                            </a>
                        </div>

                        {/* Quick Trust Badges */}
                        <div className="mt-10 flex flex-wrap items-center gap-4 text-xs font-mono text-muted-foreground">
                            <span className="inline-flex items-center gap-1.5">
                                <Smartphone className="h-3.5 w-3.5 text-foreground" />
                                iOS, Android &amp; Web
                            </span>
                            <span className="text-border">•</span>
                            <span className="inline-flex items-center gap-1.5">
                                <ShieldCheck className="h-3.5 w-3.5 text-ultramarine" />
                                OGP Civic AI Platform
                            </span>
                            <span className="text-border">•</span>
                            <span className="inline-flex items-center gap-1.5">
                                <Cpu className="h-3.5 w-3.5 text-coral" />
                                ~50% Faster Pipeline Builds
                            </span>
                        </div>
                    </div>

                    {/* Right Column: live showcase of what we build */}
                    <div
                        ref={showcaseRef}
                        className="flex flex-col lg:col-span-6 xl:col-span-5"
                        onMouseEnter={() => setHovered(true)}
                        onMouseLeave={() => setHovered(false)}
                    >
                        <BuildShowcase
                            active={active}
                            autoplay={autoplay}
                            running={autoplay && inView && !hovered}
                            onSelect={select}
                            onAdvance={() => setActive((a) => (a + 1) % SHOWCASE.length)}
                        />
                    </div>
                </div>

                {/* Bottom Section: 3 Architecture Guarantees in 3-Column Row */}
                <div className="mt-20 border-t border-border pt-12 md:mt-24">
                    <div className="flex items-center gap-2 mb-8">
                        <span className="h-1.5 w-1.5 rounded-full bg-coral" />
                        <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                            Production Architecture Guarantees
                        </span>
                    </div>

                    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                        {SIGNAL.map((item, i) => (
                            <div
                                key={item.title}
                                className={`flex flex-col justify-between gap-8 rounded-3xl p-6 transition-all duration-300 ease-[cubic-bezier(.2,.9,.3,1.3)] hover:-translate-y-1.5 hover:shadow-[0_18px_32px_-18px_rgba(31,42,37,0.55)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${i % 2 === 0 ? 'hover:-rotate-1' : 'hover:rotate-1'} ${item.card}`}
                            >
                                <div className={`flex items-center justify-between border-b pb-3 ${item.line}`}>
                                    <span className="font-mono text-sm font-semibold">
                                        {String(i + 1).padStart(2, '0')}
                                    </span>
                                    {item.tag && (
                                        <span className={`rounded-full border px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-wider ${item.line} ${item.muted}`}>
                                            {item.tag}
                                        </span>
                                    )}
                                </div>
                                <div className="space-y-2">
                                    <h3 className="font-display text-2xl font-bold tracking-tight">
                                        {item.title}
                                    </h3>
                                    <p className={`text-pretty text-sm leading-relaxed ${item.muted}`}>
                                        {item.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Tech Marquee */}
                <div className="marquee-mask mt-14 overflow-hidden border-t border-border py-6">
                    <div className="animate-marquee flex w-max items-center gap-3">
                        {[...TECH, ...TECH].map((tech, i) => (
                            <span
                                key={i}
                                className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-border bg-card px-4 py-1.5 font-mono text-xs text-muted-foreground"
                            >
                                <span className={`h-1.5 w-1.5 rounded-full ${PILL_DOTS[i % PILL_DOTS.length]}`} />
                                {tech}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
