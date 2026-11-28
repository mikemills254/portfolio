import type { ReactNode } from 'react';
import { PortfolioNavbar } from './portfolio-navbar';
import { PortfolioFooter } from './portfolio-footer';

interface PortfolioLayoutProps {
    children: ReactNode;
}

export function PortfolioLayout({ children }: PortfolioLayoutProps) {
    return (
        <div className="min-h-dvh w-full flex flex-col relative bg-background text-foreground">
            <PortfolioNavbar />
            <main className="grow">{children}</main>
            <PortfolioFooter />
        </div>
    );
}
