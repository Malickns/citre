import { useState } from 'react';
import { cn } from '@/lib/utils';

interface SaleFiltersProps {
    onFiltersChange: (filters: SaleFilters) => void;
    className?: string;
}

export interface SaleFilters {
    type: string[];
    priceRange: [number, number];
    location: string[];
    surfaceRange: [number, number];
    condition: string[];
    sortBy: 'newest' | 'price-low' | 'price-high' | 'featured' | 'surface';
}

const propertyTypes = [
    { value: 'terrain', label: 'Terrains', icon: '🌱' },
    { value: 'maison', label: 'Maisons', icon: '🏡' },
    { value: 'maison-demolir', label: 'Maisons à démolir', icon: '🏚️' },
    { value: 'appartement', label: 'Appartements', icon: '🏢' },
    { value: 'villa', label: 'Villas', icon: '🏰' },
    { value: 'commerce', label: 'Locaux commerciaux', icon: '🏪' }
];

const locations = [
    'Dakar', 'Almadies', 'Plateau', 'Médina', 'Fann', 'Ouakam', 
    'Yoff', 'Mermoz', 'Sacré-Cœur', 'Point E', 'Gueule Tapée',
    'Thiès', 'Saint-Louis', 'Kaolack', 'Ziguinchor', 'Touba'
];

const conditions = [
    'Excellent état',
    'Bon état',
    'État correct',
    'À rénover',
    'À démolir',
    'Neuf'
];

const sortOptions = [
    { value: 'newest', label: 'Plus récents' },
    { value: 'price-low', label: 'Prix croissant' },
    { value: 'price-high', label: 'Prix décroissant' },
    { value: 'featured', label: 'Coup de cœur' },
    { value: 'surface', label: 'Surface' }
];

