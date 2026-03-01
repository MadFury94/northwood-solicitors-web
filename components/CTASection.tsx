"use client";

import React from 'react';
import { motion } from 'framer-motion';

const CTASection = () => {
    return (
        <section className="py-24 bg-[#f9f9f9] font-manrope">
            <div className="max-w-[1200px] mx-auto px-4">
                <div className="grid lg:grid-cols-2 gap-16 items-center">

                    {/* Left Column - Text/Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h5 className="text-primary-red font-bold text-[15px] mb-3">
                            Contact Us
                        </h5>
                        <h2 className="text-4xl md:text-[45px] font-bold text-primary-navy leading-[1.1] mb-6">
                            Free Appointment
                        </h2>
                        <p className="text-dark-grey text-[15px] leading-[1.8] mb-8">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.
                        </p>

                        <div className="bg-white p-8 border-l-4 border-primary-red shadow-sm">
                            <h4 className="text-[20px] font-bold text-primary-navy mb-2">
                                Professional Staff
                            </h4>
                            <p className="text-dark-grey text-[15px] leading-[1.6]">
                                A dedicated team of experts ready to assist you with all your immigration tracking needs.
                            </p>
                        </div>
                    </motion.div>

                    {/* Right Column - Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="bg-white p-10 shadow-lg"
                    >
                        <form className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <input
                                        type="text"
                                        placeholder="Your Name *"
                                        className="w-full bg-[#f9f9f9] border border-gray-200 px-4 py-3 text-[14px] text-dark-grey focus:outline-none focus:border-primary-red transition-colors"
                                        required
                                    />
                                </div>
                                <div>
                                    <input
                                        type="email"
                                        placeholder="Your Email *"
                                        className="w-full bg-[#f9f9f9] border border-gray-200 px-4 py-3 text-[14px] text-dark-grey focus:outline-none focus:border-primary-red transition-colors"
                                        required
                                    />
                                </div>
                            </div>
                            <div>
                                <input
                                    type="text"
                                    placeholder="Subject"
                                    className="w-full bg-[#f9f9f9] border border-gray-200 px-4 py-3 text-[14px] text-dark-grey focus:outline-none focus:border-primary-red transition-colors"
                                />
                            </div>
                            <div>
                                <textarea
                                    placeholder="Message *"
                                    rows={5}
                                    className="w-full bg-[#f9f9f9] border border-gray-200 px-4 py-3 text-[14px] text-dark-grey focus:outline-none focus:border-primary-red transition-colors resize-none"
                                    required
                                ></textarea>
                            </div>
                            <button
                                type="submit"
                                className="w-full bg-primary-red text-white py-4 font-bold text-[13px] tracking-wide hover:bg-primary-navy transition-colors"
                            >
                                Send Message
                            </button>
                        </form>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default CTASection;
