import { cn } from '@/lib/utils';
import { useCounter } from '@/hooks/use-counter';

interface StatItemProps {
    number: number;
    label: string;
    className?: string;
}

export function StatItem({ number, label, className }: StatItemProps) {
    const { count, ref } = useCounter({ end: number, duration: 2000 });

    return (
        <div ref={ref} className={cn("text-center animate-fadeInUp", className)}>
            <span className="block text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold mb-1 lg:mb-2">
                {count}
            </span>
            <div className="text-sm lg:text-lg opacity-90 font-medium">{label}</div>
        </div>
    );
}
