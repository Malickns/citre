import { useState, useEffect } from 'react';
import { Head } from '@inertiajs/react';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { PropertyCard } from '@/components/ui/property-card';
import { SaleFilters, SaleFilters as SaleFiltersType } from '@/components/ui/sale-filters';

// Données de test pour les ventes au Sénégal
const mockSales = [
    {
        id: '1',
        title: 'Terrain constructible 500m²',
        location: 'Almadies, Dakar',
        price: '45 000 000 FCFA',
        type: 'terrain' as const,
        features: ['Clôturé', 'Accès route', 'Électricité', 'Eau potable'],
        isNew: true,
        isFeatured: false,
        surface: '500 m²',
        condition: 'Excellent état'
    },
    {
        id: '2',
        title: 'Maison familiale avec jardin',
        location: 'Mermoz, Dakar',
        price: '85 000 000 FCFA',
        type: 'maison' as const,
        features: ['Climatisation', 'Jardin', 'Parking', 'Sécurité', 'Cuisine équipée'],
        isNew: false,
        isFeatured: true,
        surface: '350 m²',
        condition: 'Excellent état'
    },
    {
        id: '3',
        title: 'Maison à démolir - Opportunité',
        location: 'Plateau, Dakar',
        price: '25 000 000 FCFA',
        type: 'maison-demolir' as const,
        features: ['Terrain 200m²', 'Permis de construire', 'Zone commerciale'],
        isNew: true,
        isFeatured: false,
        surface: '200 m²',
        condition: 'À démolir'
    },
    {
        id: '4',
        title: 'Villa de luxe avec piscine',
        location: 'Yoff, Dakar',
        price: '120 000 000 FCFA',
        type: 'villa' as const,
        features: ['Piscine', 'Climatisation', 'Jardin', 'Sécurité 24h', 'Vue mer'],
        isNew: false,
        isFeatured: true,
        surface: '450 m²',
        condition: 'Neuf'
    },
    {
        id: '5',
        title: 'Terrain agricole 2000m²',
        location: 'Thiès',
        price: '15 000 000 FCFA',
        type: 'terrain' as const,
        features: ['Sol fertile', 'Accès route', 'Eau disponible', 'Zone en développement'],
        isNew: true,
        isFeatured: false,
        surface: '2000 m²',
        condition: 'Excellent état'
    },
    {
        id: '6',
        title: 'Appartement 4 pièces moderne',
        location: 'Point E, Dakar',
        price: '65 000 000 FCFA',
        type: 'appartement' as const,
        features: ['Climatisation', 'Balcon', 'Parking', 'Ascenseur', 'Sécurité'],
        isNew: false,
        isFeatured: false,
        surface: '180 m²',
        condition: 'Bon état'
    },
    {
        id: '7',
        title: 'Local commercial 150m²',
        location: 'Médina, Dakar',
        price: '75 000 000 FCFA',
        type: 'commerce' as const,
        features: ['Zone commerciale', 'Parking', 'Sécurité', 'Haute visibilité'],
        isNew: true,
        isFeatured: false,
        surface: '150 m²',
        condition: 'Excellent état'
    },
    {
        id: '8',
        title: 'Maison traditionnelle à rénover',
        location: 'Saint-Louis',
        price: '35 000 000 FCFA',
        type: 'maison' as const,
        features: ['Charme colonial', 'Grand terrain', 'Potentiel rénovation', 'Vue fleuve'],
        isNew: false,
        isFeatured: true,
        surface: '280 m²',
        condition: 'À rénover'
    },
    {
        id: '9',
        title: 'Terrain industriel 5000m²',
        location: 'Kaolack',
        price: '95 000 000 FCFA',
        type: 'terrain' as const,
        features: ['Zone industrielle', 'Accès port', 'Électricité haute tension', 'Route goudronnée'],
        isNew: true,
        isFeatured: false,
        surface: '5000 m²',
        condition: 'Excellent état'
    }
];