export function SaleFilters({ onFiltersChange, className }: SaleFiltersProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [filters, setFilters] = useState<SaleFilters>({
        type: [],
        priceRange: [0, 50000000],
        location: [],
        surfaceRange: [0, 1000],
        condition: [],
        sortBy: 'newest'
    });

    const updateFilters = (newFilters: Partial<SaleFilters>) => {
        const updatedFilters = { ...filters, ...newFilters };
        setFilters(updatedFilters);
        onFiltersChange(updatedFilters);
    };

    const toggleFilter = (category: keyof SaleFilters, value: string) => {
        const currentValues = filters[category] as string[];
        const newValues = currentValues.includes(value)
            ? currentValues.filter(v => v !== value)
            : [...currentValues, value];
        
        updateFilters({ [category]: newValues });
    };

    const clearFilters = () => {
        const clearedFilters: SaleFilters = {
            type: [],
            priceRange: [0, 50000000],
            location: [],
            surfaceRange: [0, 1000],
            condition: [],
            sortBy: 'newest'
        };
        setFilters(clearedFilters);
        onFiltersChange(clearedFilters);
    };

    const activeFiltersCount = [
        filters.type.length,
        filters.location.length,
        filters.condition.length,
        filters.priceRange[0] > 0 || filters.priceRange[1] < 50000000 ? 1 : 0,
        filters.surfaceRange[0] > 0 || filters.surfaceRange[1] < 1000 ? 1 : 0
    ].reduce((sum, count) => sum + count, 0);

    return (
        <div className={cn("bg-white rounded-2xl shadow-lg p-6", className)}>
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-900">Filtres Ventes</h3>
                <div className="flex items-center gap-3">
                    {activeFiltersCount > 0 && (
                        <span className="bg-green-500 text-white text-xs font-semibold px-2 py-1 rounded-full">
                            {activeFiltersCount}
                        </span>
                    )}
                    <button
                        onClick={clearFilters}
                        className="text-sm text-gray-500 hover:text-green-600 transition-colors"
                    >
                        Effacer tout
                    </button>
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="lg:hidden text-green-600"
                    >
                        {isOpen ? 'Masquer' : 'Afficher'}
                    </button>
                </div>
            </div>

            <div className={cn("space-y-6", !isOpen && "hidden lg:block")}>
                {/* Sort By */}
                <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Trier par</h4>
                    <select
                        value={filters.sortBy}
                        onChange={(e) => updateFilters({ sortBy: e.target.value as any })}
                        className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    >
                        {sortOptions.map(option => (
                            <option key={option.value} value={option.value}>
                                {option.label}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Property Types */}
                <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Type de bien</h4>
                    <div className="grid grid-cols-2 lg:grid-cols-1 gap-2">
                        {propertyTypes.map(type => (
                            <label
                                key={type.value}
                                className={cn(
                                    "flex items-center gap-2 p-2 rounded-lg cursor-pointer transition-colors",
                                    filters.type.includes(type.value)
                                        ? "bg-green-100 text-green-700"
                                        : "hover:bg-gray-50"
                                )}
                            >
                                <input
                                    type="checkbox"
                                    checked={filters.type.includes(type.value)}
                                    onChange={() => toggleFilter('type', type.value)}
                                    className="sr-only"
                                />
                                <span className="text-lg">{type.icon}</span>
                                <span className="text-sm">{type.label}</span>
                            </label>
                        ))}
                    </div>
                </div>

                {/* Price Range */}
                <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Prix (FCFA)</h4>
                    <div className="space-y-3">
                        <div className="flex gap-2">
                            <input
                                type="number"
                                placeholder="Min"
                                value={filters.priceRange[0]}
                                onChange={(e) => updateFilters({ 
                                    priceRange: [parseInt(e.target.value) || 0, filters.priceRange[1]] 
                                })}
                                className="flex-1 p-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                            />
                            <input
                                type="number"
                                placeholder="Max"
                                value={filters.priceRange[1]}
                                onChange={(e) => updateFilters({ 
                                    priceRange: [filters.priceRange[0], parseInt(e.target.value) || 50000000] 
                                })}
                                className="flex-1 p-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                            />
                        </div>
                        <div className="text-xs text-gray-500">
                            Ex: 5 000 000 - 50 000 000 FCFA
                        </div>
                    </div>
                </div>

                {/* Surface Range */}
                <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Surface (m²)</h4>
                    <div className="space-y-3">
                        <div className="flex gap-2">
                            <input
                                type="number"
                                placeholder="Min"
                                value={filters.surfaceRange[0]}
                                onChange={(e) => updateFilters({ 
                                    surfaceRange: [parseInt(e.target.value) || 0, filters.surfaceRange[1]] 
                                })}
                                className="flex-1 p-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                            />
                            <input
                                type="number"
                                placeholder="Max"
                                value={filters.surfaceRange[1]}
                                onChange={(e) => updateFilters({ 
                                    surfaceRange: [filters.surfaceRange[0], parseInt(e.target.value) || 1000] 
                                })}
                                className="flex-1 p-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                            />
                        </div>
                        <div className="text-xs text-gray-500">
                            Ex: 100 - 500 m²
                        </div>
                    </div>
                </div>

                {/* Locations */}
                <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Localisation</h4>
                    <div className="max-h-32 overflow-y-auto space-y-1">
                        {locations.map(location => (
                            <label
                                key={location}
                                className={cn(
                                    "flex items-center gap-2 p-2 rounded-lg cursor-pointer transition-colors",
                                    filters.location.includes(location)
                                        ? "bg-green-100 text-green-700"
                                        : "hover:bg-gray-50"
                                )}
                            >
                                <input
                                    type="checkbox"
                                    checked={filters.location.includes(location)}
                                    onChange={() => toggleFilter('location', location)}
                                    className="sr-only"
                                />
                                <span className="text-sm">{location}</span>
                            </label>
                        ))}
                    </div>
                </div>

                {/* Condition */}
                <div>
                    <h4 className="font-semibold text-gray-900 mb-3">État du bien</h4>
                    <div className="max-h-32 overflow-y-auto space-y-1">
                        {conditions.map(condition => (
                            <label
                                key={condition}
                                className={cn(
                                    "flex items-center gap-2 p-2 rounded-lg cursor-pointer transition-colors",
                                    filters.condition.includes(condition)
                                        ? "bg-green-100 text-green-700"
                                        : "hover:bg-gray-50"
                                )}
                            >
                                <input
                                    type="checkbox"
                                    checked={filters.condition.includes(condition)}
                                    onChange={() => toggleFilter('condition', condition)}
                                    className="sr-only"
                                />
                                <span className="text-sm">{condition}</span>
                            </label>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
