import { useState, useEffect } from 'react';
import { Head } from '@inertiajs/react';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { useCounter } from '@/hooks/use-counter';

export default function APropos() {
    const [activeSection, setActiveSection] = useState('histoire');
    const { count: experienceYears, ref: experienceRef } = useCounter({ end: 5, duration: 2000 });
    const { count: propertiesManaged, ref: propertiesRef } = useCounter({ end: 500, duration: 2000 });
    const { count: satisfiedClients, ref: clientsRef } = useCounter({ end: 1200, duration: 2000 });
    const { count: teamMembers, ref: teamRef } = useCounter({ end: 15, duration: 2000 });

    const values = [
        {
            icon: '🤝',
            title: 'Confiance',
            description: 'Nous construisons des relations durables basées sur la transparence et l\'honnêteté.'
        },
        {
            icon: '💎',
            title: 'Excellence',
            description: 'Nous visons l\'excellence dans chaque service et chaque interaction avec nos clients.'
        },
        {
            icon: '🌍',
            title: 'Innovation',
            description: 'Nous adoptons les dernières technologies pour révolutionner l\'immobilier au Sénégal.'
        },
        {
            icon: '❤️',
            title: 'Engagement',
            description: 'Nous nous engageons pleinement pour la réussite de nos clients et de notre communauté.'
        }
    ];

    const milestones = [
        {
            year: '2019',
            title: 'Naissance de CITRE',
            description: 'Cheikh Ibrahima Thiam fonde CITRE IMMO avec une vision claire : révolutionner l\'immobilier au Sénégal.'
        },
        {
            year: '2020',
            title: 'Premiers succès',
            description: 'Première année réussie avec 50 biens gérés et une clientèle satisfaite qui recommande nos services.'
        },
        {
            year: '2021',
            title: 'Expansion',
            description: 'Ouverture de nouveaux bureaux et développement de services de gestion locative innovants.'
        },
        {
            year: '2022',
            title: 'Innovation digitale',
            description: 'Lancement de notre plateforme web moderne pour une expérience client optimale.'
        },
        {
            year: '2023',
            title: 'Leadership',
            description: 'CITRE devient une référence dans l\'immobilier sénégalais avec plus de 500 biens gérés.'
        },
        {
            year: '2024',
            title: 'Vision 2030',
            description: 'Préparation de l\'expansion régionale et développement de nouveaux services innovants.'
        }
    ];

    const team = [
        {
            name: 'Cheikh Ibrahima Thiam',
            role: 'Fondateur & CEO',
            image: '/images/hero.png',
            description: 'Jeune entrepreneur visionnaire, Cheikh Ibrahima Thiam a transformé sa passion pour l\'immobilier en une entreprise florissante. Sa vision : démocratiser l\'accès à l\'immobilier de qualité au Sénégal.',
            phone: '+221 77 077 77 27'
        },
        {
            name: 'Fatou Diallo',
            role: 'Directrice Commerciale',
            image: '/images/hero.png',
            description: 'Experte en relations client, Fatou assure la satisfaction de nos clients et le développement de nos partenariats.',
            phone: '+221 77 XXX XX XX'
        },
        {
            name: 'Moussa Sall',
            role: 'Responsable Technique',
            image: '/images/hero.png',
            description: 'Spécialiste en gestion immobilière, Moussa supervise la maintenance et l\'optimisation de nos biens.',
            phone: '+221 77 XXX XX XX'
        }
    ];

    return (
        <>
            <Head title="À propos - CITRE IMMO" />
            
            <Navbar />

            {/* Hero Section */}
            <section className="pt-20 pb-12 bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 relative overflow-hidden">
                {/* Background Elements */}
                <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-br from-green-200/20 to-blue-200/20 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-1/4 h-full bg-gradient-to-tr from-purple-200/20 to-pink-200/20 rounded-full blur-3xl"></div>
                
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center">
                        <div className="inline-flex items-center bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
                            <span className="mr-2">✨</span>
                            Notre Histoire
                        </div>
                        
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-gray-900 via-green-600 to-blue-600 bg-clip-text text-transparent">
                            L'Histoire de CITRE IMMO
                        </h1>
                        
                        <p className="text-xl lg:text-2xl text-gray-600 max-w-4xl mx-auto mb-8 leading-relaxed">
                            Découvrez l'incroyable parcours de Cheikh Ibrahima Thiam, 
                            jeune entrepreneur sénégalais qui révolutionne l'immobilier 
                            au Sénégal avec passion et innovation.
                        </p>
                        
                        {/* Stats */}
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
                            <div ref={experienceRef} className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
                                <div className="text-3xl font-bold text-green-600 mb-2">{experienceYears}+</div>
                                <div className="text-sm text-gray-600">Années d'expérience</div>
                            </div>
                            <div ref={propertiesRef} className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
                                <div className="text-3xl font-bold text-blue-600 mb-2">{propertiesManaged}+</div>
                                <div className="text-sm text-gray-600">Biens gérés</div>
                            </div>
                            <div ref={clientsRef} className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
                                <div className="text-3xl font-bold text-purple-600 mb-2">{satisfiedClients}+</div>
                                <div className="text-sm text-gray-600">Clients satisfaits</div>
                            </div>
                            <div ref={teamRef} className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
                                <div className="text-3xl font-bold text-orange-600 mb-2">{teamMembers}+</div>
                                <div className="text-sm text-gray-600">Membres d'équipe</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Navigation Tabs */}
            <section className="py-8 bg-white border-b">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-wrap justify-center gap-4">
                        {[
                            { id: 'histoire', label: 'Notre Histoire', icon: '📖' },
                            { id: 'fondateur', label: 'Le Fondateur', icon: '👨‍💼' },
                            { id: 'valeurs', label: 'Nos Valeurs', icon: '💎' },
                            { id: 'equipe', label: 'Notre Équipe', icon: '👥' },
                            { id: 'mission', label: 'Notre Mission', icon: '🎯' }
                        ].map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveSection(tab.id)}
                                className={`flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                                    activeSection === tab.id
                                        ? 'bg-green-500 text-white shadow-lg'
                                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                }`}
                            >
                                <span>{tab.icon}</span>
                                <span>{tab.label}</span>
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Content Sections */}
            <div className="py-16 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    
                    {/* Notre Histoire */}
                    {activeSection === 'histoire' && (
                        <div className="animate-fadeInUp">
                            <div className="text-center mb-16">
                                <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                                    Une Success Story Sénégalaise
                                </h2>
                                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                                    Découvrez comment CITRE IMMO est devenu un acteur majeur 
                                    de l'immobilier au Sénégal en seulement quelques années.
                                </p>
                            </div>
                            
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                                <div className="space-y-8">
                                    <div className="bg-white p-8 rounded-2xl shadow-lg">
                                        <h3 className="text-2xl font-bold text-gray-900 mb-4">
                                            La Vision Initiale
                                        </h3>
                                        <p className="text-gray-600 leading-relaxed">
                                            En 2019, Cheikh Ibrahima Thiam, jeune entrepreneur sénégalais, 
                                            identifie un besoin crucial dans le marché immobilier local : 
                                            manque de confiance, transparence limitée, et services peu innovants. 
                                            Il décide alors de créer CITRE IMMO avec une mission claire : 
                                            révolutionner l'expérience immobilière au Sénégal.
                                        </p>
                                    </div>
                                    
                                    <div className="bg-white p-8 rounded-2xl shadow-lg">
                                        <h3 className="text-2xl font-bold text-gray-900 mb-4">
                                            L'Innovation au Cœur
                                        </h3>
                                        <p className="text-gray-600 leading-relaxed">
                                            CITRE IMMO se distingue par son approche innovante, 
                                            combinant expertise locale et technologies modernes. 
                                            Notre plateforme digitale offre une expérience client 
                                            exceptionnelle, tout en maintenant la chaleur humaine 
                                            qui caractérise le Sénégal.
                                        </p>
                                    </div>
                                </div>
                                
                                <div className="space-y-6">
                                    {milestones.map((milestone, index) => (
                                        <div 
                                            key={index}
                                            className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-green-500"
                                        >
                                            <div className="flex items-start gap-4">
                                                <div className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-sm font-bold">
                                                    {milestone.year}
                                                </div>
                                                <div>
                                                    <h4 className="font-bold text-gray-900 mb-2">
                                                        {milestone.title}
                                                    </h4>
                                                    <p className="text-gray-600 text-sm">
                                                        {milestone.description}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Le Fondateur */}
                    {activeSection === 'fondateur' && (
                        <div className="animate-fadeInUp">
                            <div className="text-center mb-16">
                                <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                                    Cheikh Ibrahima Thiam
                                </h2>
                                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                                    Découvrez le parcours inspirant du jeune entrepreneur 
                                    qui révolutionne l'immobilier au Sénégal.
                                </p>
                            </div>
                            
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                                <div className="relative">
                                    <div className="bg-gradient-to-br from-green-400 to-blue-500 p-1 rounded-2xl">
                                        <img 
                                            src="/images/hero.png" 
                                            alt="Cheikh Ibrahima Thiam" 
                                            className="w-full h-96 object-cover rounded-2xl"
                                        />
                                    </div>
                                    <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-xl shadow-lg">
                                        <div className="text-center">
                                            <div className="text-2xl font-bold text-green-600">CEO</div>
                                            <div className="text-sm text-gray-600">Fondateur</div>
                                        </div>
                                    </div>
                                </div>
                                
                                <div className="space-y-6">
                                    <div className="bg-white p-8 rounded-2xl shadow-lg">
                                        <h3 className="text-2xl font-bold text-gray-900 mb-4">
                                            Un Visionnaire Passionné
                                        </h3>
                                        <p className="text-gray-600 leading-relaxed mb-6">
                                            Cheikh Ibrahima Thiam est un jeune entrepreneur sénégalais 
                                            dont la passion pour l'immobilier et l'innovation l'a conduit 
                                            à créer CITRE IMMO. Son parcours est marqué par une vision 
                                            claire : démocratiser l'accès à l'immobilier de qualité au Sénégal.
                                        </p>
                                        <p className="text-gray-600 leading-relaxed">
                                            Avec plus de 5 ans d'expérience dans le secteur, 
                                            Cheikh a développé une expertise unique combinant 
                                            connaissance du marché local et approche moderne 
                                            de la gestion immobilière.
                                        </p>
                                    </div>
                                    
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div className="bg-green-50 p-4 rounded-xl">
                                            <div className="text-2xl mb-2">🎯</div>
                                            <h4 className="font-semibold text-gray-900 mb-1">Vision</h4>
                                            <p className="text-sm text-gray-600">
                                                Révolutionner l'immobilier au Sénégal
                                            </p>
                                        </div>
                                        <div className="bg-blue-50 p-4 rounded-xl">
                                            <div className="text-2xl mb-2">💡</div>
                                            <h4 className="font-semibold text-gray-900 mb-1">Innovation</h4>
                                            <p className="text-sm text-gray-600">
                                                Technologies modernes et approche humaine
                                            </p>
                                        </div>
                                    </div>
                                    
                                    <div className="bg-gradient-to-r from-green-500 to-blue-500 p-6 rounded-xl text-white">
                                        <h4 className="font-bold mb-2">Contact Direct</h4>
                                        <p className="text-sm opacity-90 mb-3">
                                            Cheikh Ibrahima Thiam est toujours disponible 
                                            pour discuter de vos projets immobiliers.
                                        </p>
                                        <a 
                                            href="tel:+221770777727"
                                            className="inline-flex items-center gap-2 bg-white text-green-600 px-4 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                                        >
                                            📞 +221 77 077 77 27
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Nos Valeurs */}
                    {activeSection === 'valeurs' && (
                        <div className="animate-fadeInUp">
                            <div className="text-center mb-16">
                                <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                                    Nos Valeurs Fondamentales
                                </h2>
                                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                                    Les principes qui guident chacune de nos actions 
                                    et définissent notre culture d'entreprise.
                                </p>
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                {values.map((value, index) => (
                                    <div 
                                        key={index}
                                        className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
                                    >
                                        <div className="text-4xl mb-4">{value.icon}</div>
                                        <h3 className="text-2xl font-bold text-gray-900 mb-4">
                                            {value.title}
                                        </h3>
                                        <p className="text-gray-600 leading-relaxed">
                                            {value.description}
                                        </p>
                                    </div>
                                ))}
                            </div>
                            
                            <div className="mt-16 bg-gradient-to-r from-green-500 to-blue-500 p-8 rounded-2xl text-white text-center">
                                <h3 className="text-2xl font-bold mb-4">
                                    Notre Engagement envers le Sénégal
                                </h3>
                                <p className="text-lg opacity-90 max-w-3xl mx-auto">
                                    Nous nous engageons à contribuer au développement économique 
                                    du Sénégal en créant des opportunités d'investissement 
                                    et en soutenant la croissance du secteur immobilier local.
                                </p>
                            </div>
                        </div>
                    )}

                    {/* Notre Équipe */}
                    {activeSection === 'equipe' && (
                        <div className="animate-fadeInUp">
                            <div className="text-center mb-16">
                                <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                                    Notre Équipe Passionnée
                                </h2>
                                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                                    Une équipe de professionnels dévoués qui partagent 
                                    la vision de Cheikh Ibrahima Thiam.
                                </p>
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {team.map((member, index) => (
                                    <div 
                                        key={index}
                                        className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
                                    >
                                        <div className="relative">
                                            <img 
                                                src={member.image} 
                                                alt={member.name} 
                                                className="w-full h-64 object-cover"
                                            />
                                            <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                                                {member.role}
                                            </div>
                                        </div>
                                        <div className="p-6">
                                            <h3 className="text-xl font-bold text-gray-900 mb-2">
                                                {member.name}
                                            </h3>
                                            <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                                                {member.description}
                                            </p>
                                            <a 
                                                href={`tel:${member.phone}`}
                                                className="inline-flex items-center gap-2 text-green-600 font-semibold hover:text-green-700 transition-colors"
                                            >
                                                📞 {member.phone}
                                            </a>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Notre Mission */}
                    {activeSection === 'mission' && (
                        <div className="animate-fadeInUp">
                            <div className="text-center mb-16">
                                <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                                    Notre Mission & Vision
                                </h2>
                                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                                    Découvrez ce qui nous motive chaque jour et 
                                    notre vision pour l'avenir de l'immobilier au Sénégal.
                                </p>
                            </div>
                            
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                                <div className="bg-gradient-to-br from-green-500 to-green-600 p-8 rounded-2xl text-white">
                                    <div className="text-4xl mb-4">🎯</div>
                                    <h3 className="text-2xl font-bold mb-4">Notre Mission</h3>
                                    <p className="text-lg opacity-90 leading-relaxed">
                                        Révolutionner l'expérience immobilière au Sénégal en offrant 
                                        des services innovants, transparents et accessibles. 
                                        Nous nous engageons à créer de la valeur pour nos clients, 
                                        nos partenaires et notre communauté.
                                    </p>
                                </div>
                                
                                <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-8 rounded-2xl text-white">
                                    <div className="text-4xl mb-4">🔮</div>
                                    <h3 className="text-2xl font-bold mb-4">Notre Vision</h3>
                                    <p className="text-lg opacity-90 leading-relaxed">
                                        Devenir le leader incontesté de l'immobilier au Sénégal 
                                        et en Afrique de l'Ouest, en créant un écosystème 
                                        immobilier moderne, inclusif et durable qui profite 
                                        à tous les acteurs du marché.
                                    </p>
                                </div>
                            </div>
                            
                            <div className="mt-12 bg-white p-8 rounded-2xl shadow-lg">
                                <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
                                    Nos Objectifs 2030
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    <div className="text-center">
                                        <div className="text-3xl font-bold text-green-600 mb-2">10,000+</div>
                                        <div className="text-gray-600">Biens gérés</div>
                                    </div>
                                    <div className="text-center">
                                        <div className="text-3xl font-bold text-blue-600 mb-2">50,000+</div>
                                        <div className="text-gray-600">Clients satisfaits</div>
                                    </div>
                                    <div className="text-center">
                                        <div className="text-3xl font-bold text-purple-600 mb-2">15</div>
                                        <div className="text-gray-600">Pays d'expansion</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* CTA Section */}
            <section className="py-16 bg-gradient-to-r from-green-500 to-blue-600 text-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl lg:text-4xl font-bold mb-4">
                        Prêt à rejoindre l'aventure CITRE ?
                    </h2>
                    <p className="text-xl mb-8 opacity-90">
                        Contactez Cheikh Ibrahima Thiam directement pour discuter 
                        de vos projets immobiliers et découvrir nos services.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                        <a 
                            href="tel:+221770777727" 
                            className="bg-white text-green-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors"
                        >
                            📞 Appeler Cheikh Ibrahima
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
