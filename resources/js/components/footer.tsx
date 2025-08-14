import { cn } from '@/lib/utils';

export function Footer() {
    const currentYear = new Date().getFullYear();

    const quickLinks = [
        { label: 'Accueil', href: '/' },
        { label: 'Locations', href: '/locations' },
        { label: 'Ventes', href: '/ventes' },
        { label: 'Réservations hôtels', href: '#hotels' },
        { label: 'À propos', href: '/apropos' }
    ];

    const services = [
        'Location de biens',
        'Achat & Vente',
        'Réservation hôtels',
        'Conseil immobilier',
        'Estimation gratuite',
        'Accompagnement personnalisé'
    ];

    const contactInfo = [
        { icon: '📞', label: '+221 77 077 77 27', href: 'tel:+221770777727' },
        { icon: '✉️', label: 'contact@citreimmo.sn', href: 'mailto:contact@citreimmo.sn' },
        { icon: '📍', label: 'Dakar, Sénégal', href: '#' },
        { icon: '🕒', label: 'Lun-Sam: 8h-18h', href: '#' }
    ];

    const socialLinks = [
        { icon: '📱', label: 'WhatsApp', href: 'https://wa.me/221770777727' },
        { icon: '📘', label: 'Facebook', href: '#' },
        { icon: '📷', label: 'Instagram', href: '#' },
        { icon: '💼', label: 'LinkedIn', href: '#' }
    ];

    return (
        <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-green-900 text-white">
            {/* Main Footer Content */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
                    {/* Company Info */}
                    <div className="lg:col-span-1">
                        <div className="flex items-center mb-6">
                            <span className="mr-3 text-3xl">🏠</span>
                            <h3 className="text-2xl font-bold text-green-400">CITRE IMMO</h3>
                        </div>
                        <p className="text-gray-300 mb-6 leading-relaxed">
                            Votre partenaire de confiance en immobilier au Sénégal. 
                            Nous vous accompagnons dans tous vos projets immobiliers 
                            avec professionnalisme et transparence.
                        </p>
                        <div className="flex space-x-4">
                            {socialLinks.map((social, index) => (
                                <a
                                    key={index}
                                    href={social.href}
                                    className="w-10 h-10 bg-green-600 hover:bg-green-500 rounded-full flex items-center justify-center transition-colors duration-300"
                                    title={social.label}
                                >
                                    <span className="text-lg">{social.icon}</span>
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-semibold mb-6 text-green-400">Liens rapides</h4>
                        <ul className="space-y-3">
                            {quickLinks.map((link, index) => (
                                <li key={index}>
                                    <a
                                        href={link.href}
                                        className="text-gray-300 hover:text-green-400 transition-colors duration-300 flex items-center"
                                    >
                                        <span className="mr-2">→</span>
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="text-lg font-semibold mb-6 text-green-400">Nos services</h4>
                        <ul className="space-y-3">
                            {services.map((service, index) => (
                                <li key={index} className="text-gray-300 flex items-center">
                                    <span className="mr-2 text-green-400">✓</span>
                                    {service}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-lg font-semibold mb-6 text-green-400">Contact</h4>
                        <div className="space-y-4">
                            {contactInfo.map((contact, index) => (
                                <a
                                    key={index}
                                    href={contact.href}
                                    className="flex items-center text-gray-300 hover:text-green-400 transition-colors duration-300"
                                >
                                    <span className="mr-3 text-lg">{contact.icon}</span>
                                    <span className="text-sm">{contact.label}</span>
                                </a>
                            ))}
                        </div>
                        
                        {/* Newsletter Signup */}
                        <div className="mt-6">
                            <h5 className="text-sm font-semibold mb-3 text-green-400">Newsletter</h5>
                            <p className="text-xs text-gray-400 mb-3">
                                Recevez nos dernières offres par email
                            </p>
                            <div className="flex">
                                <input
                                    type="email"
                                    placeholder="Votre email"
                                    className="flex-1 px-3 py-2 bg-gray-700 border border-gray-600 rounded-l-lg text-sm focus:outline-none focus:border-green-400"
                                />
                                <button className="px-4 py-2 bg-green-600 hover:bg-green-500 rounded-r-lg transition-colors duration-300">
                                    <span className="text-sm">📧</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-gray-700">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
                        <div className="text-sm text-gray-400">
                            © {currentYear} CITRE IMMO. Tous droits réservés.
                        </div>
                        <div className="flex space-x-6 text-sm">
                            <a href="#" className="text-gray-400 hover:text-green-400 transition-colors">
                                Politique de confidentialité
                            </a>
                            <a href="#" className="text-gray-400 hover:text-green-400 transition-colors">
                                Conditions d'utilisation
                            </a>
                            <a href="#" className="text-gray-400 hover:text-green-400 transition-colors">
                                Mentions légales
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            {/* Floating Contact Button */}
            <div className="fixed bottom-6 right-6 z-50">
                <a
                    href="https://wa.me/221770777727"
                    className="bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110"
                    title="Nous contacter sur WhatsApp"
                >
                    <span className="text-2xl">💬</span>
                </a>
            </div>
        </footer>
    );
}
