"use client";

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Phone, Mail, MapPin, Clock, Facebook, Twitter, Linkedin } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-primary-navy text-white">
            <div className="max-w-[1200px] mx-auto px-6 py-16">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* About */}
                    <div>
                        <Image
                            src="/logo-white.png"
                            alt="Northwood Solicitors"
                            width={180}
                            height={60}
                            className="h-12 w-auto mb-6"
                        />
                        <p className="text-gray-300 text-sm leading-relaxed mb-6">
                            Providing expert legal services with integrity, professionalism, and dedication to our clients for over 25 years.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-primary-gold transition-colors">
                                <Facebook size={18} />
                            </a>
                            <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-primary-gold transition-colors">
                                <Twitter size={18} />
                            </a>
                            <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-primary-gold transition-colors">
                                <Linkedin size={18} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-bold mb-6 text-primary-gold">Quick Links</h3>
                        <ul className="space-y-3">
                            {['Home', 'About Us', 'Services', 'Contact'].map((link) => (
                                <li key={link}>
                                    <Link href={`/${link.toLowerCase().replace(' ', '-')}`} className="text-gray-300 hover:text-primary-gold transition-colors text-sm">
                                        {link}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h3 className="text-lg font-bold mb-6 text-primary-gold">Our Services</h3>
                        <ul className="space-y-3">
                            {['Criminal Law', 'Family Law', 'Property Law', 'Employment Law', 'Civil Litigation', 'Business Law'].map((service) => (
                                <li key={service}>
                                    <Link href="/services" className="text-gray-300 hover:text-primary-gold transition-colors text-sm">
                                        {service}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="text-lg font-bold mb-6 text-primary-gold">Contact Us</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <MapPin size={18} className="text-primary-gold flex-shrink-0 mt-1" />
                                <span className="text-gray-300 text-sm">
                                    123 Legal Street<br />
                                    London, UK
                                </span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone size={18} className="text-primary-gold flex-shrink-0" />
                                <a href="tel:+44XXXXXXXXX" className="text-gray-300 hover:text-primary-gold transition-colors text-sm">
                                    +44 XXX XXX XXXX
                                </a>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail size={18} className="text-primary-gold flex-shrink-0" />
                                <a href="mailto:info@northwoodsolicitors.com" className="text-gray-300 hover:text-primary-gold transition-colors text-sm">
                                    info@northwoodsolicitors.com
                                </a>
                            </li>
                            <li className="flex items-start gap-3">
                                <Clock size={18} className="text-primary-gold flex-shrink-0 mt-1" />
                                <span className="text-gray-300 text-sm">
                                    Mon - Fri: 9:00 AM - 6:00 PM<br />
                                    Sat: 10:00 AM - 2:00 PM
                                </span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-400 text-sm">
                        © {new Date().getFullYear()} Northwood Solicitors. All rights reserved.
                    </p>
                    <div className="flex gap-6 text-sm">
                        <Link href="/privacy" className="text-gray-400 hover:text-primary-gold transition-colors">
                            Privacy Policy
                        </Link>
                        <Link href="/terms" className="text-gray-400 hover:text-primary-gold transition-colors">
                            Terms of Service
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
