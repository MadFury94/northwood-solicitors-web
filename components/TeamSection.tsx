"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Mail, PhoneCall } from 'lucide-react';

const contactCards = [
    {
        icon: <MapPin size={40} className="text-primary-navy group-hover:text-white transition-colors duration-500" />,
        title: "234 Main Road, NY",
        description: "Lorem ipsum dolor sit amet",
        delay: 0
    },
    {
        icon: <Mail size={40} className="text-primary-navy group-hover:text-white transition-colors duration-500" />,
        title: "info@mail.com",
        description: "Lorem ipsum dolor sit amet",
        delay: 0.1
    },
    {
        icon: <PhoneCall size={40} className="text-primary-navy group-hover:text-white transition-colors duration-500" />,
        title: "+ 1 234 567 89",
        description: "Lorem ipsum dolor sit amet",
        delay: 0.2
    }
];

const ContactCardsSection = () => {
    return (
        <section className="py-24 bg-[#f9f9f9] font-manrope">
            <div className="max-w-[1200px] mx-auto px-4">
                <div className="grid md:grid-cols-3 gap-8">
                    {contactCards.map((card, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: card.delay, duration: 0.6 }}
                            className="bg-white p-12 text-center group hover:bg-primary-red transition-all duration-500 cursor-pointer shadow-sm"
                        >
                            <div className="flex justify-center mb-6">
                                {card.icon}
                            </div>
                            <h3 className="text-[22px] font-bold text-primary-navy group-hover:text-white mb-3 transition-colors duration-500">
                                {card.title}
                            </h3>
                            <p className="text-dark-grey group-hover:text-white/90 text-[15px] transition-colors duration-500">
                                {card.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ContactCardsSection;
