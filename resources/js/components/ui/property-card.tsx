import { cn } from '@/lib/utils';

interface PropertyCardProps {
    id: string;
    title: string;
    location: string;
    price: string;
    type: 'chambre' | 'appartement' | 'studio' | 'terrain' | 'maison' | 'maison-demolir' | 'villa' | 'commerce';
    features: string[];
    isNew?: boolean;
    isFeatured?: boolean;
    image?: string;
    surface?: string;
    condition?: string;
    className?: string;
    onClick?: () => void;
}

const typeIcons = {
    chambre: '🛏️',
    appartement: '🏢',
    studio: '🏠',
    terrain: '🌱',
    maison: '🏡',
    'maison-demolir': '🏚️',
    villa: '🏰',
    commerce: '🏪'
};

const typeColors = {
    chambre: 'bg-blue-500',
    appartement: 'bg-purple-500',
    studio: 'bg-green-500',
    terrain: 'bg-orange-500',
    maison: 'bg-red-500',
    'maison-demolir': 'bg-gray-500',
    villa: 'bg-pink-500',
    commerce: 'bg-indigo-500'
};

export function PropertyCard({ 
    id, 
    title, 
    location, 
    price, 
    type, 
    features, 
    isNew = false, 
    isFeatured = false, 
    image = '/images/hero.png',
    surface,
    condition,
    className,
    onClick 
}: PropertyCardProps) {
    return (
        <div 
            className={cn(
                "group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden cursor-pointer transform hover:-translate-y-2",
                isFeatured && "ring-2 ring-green-500",
                className
            )}
            onClick={onClick}
        >
            {/* Image Container */}
            <div className="relative h-48 lg:h-56 overflow-hidden">
                <img 
                    src={image} 
                    alt={title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                
                {/* Badges */}
                <div className="absolute top-3 left-3 flex flex-col gap-2">
                    {isNew && (
                        <span className="bg-green-500 text-white text-xs font-semibold px-2 py-1 rounded-full">
                            Nouveau
                        </span>
                    )}
                    {isFeatured && (
                        <span className="bg-orange-500 text-white text-xs font-semibold px-2 py-1 rounded-full">
                            Coup de cœur
                        </span>
                    )}
                </div>
                
                {/* Type Badge */}
                <div className={cn(
                    "absolute top-3 right-3 text-white text-xs font-semibold px-2 py-1 rounded-full flex items-center gap-1",
                    typeColors[type]
                )}>
                    <span>{typeIcons[type]}</span>
                    <span className="capitalize">{type}</span>
                </div>
                
                {/* Price Badge */}
                <div className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-sm text-gray-900 font-bold px-3 py-1 rounded-full text-sm">
                    {price}
                </div>
            </div>
            
            {/* Content */}
            <div className="p-4 lg:p-6">
                <h3 className="font-bold text-lg lg:text-xl text-gray-900 mb-2 group-hover:text-green-600 transition-colors duration-300">
                    {title}
                </h3>
                
                <p className="text-gray-600 text-sm lg:text-base mb-3 flex items-center gap-1">
                    <span className="text-green-500">📍</span>
                    {location}
                </p>
                
                {/* Surface and Condition for Sales */}
                {(surface || condition) && (
                    <div className="flex flex-wrap gap-2 mb-3">
                        {surface && (
                            <span className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded-full">
                                📏 {surface}
                            </span>
                        )}
                        {condition && (
                            <span className="bg-orange-100 text-orange-700 text-xs px-2 py-1 rounded-full">
                                🏠 {condition}
                            </span>
                        )}
                    </div>
                )}
                
                {/* Features */}
                <div className="flex flex-wrap gap-2 mb-4">
                    {features.slice(0, 3).map((feature, index) => (
                        <span 
                            key={index}
                            className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded-full"
                        >
                            {feature}
                        </span>
                    ))}
                    {features.length > 3 && (
                        <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full">
                            +{features.length - 3} autres
                        </span>
                    )}
                </div>
                
                {/* Action Button */}
                <button className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white font-semibold py-2 px-4 rounded-lg hover:from-green-600 hover:to-green-700 transition-all duration-300 transform hover:scale-105">
                    Voir les détails
                </button>
            </div>
        </div>
    );
}
