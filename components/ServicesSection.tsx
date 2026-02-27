"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Scale, Users, Home, Briefcase, FileText, Gavel } from 'lucide-react';
import Link from 'next/link';

const services = [
    {
        icon: Gavel,
        title: "Criminal Law",
        description: "Expert defense representation for all criminal matters, from minor offenses to serious charges.",
        link: "/services#criminal"
    },
    {
        icon: Users,
        title: "Family Law",
        description: "Compassionate guidance through divorce, custody, and family disputes with your best interests at heart.",
        link: "/services#family"
    },
    {
        icon: Home,
        title: "Property Law",
        description: "Comprehensive conveyancing and property legal services for buyers, sellers, and landlords.",
        link: "/services#property"
    },
    {
        icon: Briefcase,
        title: "Employment Law",
        description: "Protecting your rights in the workplace, from contracts to unfair dismissal claims.",
        link: "/services#employment"
    },
    {
        icon: FileText,
        title: "Civil Litigation",
        description: "Strong representation in disputes, personal injury claims, and contract disagreements.",
        link: "/services#litigation"
    },
    {
        icon: Scale,
        title: "Business Law",
        description: "Legal support for businesses including contracts, disputes, and commercial transactions.",
        link: "/services#business"
    }
];

const ServicesSection = () => {
    return (
        <section className="py-24 bg-white">
            <div className="max-w-[1200px] mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <span className="inline-block bg-primary-gold/10 text-primary-gold px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase mb-6">
                        Our Practice Areas
                    </span>
                    <h2 className="text-4xl md:text-5xl font-bold text-primary-navy mb-6">
                        Comprehensive Legal Services
                    </h2>
                    <p className="text-dark-grey max-w-2xl mx-auto text-lg">
                        We offer a wide range of legal services tailored to meet your specific needs, delivered with professionalism and care.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all group cursor-pointer border-t-4 border-transparent hover:border-primary-gold"
                        >
                            <Link href={service.link}>
                                <div className="bg-primary-gold/10 w-16 h-16 rounded-full flex items-center justify-center mb-6 group-hover:bg-primary-gold transition-all">
                                    <service.icon className="text-primary-gold group-hover:text-white transition-colors" size={32} />
                                </div>
                                <h3 className="text-xl font-bold text-primary-navy mb-3 group-hover:text-primary-gold transition-colors">
                                    {service.title}
                                </h3>
                                <p className="text-dark-grey text-sm leading-relaxed mb-4">
                                    {service.description}
                                </p>
                                <span className="text-primary-gold text-sm font-semibold group-hover:underline">
                                    Learn More →
                                </span>
                            </Link>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mt-12"
                >
                    <Link href="/services">
                        <button className="bg-primary-gold text-white px-10 py-4 rounded-full font-bold uppercase text-sm hover:bg-primary-navy transition-all shadow-lg">
                            View All Services
                        </button>
                    </Link>
                </motion.div>
            </div>
        </section>
    );
};

export default ServicesSection;
