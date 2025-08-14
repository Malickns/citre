import { cn } from '@/lib/utils';

interface HeroBadgeProps {
    children: React.ReactNode;
    className?: string;
}

export function HeroBadge({ children, className }: HeroBadgeProps) {
    return (
        <div className={cn(
            "inline-flex items-center bg-green-50 text-green-700 px-4 py-2 rounded-full text-sm font-semibold mb-6 border border-green-200",
            className
        )}>
            <span className="mr-2">✨</span>
            {children}
        </div>
    );
}
