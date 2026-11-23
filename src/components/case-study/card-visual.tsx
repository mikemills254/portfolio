import type { CSSProperties, ReactElement, ReactNode } from 'react';
import { motion } from 'framer-motion';
import {
    AlertTriangle,
    CalendarClock,
    CheckCircle2,
    Download,
    FileText,
    Landmark,
    type LucideIcon,
    MessageCircle,
    Network,
    Pill,
    Receipt,
    RefreshCw,
    Smartphone,
} from 'lucide-react';

interface CardVisualProps {
    slug: string;
    className?: string;
}

const DOT_GRID: CSSProperties = {
    backgroundImage: 'radial-gradient(circle, rgba(31, 42, 37, 0.14) 1px, transparent 1px)',
    backgroundSize: '16px 16px',
    opacity: 0.6,
};

function VisualFrame({ children, className }: { children: ReactNode; className?: string }) {
    return (
        <div className={`relative w-full h-full overflow-hidden rounded-3xl border border-border bg-sunflower/10 flex items-center justify-center ${className ?? ''}`}>
            <div className="absolute inset-0 pointer-events-none" style={DOT_GRID} />
            <div
                className="absolute inset-0 pointer-events-none"
                style={{ background: 'radial-gradient(ellipse 80% 60% at 30% 15%, rgba(61, 90, 254, 0.14), transparent 65%)' }}
            />
            <div className="relative z-10">{children}</div>
        </div>
    );
}

