"use client";

import React from 'react';
import { motion } from 'framer-motion';

const steps = [
    {
        number: "01",
        title: "Submit Proposal",
        description: "Lorem ipsum dolor sit amet",
        hasArrow: true
    },
    {
        number: "02",
        title: "Send Documents",
        description: "Lorem ipsum dolor sit amet",
        hasArrow: true
    },
    {
        number: "03",
        title: "Get Approvation",
        description: "Lorem ipsum dolor sit amet",
        hasArrow: true
    },
    {
        number: "04",
        title: "Receive Passport",
        description: "Lorem ipsum dolor sit amet",
        hasArrow: false
    }
];

const StepsSection = () => {
    return (
        <section className="py-24 bg-white font-manrope">
            <div className="max-w-[1200px] mx-auto px-4">

                {/* Header Section */}
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="max-w-[600px]"
                    >
                        <h5 className="text-primary-red font-bold text-[15px] mb-3">
                            Fastest Process
                        </h5>
                        <h2 className="text-4xl md:text-[45px] font-bold text-primary-navy leading-[1.1]">
                            Simple Steps
                        </h2>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="max-w-[400px]"
                    >
                        <p className="text-dark-grey text-[15px] leading-[1.8]">
                            Our relentless pursuit of excellence has transformed this vision into a reality, shaping our business.
                        </p>
                    </motion.div>
                </div>

                {/* Steps Grid */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.6 }}
                            className="relative text-center sm:text-left"
                        >
                            <div className="mb-6 inline-block">
                                <span className="text-[60px] font-bold text-primary-red/10 leading-none block -mb-8 relative z-0">
                                    {step.number}
                                </span>
                                <span className="text-[30px] font-bold text-primary-navy relative z-10 pl-4">
                                    {step.number}
                                </span>
                            </div>

                            <h4 className="text-[20px] font-bold text-primary-navy mb-3">
                                {step.title}
                            </h4>

                            <p className="text-dark-grey text-[15px] leading-[1.6]">
                                {step.description}
                            </p>

                            {/* Optional: Add CSS arrows between steps for large screens similar to Elementor */}
                            {step.hasArrow && (
                                <div className="hidden lg:block absolute top-[40px] right-[-30px] w-[50px] opacity-20">
                                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                            )}
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default StepsSection;
