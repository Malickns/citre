import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

export function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navItems = [
        { href: '/', label: 'Accueil' },
        { href: '/locations', label: 'Locations' },
        { href: '/ventes', label: 'Ventes' },
        { href: '#hotels', label: 'Hôtels' },
        { href: '/apropos', label: 'À propos' },
    ];

    return (
        <nav className={cn(
            "fixed top-0 w-full z-50 transition-all duration-300",
            isScrolled 
                ? "bg-white/98 backdrop-blur-xl shadow-lg border-b border-white/20" 
                : "bg-white/95 backdrop-blur-xl border-b border-white/20"
        )}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 lg:py-4 flex justify-between items-center">
                {/* Logo */}
                <a href="#" className="flex items-center text-xl lg:text-2xl font-bold text-green-500">
                    <span className="mr-2 text-2xl lg:text-3xl">🏠</span>
                    CITRE
                </a>

                {/* Desktop Navigation */}
                <ul className="hidden lg:flex items-center gap-6 xl:gap-8">
                    {navItems.map((item) => (
                        <li key={item.href}>
                            <a 
                                href={item.href}
                                className="text-gray-700 font-medium transition-all duration-300 relative hover:text-green-500 text-sm xl:text-base"
                            >
                                {item.label}
                                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-green-500 transition-all duration-300 group-hover:w-full"></span>
                            </a>
                        </li>
                    ))}
                </ul>

                {/* Contact Button */}
                <a 
                    href="#contact" 
                    className="hidden lg:inline-flex bg-gradient-to-r from-green-400 to-green-600 text-white px-4 lg:px-6 py-2 lg:py-3 rounded-full font-semibold transition-all duration-300 hover:-translate-y-1 hover:shadow-xl text-sm lg:text-base"
                >
                    Nous Contacter
                </a>

                {/* Mobile Menu Button */}
                <button
                    className="lg:hidden flex flex-col p-2 cursor-pointer"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    <span className={cn(
                        "w-6 h-0.5 bg-gray-700 mb-1.5 transition-all duration-300",
                        isMobileMenuOpen && "rotate-45 translate-y-2"
                    )}></span>
                    <span className={cn(
                        "w-6 h-0.5 bg-gray-700 mb-1.5 transition-all duration-300",
                        isMobileMenuOpen && "opacity-0"
                    )}></span>
                    <span className={cn(
                        "w-6 h-0.5 bg-gray-700 transition-all duration-300",
                        isMobileMenuOpen && "-rotate-45 -translate-y-2"
                    )}></span>
                </button>
            </div>

            {/* Mobile Menu */}
            <div className={cn(
                "lg:hidden fixed top-full left-0 w-full bg-white/98 backdrop-blur-xl transition-all duration-300",
                isMobileMenuOpen ? "translate-y-0" : "-translate-y-full"
            )}>
                <ul className="flex flex-col items-center py-6 gap-4">
                    {navItems.map((item) => (
                        <li key={item.href} className="w-full text-center">
                            <a 
                                href={item.href}
                                className="block py-3 text-gray-700 font-medium transition-all duration-300 hover:text-green-500 border-b border-green-100 text-base"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                {item.label}
                            </a>
                        </li>
                    ))}
                    <li className="w-full text-center pt-4">
                        <a 
                            href="#contact"
                            className="inline-block bg-gradient-to-r from-green-400 to-green-600 text-white px-6 py-3 rounded-full font-semibold transition-all duration-300 text-sm"
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            Nous Contacter
                        </a>
                    </li>
                </ul>
            </div>
        </nav>
    );
}
