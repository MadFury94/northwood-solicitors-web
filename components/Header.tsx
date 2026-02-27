"use client";

import React from 'react';
import { Phone, Mail, Clock } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

const Header = () => {
    const pathname = usePathname();
    const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

    const navLinks = [
        { name: 'Home', href: '/' },
        { name: 'About Us', href: '/about' },
        { name: 'Services', href: '/services' },
        { name: 'Contact', href: '/contact' },
    ];

    return (
        <header className="w-full font-poppins sticky top-0 z-50 shadow-md">
            {/* Top Bar */}
            <div className="bg-primary-navy text-white py-2.5">
                <div className="max-w-[1200px] mx-auto px-6 flex justify-between items-center text-xs">
                    <div className="flex gap-6">
                        <div className="flex items-center gap-2">
                            <Phone size={13} className="text-primary-gold" />
                            <span className="text-gray-300">+44 XXX XXX XXXX</span>
                        </div>
                        <div className="hidden md:flex items-center gap-2">
                            <Mail size={13} className="text-primary-gold" />
                            <span className="text-gray-300">info@northwoodsolicitors.com</span>
                        </div>
                    </div>
                    <div className="hidden md:flex items-center gap-2">
                        <Clock size={13} className="text-primary-gold" />
                        <span className="text-gray-300">Mon - Fri: 9:00 AM - 6:00 PM</span>
                    </div>
                </div>
            </div>

            {/* Main Navigation */}
            <nav className="bg-white shadow-sm">
                <div className="max-w-[1200px] mx-auto px-6 py-5 flex justify-between items-center">
                    <Link href="/" className="flex items-center">
                        <div className="bg-primary-navy px-6 py-3 rounded">
                            <span className="text-2xl font-bold text-primary-gold tracking-tight">NORTHWOOD</span>
                            <span className="text-xs text-white block tracking-[0.3em] mt-1">SOLICITORS</span>
                        </div>
                    </Link>

                    <div className="hidden lg:flex items-center gap-8 font-semibold text-sm text-primary-navy uppercase">
                        {navLinks.map((link) => {
                            const isActive = pathname === link.href;
                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={`transition-all duration-300 py-4 border-b-2 ${isActive
                                        ? 'text-primary-gold border-primary-gold'
                                        : 'text-primary-navy border-transparent hover:text-primary-gold'
                                        }`}
                                >
                                    {link.name}
                                </Link>
                            );
                        })}
                        <Link href="/contact">
                            <button className="bg-primary-gold text-white px-6 py-3 rounded-full text-xs font-bold hover:bg-primary-navy transition-all shadow-md">
                                FREE CONSULTATION
                            </button>
                        </Link>
                    </div>

                    {/* Mobile Menu Icon */}
                    <button
                        className="lg:hidden p-2 hover:bg-gray-100 rounded transition-colors"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        <div className={`w-6 h-0.5 bg-primary-navy mb-1 transition-all ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></div>
                        <div className={`w-6 h-0.5 bg-primary-navy mb-1 transition-all ${mobileMenuOpen ? 'opacity-0' : ''}`}></div>
                        <div className={`w-6 h-0.5 bg-primary-navy transition-all ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></div>
                    </button>
                </div>

                {/* Mobile Navigation */}
                {mobileMenuOpen && (
                    <div className="lg:hidden border-t border-gray-200 bg-white">
                        <div className="max-w-[1200px] mx-auto px-6 py-4 space-y-2">
                            {navLinks.map((link) => {
                                const isActive = pathname === link.href;
                                return (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        className={`block py-3 text-xs uppercase font-semibold tracking-widest transition-colors ${isActive
                                            ? 'text-primary-gold'
                                            : 'text-primary-navy hover:text-primary-gold'
                                            }`}
                                        onClick={() => setMobileMenuOpen(false)}
                                    >
                                        {link.name}
                                    </Link>
                                );
                            })}
                            <div className="pt-3 border-t border-gray-200">
                                <Link href="/contact">
                                    <button className="w-full bg-primary-gold text-white py-3 rounded text-xs font-bold uppercase tracking-widest hover:bg-primary-navy transition-all">
                                        Free Consultation
                                    </button>
                                </Link>
                            </div>
                        </div>
                    </div>
                )}
            </nav>
        </header>
    );
};

export default Header;
