'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';

interface NavLink {
    href: string;
    label: string;
}

interface NavbarProps {
    siteName: string;
    logo: string;
    navLinks: NavLink[];
}

export default function Navbar({ siteName, logo, navLinks }: NavbarProps) {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileOpen, setIsMobileOpen] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
                ? 'bg-white/95 backdrop-blur-md shadow-lg'
                : 'bg-transparent'
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16 lg:h-20">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-3 group">
                        <div className="w-16 h-16 lg:w-40 lg:h-16 flex items-center justify-center transition-all duration-300 group-hover:scale-105 relative -mt-1 lg:-mt-2">
                            <Image 
                                src={isScrolled ? "/Logo_simple.png" : "/logo_white_trans.png"} 
                                alt="RR Enterprise Logo" 
                                fill 
                                className={`object-contain transition-transform duration-300 ${isScrolled ? 'scale-125' : 'scale-100'}`} 
                            />
                        </div>
                        <div className="hidden sm:block">


                        </div>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center gap-1 lg:gap-2">
                        {navLinks.map((link) => {
                            const isActive = pathname === link.href;
                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${isActive
                                        ? 'bg-primary text-white shadow-md'
                                        : isScrolled
                                            ? 'text-secondary hover:text-primary hover:bg-red-50'
                                            : 'text-white hover:bg-white/20'
                                        }`}
                                >
                                    {link.label}
                                </Link>
                            );
                        })}
                        <Link
                            href="/products"
                            className="ml-2 px-5 py-2 bg-primary text-white rounded-full text-sm font-semibold hover:bg-primary-dark transition-all duration-200 shadow-md hover:shadow-lg hover:scale-105"
                        >
                            Enquire Now
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden p-2 rounded-lg"
                        onClick={() => setIsMobileOpen(!isMobileOpen)}
                        aria-label="Toggle menu"
                    >
                        <div className="relative w-6 h-5 flex flex-col justify-between">
                            <span
                                className={`block h-0.5 w-full rounded transition-all duration-300 ${isScrolled ? 'bg-secondary' : 'bg-white'
                                    } ${isMobileOpen ? 'rotate-45 translate-y-2.5' : ''}`}
                            />
                            <span
                                className={`block h-0.5 w-full rounded transition-all duration-300 ${isScrolled ? 'bg-secondary' : 'bg-white'
                                    } ${isMobileOpen ? 'opacity-0' : ''}`}
                            />
                            <span
                                className={`block h-0.5 w-full rounded transition-all duration-300 ${isScrolled ? 'bg-secondary' : 'bg-white'
                                    } ${isMobileOpen ? '-rotate-45 -translate-y-2.5' : ''}`}
                            />
                        </div>
                    </button>
                </div>

                {/* Mobile Menu */}
                {isMobileOpen && (
                    <div className="md:hidden bg-white rounded-2xl shadow-xl mb-4 overflow-hidden border border-gray-100">
                        <div className="flex flex-col p-4 gap-1">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setIsMobileOpen(false)}
                                    className="px-4 py-3 rounded-xl text-sm font-medium text-secondary hover:bg-red-50 hover:text-primary transition-colors"
                                >
                                    {link.label}
                                </Link>
                            ))}
                            <Link
                                href="/products"
                                onClick={() => setIsMobileOpen(false)}
                                className="mt-2 px-4 py-3 bg-primary text-white rounded-xl text-sm font-semibold text-center hover:bg-primary-dark transition-colors"
                            >
                                Enquire Now
                            </Link>
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
}
