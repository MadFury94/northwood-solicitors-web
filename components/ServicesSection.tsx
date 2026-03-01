"use client";

import React from 'react';
import { motion } from 'framer-motion';

const services = [
    {
        icon: "https://elementor-kits-02.nicdark.com/immigration-visa-wordpress-elementor-kit/wp-content/uploads/sites/7/2024/01/icon-07.png",
        title: "Visa release",
        description: "Ensuring adherence to standards",
    },
    {
        icon: "https://elementor-kits-02.nicdark.com/immigration-visa-wordpress-elementor-kit/wp-content/uploads/sites/7/2024/01/icon-05.png",
        title: "Embassy Support",
        description: "Crafting and implementing strategies",
    },
    {
        icon: "https://elementor-kits-02.nicdark.com/immigration-visa-wordpress-elementor-kit/wp-content/uploads/sites/7/2024/01/icon-01.png",
        title: "Passport Issuance",
        description: "Streamlined solutions for efficient",
    },
    {
        icon: "https://elementor-kits-02.nicdark.com/immigration-visa-wordpress-elementor-kit/wp-content/uploads/sites/7/2024/01/icon-03.png",
        title: "Legal Assistance",
        description: "Promoting a secure and healthy work",
    }
];

const ServicesSection = () => {
    return (
        <section className="py-20 bg-white font-manrope">
            <div className="max-w-[1200px] mx-auto px-4">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.6 }}
                            className="flex items-start gap-4 p-4"
                        >
                            <div className="flex-shrink-0">
                                <img src={service.icon} alt={service.title} className="w-[60px] h-[60px] object-contain" />
                            </div>
                            <div>
                                <h4 className="text-[17px] font-bold text-primary-navy mb-2 leading-tight">
                                    {service.title}
                                </h4>
                                <p className="text-dark-grey text-[15px] leading-[1.6]">
                                    {service.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ServicesSection;
