import { Seo } from '../components/seo';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { AgencyNavbar } from '../components/layout/agency-navbar';
import { AgencyFooter } from '../components/layout/agency-footer';
import { ParticleSpiral } from '../components/ui/particle-spiral';

export default function NotFound() {
    return (
        <>
            <Seo
                title="Page Not Found | Mills"
                description="The page you're looking for may have moved or never existed."
                noindex
            />
            <main className="min-h-dvh w-full flex flex-col relative bg-background" data-testid="page-not-found">
                <AgencyNavbar />

                <div className="relative grow flex items-center justify-center overflow-hidden px-6 md:px-12 py-36 text-center">
                    <ParticleSpiral className="pointer-events-none absolute left-1/2 top-1/2 h-[46rem] w-[46rem] -translate-x-1/2 -translate-y-1/2 opacity-70" />

                    <div className="relative">
                        <p className="font-display text-[7rem] font-extrabold leading-none tracking-[-0.06em] md:text-[10rem]">
                            4<span className="text-coral">0</span>4
                        </p>
                        <h1 className="mt-4 font-display text-3xl md:text-4xl font-bold tracking-tight">
                            This page <span className="marker">doesn&apos;t exist.</span>
                        </h1>
                        <p className="mt-4 text-muted-foreground leading-relaxed max-w-md mx-auto">
                            It may have moved or never existed. Scatter the dots with your cursor while
                            you&apos;re here, then let&apos;s get you back somewhere useful.
                        </p>
                        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
                            <Link
                                to="/"
                                className="lift inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground group"
                                data-testid="link-not-found-home"
                            >
                                Back to Home
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </Link>
                            <Link
                                to="/#work"
                                className="lift inline-flex items-center gap-2 rounded-full border border-primary/80 bg-background px-6 py-3.5 text-sm font-semibold text-foreground hover:bg-sunflower"
                            >
                                See the work
                            </Link>
                        </div>
                    </div>
                </div>

                <AgencyFooter />
            </main>
        </>
    );
}
