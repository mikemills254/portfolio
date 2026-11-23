import { Seo } from '../components/seo';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { getCaseStudy, publicOutcome } from '../data/case-studies';
import { ArchitectureDiagram } from '../components/case-study/architecture-diagram';
import { CardVisual } from '../components/case-study/card-visual';
import { TechStackIcons } from '../components/case-study/tech-stack-icons';
import { AgencyNavbar } from '../components/layout/agency-navbar';
import { AgencyFooter } from '../components/layout/agency-footer';
import { Eyebrow } from '../components/ui/eyebrow';
import { toneAt } from '../lib/palette';
import NotFound from './not-found';

export default function CaseStudy() {
    const { slug } = useParams<{ slug: string }>();
    const navigate = useNavigate();
    const caseStudy = slug ? getCaseStudy(slug) : undefined;
    const relatedCaseStudy = caseStudy?.relatedSlug ? getCaseStudy(caseStudy.relatedSlug) : undefined;

    if (!caseStudy) {
        return <NotFound />;
    }

    return (
        <>
            <Seo
                title={`${caseStudy.title} | Case Study — Mills AI Studio`}
                description={caseStudy.summary}
                canonical={`https://mills.co.ke/work/${caseStudy.slug}`}
                type="article"
            >
                <script type="application/ld+json">
                    {JSON.stringify({
                        '@context': 'https://schema.org',
                        '@type': 'BreadcrumbList',
                        itemListElement: [
                            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://mills.co.ke/' },
                            { '@type': 'ListItem', position: 2, name: 'Case Studies', item: 'https://mills.co.ke/#work' },
                            { '@type': 'ListItem', position: 3, name: caseStudy.title, item: `https://mills.co.ke/work/${caseStudy.slug}` },
                        ],
                    })}
                </script>
                <script type="application/ld+json">
                    {JSON.stringify({
                        '@context': 'https://schema.org',
                        '@type': 'CreativeWork',
                        name: caseStudy.title,
                        description: caseStudy.summary,
                        url: `https://mills.co.ke/work/${caseStudy.slug}`,
                        keywords: caseStudy.stack.join(', '),
                        creator: { '@type': 'Organization', name: 'Mills' },
                    })}
                </script>
            </Seo>
            <main className="min-h-dvh w-full flex flex-col relative bg-background" data-testid="page-case-study">
                <AgencyNavbar />

                <div className="grow">
                    <section className="pt-36 pb-16 px-6 md:px-12 max-w-4xl mx-auto">
                        <Link
                            to="/#work"
                            className="group inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-muted-foreground hover:border-coral hover:text-foreground transition-colors mb-10 cursor-pointer"
                            data-testid="link-back-to-work"
                        >
                            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
                            Back to Case Studies
                        </Link>

                        <div className="flex flex-wrap items-center gap-3 mb-4">
                            <p className="inline-flex items-center gap-2 rounded-full bg-coral/15 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.15em] text-primary" data-testid="text-case-study-category">
                                <span className="h-1.5 w-1.5 rounded-full bg-coral" />
                                {caseStudy.category}
                            </p>
                            {/* Internal reminder, only visible in local development */}
                            {import.meta.env.DEV && caseStudy.hasTodoMetrics && (
                                <span className="inline-flex items-center gap-1 rounded bg-amber-500/10 px-2 py-0.5 font-mono text-[10px] text-amber-700 dark:text-amber-400 border border-amber-500/20">
                                    <AlertCircle className="h-3 w-3" />
                                    TODO: Awaiting Client Metrics
                                </span>
                            )}
                        </div>

                        <h1 className="text-balance font-display text-4xl md:text-6xl font-extrabold leading-[1.02] tracking-[-0.035em] mb-6" data-testid="text-case-study-title">
                            {caseStudy.title}
                        </h1>
                        <p className="text-muted-foreground leading-relaxed">{caseStudy.role}</p>
                    </section>

                    <section className="px-6 md:px-12 max-w-5xl mx-auto pb-16">
                        <CardVisual slug={caseStudy.slug} className="h-56 md:h-64" />
                    </section>

                    <section className="px-6 md:px-12 max-w-4xl mx-auto pb-16">
                        <TechStackIcons stack={caseStudy.stack} size="md" />
                    </section>

                    {/* Problem Pillar */}
                    <section className="px-6 md:px-12 max-w-4xl mx-auto pb-16">
                        <Eyebrow as="h2" tone="coral" className="mb-4">The Problem</Eyebrow>
                        <div className="rounded-3xl border border-coral/30 bg-coral/10 p-6 md:p-8">
                            <p className="text-base md:text-lg leading-relaxed text-foreground/90">{caseStudy.problem}</p>
                        </div>
                    </section>

                    {/* What We Built Pillar */}
                    <section className="px-6 md:px-12 max-w-4xl mx-auto pb-16">
                        <Eyebrow as="h2" tone="ultramarine" className="mb-4">What We Built</Eyebrow>
                        <div className="rounded-3xl border border-ultramarine/25 bg-ultramarine/8 p-6 md:p-8">
                            <p className="text-base md:text-lg leading-relaxed text-foreground/90">{caseStudy.whatWeBuilt}</p>
                        </div>
                    </section>

                    {/* Architecture Section */}
                    {caseStudy.diagram && caseStudy.diagram.length > 0 && (
                        <section className="px-6 md:px-12 max-w-5xl mx-auto pb-16">
                            <Eyebrow as="h2" tone="sunflower" className="mb-8">System Architecture</Eyebrow>
                            <ArchitectureDiagram stages={caseStudy.diagram} />
                        </section>
                    )}

                    {/* Detailed Approach */}
                    <section className="px-6 md:px-12 max-w-4xl mx-auto pb-16">
                        <Eyebrow as="h2" tone="lime" className="mb-8">The Engineering Approach</Eyebrow>
                        <div className="space-y-6">
                            {caseStudy.approach.map((step, i) => (
                                <div key={step.title} className={`group flex gap-6 rounded-2xl border border-border bg-card p-6 transition-colors ${toneAt(i).hoverBorder}`} data-testid={`step-approach-${i}`}>
                                    <div className={`shrink-0 w-9 h-9 rounded-full flex items-center justify-center font-mono font-semibold text-xs transition-transform group-hover:scale-110 ${toneAt(i).fill}`}>
                                        {i + 1}
                                    </div>
                                    <div>
                                        <h3 className="font-display text-lg font-bold tracking-tight text-foreground mb-1.5">{step.title}</h3>
                                        <p className="text-muted-foreground leading-relaxed text-sm">{step.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Outcome Pillar */}
                    <section className="px-6 md:px-12 max-w-4xl mx-auto pb-24">
                        <div className="bg-emerald-500/8 border border-emerald-500/25 rounded-3xl p-8 md:p-10">
                            <div className="flex items-center gap-2 mb-3">
                                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                                <h2 className="text-xs uppercase tracking-[0.2em] font-semibold text-emerald-600">Verified Outcome</h2>
                            </div>
                            <p className="text-base md:text-lg leading-relaxed text-foreground/90">{publicOutcome(caseStudy)}</p>
                        </div>
                    </section>

                    {relatedCaseStudy && (
                        <section className="px-6 md:px-12 max-w-4xl mx-auto pb-24">
                            <Link
                                to={`/work/${relatedCaseStudy.slug}`}
                                className="lift group flex items-center justify-between gap-6 border border-border rounded-2xl p-6 hover:border-coral bg-card"
                                data-testid="link-related-case-study"
                            >
                                <div>
                                    <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground mb-2">
                                        <span className="h-1.5 w-1.5 rounded-full bg-coral" />
                                        Related Case Study
                                    </p>
                                    <p className="font-display font-bold text-xl tracking-tight">{relatedCaseStudy.title}</p>
                                </div>
                                <ArrowRight className="w-5 h-5 text-muted-foreground shrink-0 group-hover:translate-x-1 group-hover:text-coral transition-all" />
                            </Link>
                        </section>
                    )}

                    <section className="px-6 md:px-12 max-w-4xl mx-auto pb-24 md:pb-32">
                        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 border-t border-border pt-12">
                            <div>
                                <p className="font-display text-xl font-bold tracking-tight text-foreground">Have a similar system requirement?</p>
                                <p className="text-muted-foreground text-sm mt-0.5">We can evaluate your data schema and architecture within 48 hours.</p>
                            </div>
                            <button
                                onClick={() => navigate('/contact')}
                                className="lift px-6 py-3.5 bg-primary text-primary-foreground text-sm font-semibold rounded-full flex items-center gap-2 group cursor-pointer"
                                data-testid="link-case-study-contact"
                            >
                                Request a Proposal
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </button>
                        </div>
                    </section>
                </div>

                <AgencyFooter />
            </main>
        </>
    );
}