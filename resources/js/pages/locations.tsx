import { useState, useEffect } from 'react';
import { Head } from '@inertiajs/react';
import { Navbar } from '@/components/navbar';
import { PropertyCard } from '@/components/ui/property-card';
import { PropertyFilters, PropertyFilters as PropertyFiltersType } from '@/components/ui/property-filters';
import { Footer } from '@/components/footer';

// Données de test pour les propriétés
const mockProperties = [
    {
        id: '1',
        title: 'Studio moderne à Dakar',
        location: 'Plateau, Dakar',
        price: '150 000 FCFA',
        type: 'studio' as const,
        features: ['Climatisation', 'Balcon', 'Meublé', 'Sécurité'],
        isNew: true,
        isFeatured: false
    },
    {
        id: '2',
        title: 'Appartement 3 pièces avec vue mer',
        location: 'Almadies, Dakar',
        price: '450 000 FCFA',
        type: 'appartement' as const,
        features: ['Climatisation', 'Balcon', 'Parking', 'Ascenseur', 'Sécurité', 'Terrasse'],
        isNew: false,
        isFeatured: true
    },
    {
        id: '3',
        title: 'Chambre meublée près de l\'université',
        location: 'Fann, Dakar',
        price: '85 000 FCFA',
        type: 'chambre' as const,
        features: ['Climatisation', 'Meublé', 'Sécurité'],
        isNew: true,
        isFeatured: false
    },
    {
        id: '4',
        title: 'Terrain constructible 500m²',
        location: 'Ouakam, Dakar',
        price: '25 000 000 FCFA',
        type: 'terrain' as const,
        features: ['Clôturé', 'Accès route', 'Électricité'],
        isNew: false,
        isFeatured: false
    },
    {
        id: '5',
        title: 'Maison familiale avec jardin',
        location: 'Mermoz, Dakar',
        price: '800 000 FCFA',
        type: 'maison' as const,
        features: ['Climatisation', 'Jardin', 'Parking', 'Sécurité', 'Cuisine équipée'],
        isNew: false,
        isFeatured: true
    },
    {
        id: '6',
        title: 'Studio cosy au cœur de la ville',
        location: 'Médina, Dakar',
        price: '120 000 FCFA',
        type: 'studio' as const,
        features: ['Climatisation', 'Meublé', 'Sécurité'],
        isNew: true,
        isFeatured: false
    },
    {
        id: '7',
        title: 'Appartement 2 pièces moderne',
        location: 'Point E, Dakar',
        price: '280 000 FCFA',
        type: 'appartement' as const,
        features: ['Climatisation', 'Balcon', 'Parking', 'Ascenseur'],
        isNew: false,
        isFeatured: false
    },
    {
        id: '8',
        title: 'Chambre d\'hôte avec petit-déjeuner',
        location: 'Yoff, Dakar',
        price: '95 000 FCFA',
        type: 'chambre' as const,
        features: ['Climatisation', 'Meublé', 'Sécurité', 'Petit-déjeuner inclus'],
        isNew: true,
        isFeatured: false
    }
];

