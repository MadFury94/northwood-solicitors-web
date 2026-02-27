"use client";

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { Mail, Phone } from 'lucide-react';

const team = [
    {
        name: "John Northwood",
        role: "Senior Partner",
        specialty: "Criminal & Civil Law",
        image: "/team-1.jpg",
        email: "j.northwood@northwoodsolicitors.com",
        phone: "+44 XXX XXX XXXX"
    },
    {
        name: "Sarah Mitchell",
        role: "Partner",
        specialty: "Family & Property Law",
        image: "/team-2.jpg",
        email: "s.mitchell@northwoodsolicitors.com",
        phone: "+44 XXX XXX XXXX"
    },
    {
        name: "David Thompson",
        role: "Associate Solicitor",
        specialty: "Employment & Business Law",
        image: "/team-3.jpg",
        email: "d.thompson@northwoodsolicitors.com",
        phone: "+44 XXX XXX XXXX"
    }
];

const TeamSection = () => {
    return (
        <section className="py-24 bg-white">
            <div className="max-w-[1200px] mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <span className="text-primary-gold font-semibold tracking-[0.2em] uppercase text-sm mb-4 block">
                        Our Team
                    </span>
                    <h2 className="text-4xl md:text-5xl font-bold text-primary-navy mb-6">
                        Meet Our Expert Solicitors
                    </h2>
                    <p className="text-dark-grey max-w-2xl mx-auto">
                        Our team of experienced solicitors is dedicated to providing you with the highest quality legal representation.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {team.map((member, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white rounded-lg shadow-lg overflow-hidden group hover:shadow-2xl transition-all"
                        >
                            <div className="relative h-80 overflow-hidden">
                                <Image
                                    src={member.image}
                                    alt={member.name}
                                    fill
                                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-primary-navy/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                                    <div className="space-y-2">
                                        <a href={`mailto:${member.email}`} className="flex items-center gap-2 text-white text-sm hover:text-primary-gold transition-colors">
                                            <Mail size={16} />
                                            <span>Email</span>
                                        </a>
                                        <a href={`tel:${member.phone}`} className="flex items-center gap-2 text-white text-sm hover:text-primary-gold transition-colors">
                                            <Phone size={16} />
                                            <span>Call</span>
                                        </a>
                                    </div>
                                </div>
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-bold text-primary-navy mb-1">{member.name}</h3>
                                <p className="text-primary-gold text-sm font-semibold mb-2">{member.role}</p>
                                <p className="text-dark-grey text-sm">{member.specialty}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TeamSection;
