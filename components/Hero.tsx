"use client";

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Scale, Shield, Award, Phone } from 'lucide-react';
import Image from 'next/image';

const Hero = () => {
    return (
        <section className="relative bg-white">
            {/* Main Hero */}
            <div className="relative min-h-[650px] flex items-center bg-gradient-to-br from-primary-navy via-secondary-blue to-primary-navy">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0 bg-[url('/pattern.svg')] bg-repeat opacity-20"></div>
                </div>

                <div className="max-w-[1200px] mx-auto px-6 py-20 relative z-10 w-full">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        {/* Left Content */}
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <motion.span
                                className="inline-block bg-primary-gold/20 text-primary-gold px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase mb-6"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.2 }}
                            >
                                Trusted Legal Experts Since 1998
                            </motion.span>

                            <motion.h1
                                className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-white leading-tight"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 }}
                            >
                                Expert Legal
                                <span className="text-primary-gold block mt-2">Representation</span>
                            </motion.h1>

                            <motion.p
                                className="text-xl text-gray-300 mb-8 leading-relaxed"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.5 }}
                            >
                                Providing professional legal services with integrity, dedication, and proven results for over 25 years.
                            </motion.p>

                            <motion.div
                                className="flex flex-wrap gap-4 mb-12"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.6 }}
                            >
                                <Link href="/contact">
                                    <button className="bg-primary-gold text-white px-8 py-4 rounded-full font-bold uppercase text-sm hover:bg-white hover:text-primary-navy transition-all shadow-lg flex items-center gap-2 group">
                                        Free Consultation
                                        <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                                    </button>
                                </Link>
                                <a href="tel:+44XXXXXXXXX">
                                    <button className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-bold uppercase text-sm hover:bg-white hover:text-primary-navy transition-all flex items-center gap-2">
                                        <Phone size={18} />
                                        Call Now
                                    </button>
                                </a>
                            </motion.div>

                            {/* Stats */}
                            <motion.div
                                className="grid grid-cols-3 gap-6"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.8 }}
                            >
                                <div className="border-l-4 border-primary-gold pl-4">
                                    <div className="text-3xl font-bold text-primary-gold mb-1">500+</div>
                                    <div className="text-xs text-gray-400 uppercase">Cases Won</div>
                                </div>
                                <div className="border-l-4 border-primary-gold pl-4">
                                    <div className="text-3xl font-bold text-primary-gold mb-1">25+</div>
                                    <div className="text-xs text-gray-400 uppercase">Years Experience</div>
                                </div>
                                <div className="border-l-4 border-primary-gold pl-4">
                                    <div className="text-3xl font-bold text-primary-gold mb-1">98%</div>
                                    <div className="text-xs text-gray-400 uppercase">Success Rate</div>
                                </div>
                            </motion.div>
                        </motion.div>

                        {/* Right Content - Image */}
                        <motion.div
                            className="hidden lg:block relative"
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                        >
                            <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl">
                                <Image
                                    src="/hero-lawyer.jpg"
                                    alt="Professional Legal Services"
                                    fill
                                    className="object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-primary-navy/60 to-transparent"></div>
                            </div>

                            {/* Floating Card */}
                            <motion.div
                                className="absolute -bottom-8 -left-8 bg-white p-6 rounded-xl shadow-2xl"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 1 }}
                            >
                                <div className="flex items-center gap-4">
                                    <div className="bg-primary-gold/10 p-3 rounded-full">
                                        <Award className="text-primary-gold" size={32} />
                                    </div>
                                    <div>
                                        <div className="text-2xl font-bold text-primary-navy">Award Winning</div>
                                        <div className="text-sm text-dark-grey">Legal Excellence</div>
                                    </div>
                                </div>
                            </motion.div>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Feature Cards */}
            <div className="relative -mt-20 z-20">
                <div className="max-w-[1200px] mx-auto px-6">
                    <div className="grid md:grid-cols-3 gap-6">
                        <motion.div
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 }}
                            className="bg-white p-8 rounded-xl shadow-xl hover:shadow-2xl transition-all group border-t-4 border-primary-gold"
                        >
                            <div className="bg-primary-gold/10 w-16 h-16 rounded-full flex items-center justify-center mb-6 group-hover:bg-primary-gold transition-all">
                                <Scale className="text-primary-gold group-hover:text-white transition-colors" size={32} />
                            </div>
                            <h3 className="text-xl font-bold text-primary-navy mb-3">Expert Counsel</h3>
                            <p className="text-dark-grey text-sm leading-relaxed">Experienced solicitors providing strategic legal advice tailored to your needs.</p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.7 }}
                            className="bg-primary-gold p-8 rounded-xl shadow-xl hover:shadow-2xl transition-all group"
                        >
                            <div className="bg-white/20 w-16 h-16 rounded-full flex items-center justify-center mb-6 group-hover:bg-white transition-all">
                                <Shield className="text-white group-hover:text-primary-gold transition-colors" size={32} />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">Client Protection</h3>
                            <p className="text-white/90 text-sm leading-relaxed">Your rights and interests are our top priority in every case we handle.</p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.9 }}
                            className="bg-white p-8 rounded-xl shadow-xl hover:shadow-2xl transition-all group border-t-4 border-primary-gold"
                        >
                            <div className="bg-primary-gold/10 w-16 h-16 rounded-full flex items-center justify-center mb-6 group-hover:bg-primary-gold transition-all">
                                <Award className="text-primary-gold group-hover:text-white transition-colors" size={32} />
                            </div>
                            <h3 className="text-xl font-bold text-primary-navy mb-3">Proven Results</h3>
                            <p className="text-dark-grey text-sm leading-relaxed">Track record of successful outcomes and satisfied clients across all practice areas.</p>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
