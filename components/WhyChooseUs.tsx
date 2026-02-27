"use client";

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { Clock, Award, Users, Shield } from 'lucide-react';

const features = [
    {
        icon: Clock,
        title: "Available 24/7",
        description: "Emergency legal support when you need it most"
    },
    {
        icon: Award,
        title: "Proven Track Record",
        description: "Decades of successful case outcomes"
    },
    {
        icon: Users,
        title: "Client-Focused",
        description: "Your needs and goals are our priority"
    },
    {
        icon: Shield,
        title: "Confidential Service",
        description: "Complete discretion and privacy guaranteed"
    }
];

const WhyChooseUs = () => {
    return (
        <section className="py-24 bg-primary-navy text-white relative overflow-hidden">
            <div className="absolute inset-0 opacity-5">
                <Image
                    src="/pattern-bg.jpg"
                    alt="Background Pattern"
                    fill
                    className="object-cover"
                />
            </div>

            <div className="max-w-[1200px] mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <span className="text-primary-gold font-semibold tracking-[0.2em] uppercase text-sm mb-4 block">
                        Why Choose Us
                    </span>
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">
                        Your Trusted Legal Partner
                    </h2>
                    <p className="text-gray-300 max-w-2xl mx-auto">
                        We combine legal expertise with a personal touch to deliver exceptional results for every client.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="text-center group"
                        >
                            <div className="bg-primary-gold/20 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary-gold transition-all">
                                <feature.icon className="text-primary-gold group-hover:text-white transition-colors" size={36} />
                            </div>
                            <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                            <p className="text-gray-300 text-sm">{feature.description}</p>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-16 bg-white/10 backdrop-blur-md p-12 rounded-lg text-center"
                >
                    <h3 className="text-3xl font-bold mb-4">Need Legal Advice?</h3>
                    <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
                        Contact us today for a free initial consultation. Our experienced solicitors are ready to help you navigate your legal challenges.
                    </p>
                    <div className="flex flex-wrap gap-4 justify-center">
                        <a href="tel:+44XXXXXXXXX" className="bg-primary-gold text-white px-8 py-4 rounded-full font-bold uppercase text-sm hover:bg-white hover:text-primary-navy transition-all shadow-lg">
                            Call Now
                        </a>
                        <a href="/contact" className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-bold uppercase text-sm hover:bg-white hover:text-primary-navy transition-all">
                            Book Consultation
                        </a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
