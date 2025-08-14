import { Head } from '@inertiajs/react';
import { Navbar } from '@/components/navbar';
import { HeroBadge } from '@/components/ui/hero-badge';
import { FloatingCard } from '@/components/ui/floating-card';
import { ServiceCard } from '@/components/ui/service-card';
import { StatItem } from '@/components/ui/stat-item';
import { PropertyCard } from '@/components/ui/property-card';
import { Footer } from '@/components/footer';

export default function Welcome() {
    const services = [
        {
            icon: '🏠',
            title: 'Location de Biens',
            description: 'Trouvez votre prochain chez-vous parmi notre sélection de chambres, appartements et maisons.',
            linkText: 'Explorer',
            href: '#locations'
        },
        {
            icon: '💰',
            title: 'Achat & Vente',
            description: 'Investissez dans l\'immobilier sénégalais avec nos terrains et propriétés sélectionnés.',
            linkText: 'Découvrir',
            href: '#ventes'
        },
        {
            icon: '🏨',
            title: 'Réservation Hôtels',
            description: 'Séjours d\'affaires ou de loisirs, réservez vos hébergements en toute simplicité.',
            linkText: 'Réserver',
            href: '#hotels'
        }
    ];

    const stats = [
        { number: 500, label: 'Biens gérés' },
        { number: 1200, label: 'Clients satisfaits' },
        { number: 50, label: 'Partenaires hôteliers' },
        { number: 5, label: 'Années d\'expérience' }
    ];

    const floatingCards = [
        { title: 'Chambres', description: 'Locations meublées et équipées' },
        { title: 'Appartements', description: 'Moderne et sécurisé' },
        { title: 'Terrains', description: 'Investissements rentables' }
    ];

    // Données de test pour les nouveautés
    const featuredProperties = [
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
        }
    ];

    return (
        <>
            <Head title="CITRE - Votre partenaire de confiance en immobilier au Sénégal" />
            
            <Navbar />

            {/* Hero Section */}
            <section id="accueil" className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 flex items-center relative overflow-hidden pt-20">
                {/* Background Pattern */}
                <div className="absolute top-0 right-0 w-1/2 h-full bg-[url('/images/hero.png')] bg-cover opacity-30 animate-float"></div>
                
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-8 lg:gap-16 items-center min-h-[calc(100vh-80px)]">
                    {/* Hero Content */}
                    <div className="z-10 animate-slideInLeft text-center lg:text-left">
                        <HeroBadge className="mb-4 lg:mb-6">
                            Les meilleures offres partent en premier
                        </HeroBadge>
                        
                        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-4 lg:mb-6 bg-gradient-to-r from-gray-900 to-green-600 bg-clip-text text-transparent">
                            Réservez maintenant, regrettez jamais
                        </h1>
                        
                        <div className="flex flex-col sm:flex-row gap-3 lg:gap-4 mb-8 lg:mb-12">
                            <a 
                                href="#offres" 
                                className="bg-gradient-to-r from-green-400 to-green-600 text-white px-6 lg:px-8 py-3 lg:py-4 rounded-full font-semibold transition-all duration-300 hover:-translate-y-1 hover:shadow-xl inline-flex items-center justify-center gap-2 text-sm lg:text-base"
                            >
                                Voir les offres
                                <span>→</span>
                            </a>
                            <a 
                                href="#apropos" 
                                className="bg-transparent text-gray-700 px-6 lg:px-8 py-3 lg:py-4 border-2 border-gray-700 rounded-full font-semibold transition-all duration-300 hover:bg-gray-700 hover:text-white hover:-translate-y-1 inline-flex items-center justify-center gap-2 text-sm lg:text-base"
                            >
                                En savoir plus
                                <span>▶</span>
                            </a>
                        </div>
                    </div>
                    
                    {/* Hero Visual */}
                    <div className="relative z-10 animate-slideInRight order-first lg:order-last">
                        <img 
                            src="/images/hero.png" 
                            alt="Modern building" 
                            className="w-full h-[250px] sm:h-[300px] md:h-[400px] lg:h-[500px] rounded-2xl lg:rounded-3xl object-cover shadow-2xl transition-transform duration-300 hover:scale-105"
                        />
                        
                        {/* Floating Cards - Desktop */}
                        <div className="hidden lg:block absolute top-1/2 -right-10 transform -translate-y-1/2 flex flex-col gap-4 z-20">
                            {floatingCards.map((card, index) => (
                                <FloatingCard
                                    key={index}
                                    title={card.title}
                                    description={card.description}
                                    className={`animate-float`}
                                    style={{ animationDelay: `${index * 1}s` }}
                                />
                            ))}
                        </div>
                        
                        {/* Floating Cards - Mobile */}
                        <div className="lg:hidden flex flex-row gap-3 mt-4 overflow-x-auto pb-2">
                            {floatingCards.map((card, index) => (
                                <FloatingCard
                                    key={index}
                                    title={card.title}
                                    description={card.description}
                                    className="animate-float flex-shrink-0 min-w-[140px]"
                                    style={{ animationDelay: `${index * 0.5}s` }}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section id="services" className="py-12 lg:py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-8 lg:mb-16">
                        <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold mb-3 lg:mb-4 bg-gradient-to-r from-gray-900 to-green-600 bg-clip-text text-transparent">
                            Nos Services
                        </h2>
                        <p className="text-base lg:text-xl text-gray-600 max-w-2xl mx-auto px-4">
                            Une gamme complète de services immobiliers pour répondre à tous vos besoins
                        </p>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                        {services.map((service, index) => (
                            <ServiceCard
                                key={index}
                                icon={service.icon}
                                title={service.title}
                                description={service.description}
                                linkText={service.linkText}
                                href={service.href}
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-12 lg:py-16 bg-gradient-to-r from-green-400 to-green-600 text-white">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
                        {stats.map((stat, index) => (
                            <StatItem
                                key={index}
                                number={stat.number}
                                label={stat.label}
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Properties Section */}
            <section className="py-12 lg:py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12 lg:mb-16">
                        <HeroBadge className="mb-4 lg:mb-6">
                            Dernières nouveautés
                        </HeroBadge>
                        <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold mb-4 lg:mb-6 bg-gradient-to-r from-gray-900 to-green-600 bg-clip-text text-transparent">
                            Nos biens en vedette
                        </h2>
                        <p className="text-base lg:text-xl text-gray-600 max-w-3xl mx-auto">
                            Découvrez nos dernières acquisitions et coups de cœur. 
                            Des biens sélectionnés avec soin pour répondre à tous vos besoins.
                        </p>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-12">
                        {featuredProperties.map((property) => (
                            <PropertyCard
                                key={property.id}
                                {...property}
                                onClick={() => console.log('Voir les détails:', property.id)}
                            />
                        ))}
                    </div>
                    
                    <div className="text-center">
                        <a 
                            href="/locations" 
                            className="inline-flex items-center gap-2 bg-gradient-to-r from-green-500 to-green-600 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 hover:-translate-y-1 hover:shadow-xl text-lg"
                        >
                            Voir tous nos biens
                            <span>→</span>
                        </a>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section id="contact" className="py-12 lg:py-24 bg-gradient-to-br from-green-50 to-green-100 text-center">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold mb-4 lg:mb-6 text-gray-900">
                        Prêt à commencer votre projet immobilier ?
                    </h2>
                    <p className="text-base lg:text-xl text-gray-600 mb-6 lg:mb-8">
                        Contactez-nous dès aujourd'hui pour une consultation gratuite et personnalisée
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-3 lg:gap-4">
                        <a 
                            href="tel:+221770777727" 
                            className="bg-gradient-to-r from-green-400 to-green-600 text-white px-6 lg:px-8 py-3 lg:py-4 rounded-full font-semibold transition-all duration-300 hover:-translate-y-1 hover:shadow-xl inline-flex items-center justify-center gap-2 text-sm lg:text-base"
                        >
                            Appeler maintenant
                            <span>📞</span>
                        </a>
                        <a 
                            href="mailto:contact@citreimmo.sn" 
                            className="bg-transparent text-gray-700 px-6 lg:px-8 py-3 lg:py-4 border-2 border-gray-700 rounded-full font-semibold transition-all duration-300 hover:bg-gray-700 hover:text-white hover:-translate-y-1 inline-flex items-center justify-center gap-2 text-sm lg:text-base"
                        >
                            Envoyer un email
                            <span>✉️</span>
                        </a>
                    </div>
                </div>
            </section>

            <Footer />
        </>
    );
}