function FlowConnector({ icon: Icon }: { icon: LucideIcon }) {
    return (
        <div className="flex items-center gap-1.5 shrink-0">
            <span className="w-3 h-px bg-border" />
            <div className="relative w-9 h-9 rounded-full border-2 border-coral bg-card flex items-center justify-center shadow-sm">
                <Icon className="w-4 h-4 text-ultramarine" />
                <motion.span
                    className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 rounded-full bg-coral"
                    animate={{ scale: [1, 1.4, 1], opacity: [0.6, 1, 0.6] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                />
            </div>
            <span className="w-3 h-px bg-border" />
        </div>
    );
}

function BajetiVisual({ className }: { className?: string }) {
    const allocations = [8, 14, 10, 18, 6];
    return (
        <VisualFrame className={className}>
            <div className="flex items-center gap-3">
                <div className="rounded-sm border border-border bg-card p-2.5 shadow-sm shrink-0 flex flex-col items-center gap-2">
                    <Landmark className="w-4 h-4 text-ultramarine" />
                    <div className="flex items-end gap-1">
                        {allocations.map((h, i) => (
                            <div key={i} className="w-1.5 bg-coral rounded-t-sm" style={{ height: `${h * 2}px` }} />
                        ))}
                    </div>
                </div>

                <FlowConnector icon={Smartphone} />

                <div className="relative bg-ultramarine text-white rounded-xl px-3.5 py-3 shadow-sm flex flex-col gap-1.5">
                    <div className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-card border border-border flex items-center justify-center shadow-sm">
                        <Download className="w-2.5 h-2.5 text-ultramarine" />
                    </div>
                    <div className="flex items-end gap-1 h-5">
                        <div className="w-1.5 rounded-t-sm bg-white/70 h-2.5" />
                        <div className="w-1.5 rounded-t-sm bg-white/70 h-4" />
                        <div className="w-1.5 rounded-t-sm bg-white/40 h-2" />
                        <div className="w-1.5 rounded-t-sm bg-white/70 h-5" />
                    </div>
                    <div className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-3 h-3" />
                        <div className="h-1 bg-white/60 rounded-full w-8" />
                    </div>
                    <div className="flex items-center gap-1.5">
                        <div className="w-3 h-3 rounded-full border border-white/60" />
                        <div className="h-1 bg-white/60 rounded-full w-6" />
                    </div>
                </div>
            </div>
        </VisualFrame>
    );
}

function CivicRagVisual({ className }: { className?: string }) {
    return (
        <VisualFrame className={className}>
            <div className="flex items-center gap-3">
                <div className="relative w-12 h-14 shrink-0">
                    <div className="absolute inset-0 translate-x-1.5 translate-y-1.5 rounded-sm border border-border bg-card/40" />
                    <div className="absolute inset-0 translate-x-0.5 translate-y-0.5 rounded-sm border border-border bg-card/70" />
                    <div className="relative w-12 h-14 rounded-sm border border-border bg-card flex flex-col justify-center gap-1.5 p-2.5 shadow-sm">
                        <FileText className="w-3.5 h-3.5 text-muted-foreground mb-0.5" />
                        <div className="h-1 bg-muted-foreground/30 rounded-full" />
                        <div className="h-1 bg-muted-foreground/30 rounded-full w-3/4" />
                        <div className="h-1 bg-muted-foreground/30 rounded-full w-1/2" />
                    </div>
                </div>

                <FlowConnector icon={Network} />

                <div className="bg-ultramarine text-white rounded-lg rounded-bl-sm px-3.5 py-3 shadow-sm flex items-center gap-2">
                    <MessageCircle className="w-4 h-4" />
                    <div className="flex flex-col gap-1">
                        <div className="h-1 bg-white/60 rounded-full w-10" />
                        <div className="h-1 bg-white/60 rounded-full w-7" />
                    </div>
                </div>
            </div>
        </VisualFrame>
    );
}

function BusinessPlatformVisual({ className }: { className?: string }) {
    const booked = new Set([2, 3, 9, 10, 11, 16]);
    return (
        <VisualFrame className={className}>
            <div className="flex items-center gap-3">
                <div className="rounded-sm border border-border bg-card p-2.5 shadow-sm shrink-0">
                    <div className="grid grid-cols-7 gap-1">
                        {Array.from({ length: 21 }, (_, i) => (
                            <span
                                key={i}
                                className={`w-2.5 h-2.5 rounded-[2px] ${booked.has(i) ? 'bg-sunflower' : 'bg-border'}`}
                            />
                        ))}
                    </div>
                </div>

                <FlowConnector icon={RefreshCw} />

                <div className="bg-card border border-border rounded-sm px-3.5 py-3 shadow-sm flex items-center gap-2.5">
                    <Receipt className="w-4 h-4 text-ultramarine" />
                    <div className="flex flex-col gap-1">
                        <div className="h-1 bg-muted-foreground/30 rounded-full w-10" />
                        <div className="h-1 bg-muted-foreground/30 rounded-full w-6" />
                    </div>
                </div>
            </div>
        </VisualFrame>
    );
}

function PharmacyVisual({ className }: { className?: string }) {
    const heights = [10, 16, 8, 20, 12];
    const lowStockIndex = 2;
    return (
        <VisualFrame className={className}>
            <div className="flex items-center gap-4">
                <div className="w-9 h-9 rounded-full border border-border bg-card flex items-center justify-center shadow-sm shrink-0">
                    <Pill className="w-4 h-4 text-ultramarine" />
                </div>

                <div className="flex items-end gap-2.5">
                    {heights.map((h, i) => (
                        <div key={i} className="relative flex flex-col items-center">
                            {i === lowStockIndex && (
                                <AlertTriangle className="w-3.5 h-3.5 text-destructive mb-1.5" />
                            )}
                            <div
                                className={`w-4 rounded-t-sm ${i === lowStockIndex ? 'bg-destructive/60' : 'bg-lime-deep'}`}
                                style={{ height: `${h * 3}px` }}
                            />
                            <div className="w-5 h-2 rounded-b-sm bg-card border border-border border-t-0" />
                        </div>
                    ))}
                </div>

                <div className="w-9 h-9 rounded-full border border-border bg-card flex items-center justify-center shadow-sm shrink-0">
                    <CalendarClock className="w-4 h-4 text-muted-foreground" />
                </div>
            </div>
        </VisualFrame>
    );
}

function DefaultVisual({ className, label }: { className?: string; label?: string }) {
    return (
        <VisualFrame className={className}>
            <div className="flex items-center gap-3">
                <div className="rounded-sm border border-border bg-card p-3 shadow-sm flex items-center gap-2">
                    <Network className="w-5 h-5 text-ultramarine" />
                    <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">{label || 'Architecture Spec'}</span>
                </div>
                <FlowConnector icon={CheckCircle2} />
                <div className="rounded-sm bg-ultramarine text-white px-3.5 py-2.5 shadow-sm font-mono text-xs">
                    Production Ready
                </div>
            </div>
        </VisualFrame>
    );
}

function ProofPointVisual({ className }: { className?: string }) {
    return <DefaultVisual className={className} label="Cryptographic Verification" />;
}

const VISUALS: Record<string, (props: { className?: string }) => ReactElement> = {
    'sauti-ya-bajeti': BajetiVisual,
    'civic-rag-assistant': CivicRagVisual,
    'business-management-platform': BusinessPlatformVisual,
    'pharmacy-inventory-system': PharmacyVisual,
    'proofpoint': ProofPointVisual,
};

export function CardVisual({ slug, className }: CardVisualProps) {
    const Visual = VISUALS[slug] || DefaultVisual;
    return <Visual className={className} />;
}
