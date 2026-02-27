"use client";

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { CheckCircle } from 'lucide-react';
import Link from 'next/link';

const AboutSection = () => {
    return (
        <section className="py-32 bg-light-grey">
            <div className="max-w-[1200px] mx-auto px-6">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="relative">
                            <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl">
                                <Image
                                    src="/about-main.jpg"
                                    alt="Northwood Solicitors Office"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            <div className="absolute -bottom-8 -right-8 bg-primary-gold text-white p-10 rounded-2xl shadow-2xl">
                                <div className="text-6xl font-bold mb-2">25+</div>
                                <div className="text-sm uppercase tracking-wider font-semibold">Years Experience</div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="inline-block bg-primary-gold/10 text-primary-gold px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase mb-6">
                            About Northwood Solicitors
                        </span>

                        <h2 className="text-4xl md:text-5xl font-bold mb-6 text-primary-navy leading-tight">
                            Trusted Legal Experts Serving the Community
                        </h2>

                        <p className="text-dark-grey mb-6 leading-relaxed">
                            With over 25 years of experience, Northwood Solicitors has been providing exceptional legal services to individuals and businesses. Our team of dedicated solicitors combines expertise with a personal approach to deliver the best possible outcomes for our clients.
                        </p>

                        <p className="text-dark-grey mb-8 leading-relaxed">
                            We understand that legal matters can be stressful and complex. That's why we're committed to providing clear, honest advice and strong representation every step of the way.
                        </p>

                        <div className="space-y-4 mb-8">
                            {[
                                'Experienced and qualified solicitors',
                                'Personalized legal strategies',
                                'Transparent fee structures',
                                'Available for urgent consultations'
                            ].map((item, index) => (
                                <div key={index} className="flex items-start gap-3">
                                    <CheckCircle className="text-primary-gold flex-shrink-0 mt-1" size={20} />
                                    <span className="text-dark-grey">{item}</span>
                                </div>
                            ))}
                        </div>

                        <Link href="/about">
                            <button className="bg-primary-gold text-white px-8 py-4 rounded-full font-bold uppercase text-sm hover:bg-primary-navy transition-all shadow-lg">
                                Learn More About Us
                            </button>
                        </Link>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default AboutSection;