export default function Ventes() {
    const [properties, setProperties] = useState(mockSales);
    const [filteredProperties, setFilteredProperties] = useState(mockSales);
    const [filters, setFilters] = useState<SaleFiltersType>({
        type: [],
        priceRange: [0, 50000000],
        location: [],
        surfaceRange: [0, 1000],
        condition: [],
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

        // Filtre par condition
        if (filters.condition.length > 0) {
            filtered = filtered.filter(property =>
                filters.condition.includes(property.condition)
            );
        }

        // Filtre par prix
        if (filters.priceRange[0] > 0 || filters.priceRange[1] < 50000000) {
            filtered = filtered.filter(property => {
                const price = parseInt(property.price.replace(/\D/g, ''));
                return price >= filters.priceRange[0] && price <= filters.priceRange[1];
            });
        }

        // Filtre par surface
        if (filters.surfaceRange[0] > 0 || filters.surfaceRange[1] < 1000) {
            filtered = filtered.filter(property => {
                const surface = parseInt(property.surface.replace(/\D/g, ''));
                return surface >= filters.surfaceRange[0] && surface <= filters.surfaceRange[1];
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
                case 'surface':
                    return parseInt(b.surface.replace(/\D/g, '')) - parseInt(a.surface.replace(/\D/g, ''));
                case 'newest':
                default:
                    return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
            }
        });

        setFilteredProperties(filtered);
    }, [filters, properties]);

    const handlePropertyClick = (propertyId: string) => {
        console.log('Voir les détails de la propriété:', propertyId);
    };

    const stats = {
        total: properties.length,
        new: properties.filter(p => p.isNew).length,
        featured: properties.filter(p => p.isFeatured).length,
        types: Object.fromEntries(
            ['terrain', 'maison', 'maison-demolir', 'appartement', 'villa', 'commerce'].map(type => [
                type,
                properties.filter(p => p.type === type).length
            ])
        )
    };

    return (
        <>
            <Head title="Ventes - CITRE IMMO" />
            
            <Navbar />

            {/* Hero Section */}
            <section className="pt-20 pb-12 bg-gradient-to-br from-green-50 to-green-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                            Investissez dans l'immobilier sénégalais
                        </h1>
                        <p className="text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto mb-8">
                            Découvrez notre sélection de biens à vendre : terrains, maisons, 
                            appartements et opportunités d'investissement au Sénégal.
                        </p>
                        
                        {/* Stats */}
                        <div className="grid grid-cols-2 lg:grid-cols-6 gap-4 mb-8">
                            <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4">
                                <div className="text-2xl font-bold text-green-600">{stats.total}</div>
                                <div className="text-sm text-gray-600">Biens à vendre</div>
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
                                <div className="text-2xl font-bold text-green-600">{stats.types.terrain}</div>
                                <div className="text-sm text-gray-600">Terrains</div>
                            </div>
                            <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4">
                                <div className="text-2xl font-bold text-purple-600">{stats.types.maison}</div>
                                <div className="text-sm text-gray-600">Maisons</div>
                            </div>
                            <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4">
                                <div className="text-2xl font-bold text-red-600">{stats.types['maison-demolir']}</div>
                                <div className="text-sm text-gray-600">À démolir</div>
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
                            <SaleFilters onFiltersChange={setFilters} />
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
                                            ? 'Tous nos biens à vendre' 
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
                                            priceRange: [0, 50000000],
                                            location: [],
                                            surfaceRange: [0, 1000],
                                            condition: [],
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

            {/* Investment Tips Section */}
            <section className="py-16 bg-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl lg:text-4xl font-bold mb-8 text-gray-900">
                        Conseils d'investissement immobilier au Sénégal
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="bg-green-50 p-6 rounded-xl">
                            <div className="text-3xl mb-4">📈</div>
                            <h3 className="text-lg font-semibold mb-3">Croissance du marché</h3>
                            <p className="text-gray-600 text-sm">
                                Le marché immobilier sénégalais connaît une croissance soutenue, 
                                offrant d'excellentes opportunités d'investissement.
                            </p>
                        </div>
                        <div className="bg-green-50 p-6 rounded-xl">
                            <div className="text-3xl mb-4">🏗️</div>
                            <h3 className="text-lg font-semibold mb-3">Zones en développement</h3>
                            <p className="text-gray-600 text-sm">
                                Privilégiez les zones en développement comme Almadies, 
                                Yoff et les nouvelles extensions de Dakar.
                            </p>
                        </div>
                        <div className="bg-green-50 p-6 rounded-xl">
                            <div className="text-3xl mb-4">💡</div>
                            <h3 className="text-lg font-semibold mb-3">Conseil personnalisé</h3>
                            <p className="text-gray-600 text-sm">
                                Notre équipe vous accompagne dans votre projet d'investissement 
                                avec des conseils personnalisés et une expertise locale.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 bg-gradient-to-r from-green-500 to-green-600 text-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl lg:text-4xl font-bold mb-4">
                        Prêt à investir dans l'immobilier sénégalais ?
                    </h2>
                    <p className="text-xl mb-8 opacity-90">
                        Contactez-nous pour une estimation gratuite de votre bien ou 
                        pour découvrir nos opportunités d'investissement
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
                            ✉️ Demander une estimation
                        </a>
                    </div>
                </div>
            </section>

            <Footer />
        </>
    );
}
