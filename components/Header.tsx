"use client";

import React from 'react';
import { Phone, Mail, MapPin, Clock, Facebook, Twitter, Youtube, Menu, X, ChevronDown } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const Header = () => {
    const pathname = usePathname();
    const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

    const navLinks = [
        { name: 'Home', href: '/', hasDropdown: false },
        { name: 'About', href: '/about', hasDropdown: false },
        { name: 'Pages', href: '#', hasDropdown: true },
        { name: 'Prices', href: '/prices', hasDropdown: false },
        { name: 'Blog', href: '/blog', hasDropdown: true },
        { name: 'Contact', href: '/contact', hasDropdown: false },
    ];

    return (
        <header className="w-full font-manrope">
            {/* Top Bar - Hidden on tablet/mobile */}
            <div className="hidden lg:block bg-black text-white text-[13px]">
                <div className="max-w-[1200px] mx-auto px-4 flex justify-between items-center h-12">
                    <div className="flex items-center gap-8">
                        <div className="flex items-center gap-2">
                            <Mail size={14} className="text-white" />
                            <span>info@mail.com</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <MapPin size={14} className="text-white" />
                            <span>234 Main Road , NY</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Clock size={14} className="text-white" />
                            <span>Mon- Fry 09 - 18</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-8">
                        <div className="flex items-center gap-6 text-white">
                            <Link href="#" className="hover:text-primary-red transition-colors">Term and Conditions</Link>
                            <Link href="#" className="hover:text-primary-red transition-colors">TimeTable</Link>
                            <Link href="#" className="hover:text-primary-red transition-colors">Services</Link>
                        </div>
                        <div className="flex items-center gap-2">
                            <Link href="#" className="bg-[#ea1b25] text-white p-1.5 rounded-full hover:bg-white/80 transition-colors">
                                <Facebook size={12} className="fill-current" />
                            </Link>
                            <Link href="#" className="bg-[#ea1b25] text-white p-1.5 rounded-full hover:bg-white/80 transition-colors">
                                <Twitter size={12} className="fill-current" />
                            </Link>
                            <Link href="#" className="bg-[#ea1b25] text-white p-1.5 rounded-full hover:bg-white/80 transition-colors">
                                <Youtube size={12} className="fill-current" />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Navigation */}
            <div className="relative border-b shadow-sm lg:shadow-none lg:border-none">
                {/* Background color trick for desktop */}
                <div className="hidden lg:flex absolute inset-0 pointer-events-none">
                    <div className="flex-1 bg-white"></div>
                    <div className="flex-1 max-w-[34%] bg-[#ea1b25]"></div>
                </div>

                <div className="relative max-w-[1200px] mx-auto px-4 lg:py-0 py-4 flex justify-between items-stretch">

                    {/* Left Side: Logo + Nav */}
                    <div className="flex items-center flex-1 bg-white pr-4">
                        <Link href="/" className="flex items-center mr-auto lg:mr-10">
                            <div className="text-[28px] font-extrabold tracking-tight py-4">
                                <span className="text-black">NORTHWOOD</span>
                            </div>
                        </Link>

                        {/* Desktop Navigation */}
                        <nav className="hidden lg:flex items-center ml-auto">
                            {navLinks.map((link) => {
                                const isActive = pathname === link.href || (pathname === '/' && link.href === '/');
                                return (
                                    <Link
                                        key={link.name}
                                        href={link.href}
                                        className={`h-[100px] flex items-center px-4 text-[15px] font-bold transition-all ${isActive
                                            ? 'text-[#ea1b25]'
                                            : 'text-black hover:text-[#ea1b25]'
                                            }`}
                                    >
                                        {link.name}
                                        {link.hasDropdown && <ChevronDown size={14} className="ml-1" />}
                                    </Link>
                                );
                            })}
                        </nav>
                    </div>

                    {/* Right Side: Red Background Action Area */}
                    <div className="hidden lg:flex items-center pl-10 pr-4 bg-[#ea1b25]">
                        <div className="flex items-center gap-8">
                            <Link href="/contact">
                                <button className="bg-[#07297e] text-white px-8 py-3.5 font-bold text-[14px] hover:bg-black transition-colors">
                                    Reserve
                                </button>
                            </Link>
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-[#07297e] flex items-center justify-center text-white">
                                    <Phone size={16} className="fill-current" />
                                </div>
                                <div className="flex flex-col text-white">
                                    <span className="text-[13px] leading-tight">Call Us</span>
                                    <a href="tel:+123358736" className="font-bold text-[15px] leading-tight">
                                        + 1 233 587 36
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="lg:hidden p-2 text-black bg-white z-10"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
            </div>

            {/* Mobile Navigation Dropdown */}
            {mobileMenuOpen && (
                <div className="lg:hidden bg-white border-b absolute w-full z-40 shadow-xl">
                    <div className="px-4 py-2 space-y-1">
                        {navLinks.map((link) => {
                            const isActive = pathname === link.href;
                            return (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className={`flex justify-between items-center py-3 border-b border-gray-100 text-[15px] font-bold ${isActive ? 'text-[#ea1b25]' : 'text-black'
                                        }`}
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    {link.name}
                                    {link.hasDropdown && <ChevronDown size={14} />}
                                </Link>
                            );
                        })}
                        <div className="pt-6 pb-8 space-y-4">
                            <Link href="/contact">
                                <button className="w-full bg-[#07297e] text-white py-4 font-bold text-[14px]">
                                    Reserve
                                </button>
                            </Link>
                        </div>
                    </div>
                </div>
            )}
        </header>
    );
};

export default Header;
