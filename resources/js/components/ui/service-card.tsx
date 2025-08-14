import { cn } from '@/lib/utils';

interface ServiceCardProps {
    icon: string;
    title: string;
    description: string;
    linkText: string;
    href: string;
    className?: string;
}

export function ServiceCard({ icon, title, description, linkText, href, className }: ServiceCardProps) {
    return (
        <div className={cn(
            "bg-gradient-to-br from-white/80 to-white/40 border border-green-200 p-6 lg:p-8 rounded-2xl lg:rounded-3xl text-center transition-all duration-300 backdrop-blur-sm relative overflow-hidden group hover:-translate-y-3 hover:shadow-2xl",
            className
        )}>
            {/* Top border animation */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-green-400 to-green-600 transform scale-x-0 transition-transform duration-300 group-hover:scale-x-100"></div>
            
            <div className="w-16 h-16 lg:w-20 lg:h-20 bg-gradient-to-br from-green-400 to-green-600 rounded-2xl lg:rounded-3xl flex items-center justify-center text-2xl lg:text-3xl mx-auto mb-4 lg:mb-6 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3">
                {icon}
            </div>
            
            <h3 className="text-xl lg:text-2xl font-bold mb-3 lg:mb-4 text-gray-900">{title}</h3>
            <p className="text-sm lg:text-base text-gray-600 mb-4 lg:mb-6 leading-relaxed">{description}</p>
            
            <a 
                href={href} 
                className="text-green-600 font-semibold inline-flex items-center gap-2 transition-all duration-300 hover:gap-4 text-sm lg:text-base"
            >
                {linkText} →
            </a>
        </div>
    );
}