export default function Locations() {
    const [properties, setProperties] = useState(mockProperties);
    const [filteredProperties, setFilteredProperties] = useState(mockProperties);
    const [filters, setFilters] = useState<PropertyFiltersType>({
        type: [],
        priceRange: [0, 1000000],
        location: [],
        features: [],
        sortBy: 'newest'
    });

    // Appliquer les filtres
    useEffect(() => {
        let filtered = [...properties];

        // Filtre par type
        if (filters.type.length > 0) {
            filtered = filtered.filter(property => filters.type.includes(property.type));
        }

        // Filtre par localisation
        if (filters.location.length > 0) {
            filtered = filtered.filter(property => 
                filters.location.some(loc => property.location.includes(loc))
            );
        }

        // Filtre par équipements
        if (filters.features.length > 0) {
            filtered = filtered.filter(property =>
                filters.features.some(feature => property.features.includes(feature))
            );
        }

        // Filtre par prix (simulation - dans un vrai projet, les prix seraient des nombres)
        if (filters.priceRange[0] > 0 || filters.priceRange[1] < 1000000) {
            filtered = filtered.filter(property => {
                const price = parseInt(property.price.replace(/\D/g, ''));
                return price >= filters.priceRange[0] && price <= filters.priceRange[1];
            });
        }

        // Tri
        filtered.sort((a, b) => {
            switch (filters.sortBy) {
                case 'price-low':
                    return parseInt(a.price.replace(/\D/g, '')) - parseInt(b.price.replace(/\D/g, ''));
                case 'price-high':
                    return parseInt(b.price.replace(/\D/g, '')) - parseInt(a.price.replace(/\D/g, ''));
                case 'featured':
                    return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
                case 'newest':
                default:
                    return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
            }
        });

        setFilteredProperties(filtered);
    }, [filters, properties]);

    const handlePropertyClick = (propertyId: string) => {
        // Navigation vers la page de détail
        console.log('Voir les détails de la propriété:', propertyId);
    };

    const stats = {
        total: properties.length,
        new: properties.filter(p => p.isNew).length,
        featured: properties.filter(p => p.isFeatured).length,
        types: Object.fromEntries(
            ['chambre', 'appartement', 'studio', 'terrain', 'maison'].map(type => [
                type,
                properties.filter(p => p.type === type).length
            ])
        )
    };

    return (
        <>
            <Head title="Locations - CITRE IMMO" />
            
            <Navbar />

            {/* Hero Section */}
            <section className="pt-20 pb-12 bg-gradient-to-br from-green-50 to-green-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                            Trouvez votre prochain chez-vous
                        </h1>
                        <p className="text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto mb-8">
                            Découvrez notre sélection de biens immobiliers de qualité au Sénégal. 
                            Des chambres aux appartements, en passant par les terrains, nous avons ce qu'il vous faut.
                        </p>
                        
                        {/* Stats */}
                        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
                            <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4">
                                <div className="text-2xl font-bold text-green-600">{stats.total}</div>
                                <div className="text-sm text-gray-600">Biens disponibles</div>
                            </div>
                            <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4">
                                <div className="text-2xl font-bold text-blue-600">{stats.new}</div>
                                <div className="text-sm text-gray-600">Nouveautés</div>
                            </div>
                            <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4">
                                <div className="text-2xl font-bold text-orange-600">{stats.featured}</div>
                                <div className="text-sm text-gray-600">Coups de cœur</div>
                            </div>
                            <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4">
                                <div className="text-2xl font-bold text-purple-600">{stats.types.appartement}</div>
                                <div className="text-sm text-gray-600">Appartements</div>
                            </div>
                            <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4">
                                <div className="text-2xl font-bold text-green-600">{stats.types.chambre}</div>
                                <div className="text-sm text-gray-600">Chambres</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Main Content */}
            <section className="py-12 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-4 gap-8">
                        {/* Filters Sidebar */}
                        <div className="lg:col-span-1">
                            <PropertyFilters onFiltersChange={setFilters} />
                        </div>

                        {/* Properties Grid */}
                        <div className="lg:col-span-3">
                            {/* Results Header */}
                            <div className="flex items-center justify-between mb-6">
                                <div>
                                    <h2 className="text-2xl font-bold text-gray-900">
                                        {filteredProperties.length} bien{filteredProperties.length > 1 ? 's' : ''} trouvé{filteredProperties.length > 1 ? 's' : ''}
                                    </h2>
                                    <p className="text-gray-600">
                                        {filteredProperties.length === properties.length 
                                            ? 'Tous nos biens disponibles' 
                                            : 'Résultats filtrés'
                                        }
                                    </p>
                                </div>
                                
                                {/* View Toggle */}
                                <div className="flex items-center gap-2">
                                    <span className="text-sm text-gray-600">Vue :</span>
                                    <button className="p-2 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
                                        <span className="text-lg">📱</span>
                                    </button>
                                    <button className="p-2 bg-green-100 text-green-600 rounded-lg shadow-sm">
                                        <span className="text-lg">🏠</span>
                                    </button>
                                </div>
                            </div>

                            {/* Properties Grid */}
                            {filteredProperties.length > 0 ? (
                                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                                    {filteredProperties.map((property) => (
                                        <PropertyCard
                                            key={property.id}
                                            {...property}
                                            onClick={() => handlePropertyClick(property.id)}
                                        />
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-12">
                                    <div className="text-6xl mb-4">🏠</div>
                                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                                        Aucun bien trouvé
                                    </h3>
                                    <p className="text-gray-600 mb-6">
                                        Essayez de modifier vos critères de recherche
                                    </p>
                                    <button
                                        onClick={() => setFilters({
                                            type: [],
                                            priceRange: [0, 1000000],
                                            location: [],
                                            features: [],
                                            sortBy: 'newest'
                                        })}
                                        className="bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition-colors"
                                    >
                                        Effacer les filtres
                                    </button>
                                </div>
                            )}

                            {/* Load More Button */}
                            {filteredProperties.length > 0 && (
                                <div className="text-center mt-12">
                                    <button className="bg-white text-green-600 border-2 border-green-600 px-8 py-3 rounded-lg hover:bg-green-600 hover:text-white transition-all duration-300 font-semibold">
                                        Charger plus de biens
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 bg-gradient-to-r from-green-500 to-green-600 text-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl lg:text-4xl font-bold mb-4">
                        Vous ne trouvez pas ce que vous cherchez ?
                    </h2>
                    <p className="text-xl mb-8 opacity-90">
                        Contactez-nous pour une recherche personnalisée ou pour proposer votre bien
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                        <a 
                            href="tel:+221770777727" 
                            className="bg-white text-green-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors"
                        >
                            📞 Nous appeler
                        </a>
                        <a 
                            href="mailto:contact@citreimmo.sn" 
                            className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-green-600 transition-colors"
                        >
                            ✉️ Nous écrire
                        </a>
                    </div>
                </div>
            </section>

            <Footer />
        </>
    );
}
