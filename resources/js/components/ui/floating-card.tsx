import { cn } from '@/lib/utils';

interface FloatingCardProps {
    title: string;
    description: string;
    className?: string;
    style?: React.CSSProperties;
}

export function FloatingCard({ title, description, className, style }: FloatingCardProps) {
    return (
        <div 
            className={cn(
                "bg-white/95 backdrop-blur-xl p-4 rounded-2xl shadow-lg border border-white/30 min-w-[200px] animate-float",
                className
            )}
            style={style}
        >
            <h4 className="text-sm font-semibold text-green-600 mb-2">{title}</h4>
            <p className="text-xs text-gray-600">{description}</p>
        </div>
    );
}
