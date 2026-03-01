"use client";

import React from 'react';
import Link from 'next/link';
import { MapPin, Mail, Phone, Clock, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-[#0B1A28] text-white font-manrope pt-20 pb-10">
            <div className="max-w-[1200px] mx-auto px-4">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

                    {/* Column 1: About/Logo */}
                    <div>
                        <div className="text-3xl font-bold tracking-tight mb-6">
                            <span className="text-white">NORTHWOOD</span>
                        </div>
                        <p className="text-white/70 text-[15px] leading-[1.8] mb-8">
                            Empowering your journey with expert guidance. We simplify complex processes, ensuring a smooth path to your destination.
                        </p>
                        <div className="flex gap-3">
                            <a href="#" className="bg-white/5 p-2.5 rounded-full hover:bg-primary-red transition-colors text-white">
                                <Facebook size={16} />
                            </a>
                            <a href="#" className="bg-white/5 p-2.5 rounded-full hover:bg-primary-red transition-colors text-white">
                                <Twitter size={16} />
                            </a>
                            <a href="#" className="bg-white/5 p-2.5 rounded-full hover:bg-primary-red transition-colors text-white">
                                <Linkedin size={16} />
                            </a>
                            <a href="#" className="bg-white/5 p-2.5 rounded-full hover:bg-primary-red transition-colors text-white">
                                <Instagram size={16} />
                            </a>
                        </div>
                    </div>

                    {/* Column 2: Quick Links */}
                    <div>
                        <h4 className="text-[20px] font-bold mb-6 text-white">Quick Links</h4>
                        <ul className="space-y-4">
                            {['Home', 'About Us', 'Services', 'Pricing', 'Contact'].map((link) => (
                                <li key={link}>
                                    <Link href="#" className="text-white/70 hover:text-primary-red transition-colors text-[15px] flex items-center gap-2">
                                        <span className="text-primary-red text-xs">▸</span>
                                        {link}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 3: Services */}
                    <div>
                        <h4 className="text-[20px] font-bold mb-6 text-white">Services</h4>
                        <ul className="space-y-4">
                            {['Business Visa', 'Student Visa', 'Family Visa', 'Travel Visa', 'Work Visa'].map((service) => (
                                <li key={service}>
                                    <Link href="#" className="text-white/70 hover:text-primary-red transition-colors text-[15px] flex items-center gap-2">
                                        <span className="text-primary-red text-xs">▸</span>
                                        {service}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 4: Contact */}
                    <div>
                        <h4 className="text-[20px] font-bold mb-6 text-white">Get In Touch</h4>
                        <ul className="space-y-5">
                            <li className="flex items-start gap-4">
                                <div className="bg-white/5 p-2.5 rounded-full text-primary-red mt-1">
                                    <MapPin size={18} />
                                </div>
                                <span className="text-white/70 text-[15px] leading-[1.6]">
                                    234 Main Line Road,<br /> New York, NY 10001
                                </span>
                            </li>
                            <li className="flex items-center gap-4">
                                <div className="bg-white/5 p-2.5 rounded-full text-primary-red">
                                    <Phone size={18} />
                                </div>
                                <a href="tel:+123456789" className="text-white/70 hover:text-primary-red transition-colors text-[15px]">
                                    +1 234 567 89
                                </a>
                            </li>
                            <li className="flex items-center gap-4">
                                <div className="bg-white/5 p-2.5 rounded-full text-primary-red">
                                    <Mail size={18} />
                                </div>
                                <a href="mailto:info@mail.com" className="text-white/70 hover:text-primary-red transition-colors text-[15px]">
                                    info@mail.com
                                </a>
                            </li>
                        </ul>
                    </div>

                </div>

                {/* Bottom Bar */}
                <div className="border-t border-white/10 pt-8 mt-12 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-white/50 text-[14px]">
                        Copyright © {new Date().getFullYear()} Northwood Solicitors. All rights reserved.
                    </p>
                    <div className="flex gap-6 text-[14px]">
                        <Link href="/privacy" className="text-white/50 hover:text-white transition-colors">
                            Privacy Policy
                        </Link>
                        <Link href="/terms" className="text-white/50 hover:text-white transition-colors">
                            Terms & Conditions
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
