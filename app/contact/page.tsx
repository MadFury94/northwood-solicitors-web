"use client";

import React from 'react';
import Image from 'next/image';
import { Phone, Mail, MapPin, Clock, Send } from 'lucide-react';

export default function ContactPage() {
    const [formData, setFormData] = React.useState({
        name: '',
        email: '',
        phone: '',
        service: '',
        message: ''
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log('Form submitted:', formData);
        alert('Thank you for your inquiry. We will contact you shortly.');
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <main>
            {/* Hero */}
            <section className="relative h-[400px] flex items-center">
                <div className="absolute inset-0">
                    <Image src="/contact-hero.jpg" alt="Contact Us" fill className="object-cover" />
                    <div className="absolute inset-0 bg-primary-navy/80"></div>
                </div>
                <div className="max-w-[1200px] mx-auto px-6 relative z-10 text-white">
                    <h1 className="text-5xl md:text-6xl font-bold mb-4">Contact Us</h1>
                    <p className="text-xl text-gray-200">Get in touch for expert legal advice</p>
                </div>
            </section>

            {/* Contact Section */}
            <section className="py-24 bg-white">
                <div className="max-w-[1200px] mx-auto px-6">
                    <div className="grid lg:grid-cols-2 gap-16">
                        {/* Contact Form */}
                        <div>
                            <h2 className="text-3xl font-bold text-primary-navy mb-6">Send Us a Message</h2>
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <label className="block text-sm font-semibold text-dark-grey mb-2">Full Name *</label>
                                    <input
                                        type="text"
                                        name="name"
                                        required
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary-gold"
                                        placeholder="John Doe"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-dark-grey mb-2">Email Address *</label>
                                    <input
                                        type="email"
                                        name="email"
                                        required
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary-gold"
                                        placeholder="john@example.com"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-dark-grey mb-2">Phone Number</label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary-gold"
                                        placeholder="+44 XXX XXX XXXX"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-dark-grey mb-2">Service Required *</label>
                                    <select
                                        name="service"
                                        required
                                        value={formData.service}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary-gold"
                                    >
                                        <option value="">Select a service</option>
                                        <option value="criminal">Criminal Law</option>
                                        <option value="family">Family Law</option>
                                        <option value="property">Property Law</option>
                                        <option value="employment">Employment Law</option>
                                        <option value="litigation">Civil Litigation</option>
                                        <option value="business">Business Law</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-dark-grey mb-2">Message *</label>
                                    <textarea
                                        name="message"
                                        required
                                        value={formData.message}
                                        onChange={handleChange}
                                        rows={6}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary-gold resize-none"
                                        placeholder="Tell us about your legal matter..."
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="bg-primary-gold text-white px-8 py-4 rounded-full font-bold uppercase text-sm hover:bg-primary-navy transition-all shadow-lg flex items-center gap-2"
                                >
                                    Send Message
                                    <Send size={18} />
                                </button>
                            </form>
                        </div>

                        {/* Contact Info */}
                        <div>
                            <h2 className="text-3xl font-bold text-primary-navy mb-6">Get In Touch</h2>
                            <p className="text-dark-grey mb-8 leading-relaxed">
                                We're here to help. Contact us today for a free initial consultation with one of our experienced solicitors.
                            </p>

                            <div className="space-y-6 mb-12">
                                <div className="flex items-start gap-4">
                                    <div className="bg-primary-gold/10 p-3 rounded-full">
                                        <MapPin className="text-primary-gold" size={24} />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-primary-navy mb-1">Office Address</h3>
                                        <p className="text-dark-grey text-sm">
                                            123 Legal Street<br />
                                            London, UK<br />
                                            SW1A 1AA
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="bg-primary-gold/10 p-3 rounded-full">
                                        <Phone className="text-primary-gold" size={24} />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-primary-navy mb-1">Phone</h3>
                                        <a href="tel:+44XXXXXXXXX" className="text-dark-grey text-sm hover:text-primary-gold transition-colors">
                                            +44 XXX XXX XXXX
                                        </a>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="bg-primary-gold/10 p-3 rounded-full">
                                        <Mail className="text-primary-gold" size={24} />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-primary-navy mb-1">Email</h3>
                                        <a href="mailto:info@northwoodsolicitors.com" className="text-dark-grey text-sm hover:text-primary-gold transition-colors">
                                            info@northwoodsolicitors.com
                                        </a>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="bg-primary-gold/10 p-3 rounded-full">
                                        <Clock className="text-primary-gold" size={24} />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-primary-navy mb-1">Office Hours</h3>
                                        <p className="text-dark-grey text-sm">
                                            Monday - Friday: 9:00 AM - 6:00 PM<br />
                                            Saturday: 10:00 AM - 2:00 PM<br />
                                            Sunday: Closed
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Map Placeholder */}
                            <div className="relative h-[300px] bg-gray-200 rounded-lg overflow-hidden">
                                <Image
                                    src="/map-placeholder.jpg"
                                    alt="Office Location"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
