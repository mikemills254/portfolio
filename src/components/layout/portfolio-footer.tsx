import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SignalStripe } from '../ui/eyebrow';
import { personalProfile } from '../../data/personal-profile';

export function PortfolioFooter() {
    const degree = personalProfile.education[0];
    const linkClass = 'inline-flex items-center gap-1 transition-colors hover:text-foreground';

    return (
        <footer className="bg-background">
            <SignalStripe />
            <div className="mx-auto max-w-6xl px-6 py-14">
                <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <p className="font-display text-lg font-extrabold tracking-tight text-foreground">
                            {personalProfile.name}
                            <span className="text-lime-deep">.</span>
                        </p>
                        <p className="mt-1 font-mono text-xs text-muted-foreground">
                            {personalProfile.title} &bull; {personalProfile.location}
                            {degree && <> &bull; {degree.degree}</>}
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-6 font-mono text-xs text-muted-foreground">
                        <a href={personalProfile.socials.github} target="_blank" rel="noopener noreferrer" className={linkClass}>
                            GitHub
                            <ArrowUpRight className="h-3 w-3" />
                        </a>
                        <a href={personalProfile.socials.linkedin} target="_blank" rel="noopener noreferrer" className={linkClass}>
                            LinkedIn
                            <ArrowUpRight className="h-3 w-3" />
                        </a>
                        <a href={`mailto:${personalProfile.socials.email}`} className={linkClass}>
                            {personalProfile.socials.email}
                        </a>
                        <Link to="/" className={linkClass}>
                            Mills studio
                            <ArrowUpRight className="h-3 w-3" />
                        </Link>
                    </div>
                </div>

                <p className="mt-8 border-t border-border/60 pt-6 font-mono text-[11px] text-muted-foreground">
                    &copy; {new Date().getFullYear()} {personalProfile.name}
                </p>
            </div>
        </footer>
    );
}
