import type { ReactNode } from 'react';
import { AgencyNavbar } from './agency-navbar';
import { AgencyFooter } from './agency-footer';

interface AgencyLayoutProps {
    children: ReactNode;
}

export function AgencyLayout({ children }: AgencyLayoutProps) {
    return (
        <div className="min-h-dvh w-full flex flex-col relative bg-background text-foreground">
            <AgencyNavbar />
            <main className="grow">{children}</main>
            <AgencyFooter />
        </div>
    );
}
