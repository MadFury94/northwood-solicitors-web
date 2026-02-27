"use client";

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const CTASection = () => {
    return (
        <section className="relative py-32 overflow-hidden">
            <div className="absolute inset-0">
                <Image
                    src="/cta-bg.jpg"
                    alt="Contact Background"
                    fill
                    className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-primary-navy/95 to-secondary-blue/90"></div>
            </div>

            <div className="max-w-[1200px] mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center text-white"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">
                        Ready to Discuss Your Case?
                    </h2>
                    <p className="text-xl text-gray-200 mb-10 max-w-2xl mx-auto">
                        Get expert legal advice from our experienced solicitors. Contact us today for a free initial consultation.
                    </p>
                    <div className="flex flex-wrap gap-4 justify-center">
                        <Link href="/contact">
                            <button className="bg-primary-gold text-white px-10 py-5 rounded-full font-bold uppercase text-sm hover:bg-white hover:text-primary-navy transition-all shadow-xl flex items-center gap-2 group">
                                Get Started
                                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                            </button>
                        </Link>
                        <a href="tel:+44XXXXXXXXX">
                            <button className="bg-transparent border-2 border-white text-white px-10 py-5 rounded-full font-bold uppercase text-sm hover:bg-white hover:text-primary-navy transition-all">
                                Call Us Now
                            </button>
                        </a>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8 mt-20 pt-12 border-t border-white/20">
                        <div>
                            <div className="text-5xl font-bold text-primary-gold mb-2">500+</div>
                            <div className="text-sm text-gray-300 uppercase tracking-wider">Cases Won</div>
                        </div>
                        <div>
                            <div className="text-5xl font-bold text-primary-gold mb-2">25+</div>
                            <div className="text-sm text-gray-300 uppercase tracking-wider">Years Experience</div>
                        </div>
                        <div>
                            <div className="text-5xl font-bold text-primary-gold mb-2">98%</div>
                            <div className="text-sm text-gray-300 uppercase tracking-wider">Client Satisfaction</div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default CTASection;
