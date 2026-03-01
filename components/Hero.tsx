"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

const Hero = () => {
    const words = ["Here", "Now"];
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setIndex((prev) => (prev + 1) % words.length);
        }, 2500);
        return () => clearInterval(interval);
    }, []);

    return (
        <>
            {/* Top Hero Banner */}
            <section className="relative w-full bg-[#012696] font-manrope overflow-hidden">
                {/* Desktop Split Backgrounds */}
                <div className="absolute inset-0 z-0 flex flex-col lg:flex-row">
                    {/* Left side blue with subtle pattern */}
                    <div className="w-full lg:w-1/2 h-full bg-[#012696] relative overflow-hidden">
                        <div
                            className="absolute inset-0 bg-no-repeat bg-[center_right] opacity-30 mix-blend-screen"
                            style={{
                                backgroundImage: "url('https://elementor-kits-02.nicdark.com/immigration-visa-wordpress-elementor-kit/wp-content/uploads/sites/7/2024/01/bg-07.jpg')",
                                backgroundSize: '80% auto'
                            }}
                        ></div>
                    </div>
                    {/* Right side image - Extends fully to right edge */}
                    <div className="hidden lg:block w-1/2 h-full absolute right-0 top-0 bottom-0">
                        <div
                            className="w-full h-full bg-cover bg-[center_top] ml-auto"
                            style={{ backgroundImage: "url('https://elementor-kits-02.nicdark.com/immigration-visa-wordpress-elementor-kit/wp-content/uploads/sites/7/2024/01/bg-01.jpg')" }}
                        ></div>
                    </div>
                </div>

                {/* Main Container */}
                <div className="relative z-10 w-full max-w-[1200px] mx-auto flex flex-col pt-[150px] lg:pt-[220px] pb-[120px] lg:pb-[180px]">
                    <div className="flex flex-col lg:flex-row w-full px-4 items-center text-white relative">

                        {/* Left Content */}
                        <div className="relative z-10 w-full lg:w-[60%] xl:w-[65%] flex flex-col gap-6 py-[40px] lg:py-0">
                            <div className="flex flex-col">
                                <h3 className="text-[55px] md:text-[80px] lg:text-[112px] font-[800] leading-[1.05em] m-0 p-0 text-left tracking-[-2px] mb-4">
                                    <span className="text-white block">New Visa</span>
                                    <div className="flex items-center flex-wrap">
                                        <span className="text-white mr-2 lg:mr-4">Start</span>
                                        <div className="h-[1.1em] overflow-hidden inline-flex items-end text-[#DB1A21]">
                                            <AnimatePresence mode="wait">
                                                <motion.span
                                                    key={index}
                                                    initial={{ y: 50, opacity: 0 }}
                                                    animate={{ y: 0, opacity: 1 }}
                                                    exit={{ y: -50, opacity: 0 }}
                                                    transition={{ duration: 0.5 }}
                                                    className="leading-[1em]"
                                                >
                                                    {words[index]}
                                                </motion.span>
                                            </AnimatePresence>
                                        </div>
                                    </div>
                                </h3>
                                <p className="text-white text-[16px] md:text-[20px] font-[400] leading-[1.6em] m-0 p-0 max-w-[650px] mb-8 lg:pr-10">
                                    Bridging Dreams, Connecting Continents: Your Visa, Your Voyage, Our Expertise! Welcomes You to the Gateway of Boundless Possibilities, Where Your Journey Unfolds Instantly!
                                </p>
                            </div>

                            <div className="flex flex-row flex-wrap gap-5">
                                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
                                    <Link href="#" className="inline-flex flex-row items-center gap-[10px] bg-[#DB1A21] text-white px-[45px] py-[22px] font-[800] text-[14px] tracking-[1px] hover:bg-white hover:text-[#012696] transition-colors rounded-sm">
                                        <svg className="w-4 h-4 fill-current" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><path d="M256 8c137 0 248 111 248 248S393 504 256 504 8 393 8 256 119 8 256 8zm113.9 231L234.4 103.5c-9.4-9.4-24.6-9.4-33.9 0l-17 17c-9.4 9.4-9.4 24.6 0 33.9L285.1 256 183.5 357.6c-9.4 9.4-9.4 24.6 0 33.9l17 17c9.4 9.4 24.6 9.4 33.9 0L369.9 273c9.4-9.4 9.4-24.6 0-34z"></path></svg>
                                        <span className="uppercase">Work Visa</span>
                                    </Link>
                                </motion.div>
                                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
                                    <Link href="#" className="inline-flex bg-[#DB1A21] text-white px-[45px] py-[22px] font-[800] text-[14px] tracking-[1px] hover:bg-white hover:text-[#012696] transition-colors rounded-sm">
                                        <span className="uppercase">Immigration</span>
                                    </Link>
                                </motion.div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Info Boxes Section */}
            <section className="w-full bg-[#FFFFFF] font-manrope">
                <div className="w-full max-w-[1200px] mx-auto flex flex-col lg:flex-row px-4 lg:-mt-[150px] relative z-20 pb-[40px] lg:pb-[80px]">

                    {/* Box 1 */}
                    <motion.div
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
                        className="w-full lg:w-1/3 flex flex-col gap-5 p-[40px] xl:p-[50px] relative group overflow-hidden bg-[#012696] lg:border-r border-[#ffffff20]"
                    >
                        <div className="absolute inset-0 bg-[url('https://elementor-kits-02.nicdark.com/immigration-visa-wordpress-elementor-kit/wp-content/uploads/sites/7/2024/01/thinking-of-america.jpg')] bg-cover bg-center mix-blend-multiply opacity-[0.3] transition-transform duration-500 group-hover:scale-110 z-0"></div>
                        <div className="relative z-10 flex flex-col gap-4 text-left">
                            <img src="https://elementor-kits-02.nicdark.com/immigration-visa-wordpress-elementor-kit/wp-content/uploads/sites/7/2024/01/icon-white-05.png" alt="" className="w-[60px]" />
                            <h4 className="text-[#FFFFFF] text-[24px] xl:text-[28px] font-[800] leading-[1.2em]">Immigration Passport Request</h4>
                            <p className="text-[#D4D4D4] text-[16px] font-[500] leading-[1.6em] m-0 pr-4">Discover the power of collaboration by connecting with our team of seasoned experts.</p>
                            <div className="flex items-center gap-4 text-white mt-4">
                                <svg className="w-[30px] h-[30px] fill-[#DB1A21] transition-colors" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><path d="M497.39 361.8l-112-48a24 24 0 0 0-28 6.9l-49.6 60.6A370.66 370.66 0 0 1 130.6 204.11l60.6-49.6a23.94 23.94 0 0 0 6.9-28l-48-112A24.16 24.16 0 0 0 122.6.61l-104 24A24 24 0 0 0 0 48c0 256.5 207.9 464 464 464a24 24 0 0 0 23.4-18.6l24-104a24.29 24.29 0 0 0-14.01-27.6z"></path></svg>
                                <span className="font-[800] text-[22px] xl:text-[26px] leading-[1.2em]">+1 735 293 385</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Box 2 */}
                    <motion.div
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
                        className="w-full lg:w-1/3 flex flex-col gap-5 p-[40px] xl:p-[50px] relative group overflow-hidden bg-[#012696]"
                    >
                        <div className="absolute inset-0 bg-[url('https://elementor-kits-02.nicdark.com/immigration-visa-wordpress-elementor-kit/wp-content/uploads/sites/7/2024/01/selective-focus-of-female-lawyer-with-stamp-in-hand-holding-clipboard-with-visa-application.jpg')] bg-cover bg-center mix-blend-multiply opacity-[0.4] transition-transform duration-500 group-hover:scale-110 z-0"></div>
                        <div className="relative z-10 flex flex-col gap-4 text-left h-full">
                            <img src="https://elementor-kits-02.nicdark.com/immigration-visa-wordpress-elementor-kit/wp-content/uploads/sites/7/2024/01/icon-white-04.png" alt="" className="w-[60px]" />
                            <h4 className="text-[#FFFFFF] text-[24px] xl:text-[28px] font-[800] leading-[1.2em] pr-8">Unlock Growth Opportunities</h4>
                            <p className="text-[#D4D4D4] text-[16px] font-[500] leading-[1.6em] m-0 pr-4">Contact us today to explore the limitless possibilities that await your enterprise and Embark on a journey of expansion.</p>
                            <div className="mt-auto pt-6">
                                <Link href="#" className="inline-block bg-[#DB1A21] text-white px-[45px] py-[22px] font-[800] text-[14px] tracking-[1px] hover:bg-[#FFFFFF] hover:text-[#012696] transition-colors rounded-[3px] uppercase">
                                    <span>Check More</span>
                                </Link>
                            </div>
                        </div>
                    </motion.div>

                    {/* Box 3 */}
                    <motion.div
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
                        className="w-full lg:w-1/3 flex flex-col gap-5 p-[40px] xl:p-[50px] relative group overflow-hidden bg-[#DB1A21]"
                    >
                        <div className="absolute inset-0 bg-[url('https://elementor-kits-02.nicdark.com/immigration-visa-wordpress-elementor-kit/wp-content/uploads/sites/7/2024/01/bg-01.jpg')] bg-cover bg-center mix-blend-multiply opacity-[0.2] transition-transform duration-500 group-hover:scale-110 z-0"></div>
                        <div className="relative z-10 flex flex-col gap-4 text-left h-full">
                            <img src="https://elementor-kits-02.nicdark.com/immigration-visa-wordpress-elementor-kit/wp-content/uploads/sites/7/2024/01/icon-white-03.png" alt="" className="w-[60px]" />
                            <h4 className="text-[#FFFFFF] text-[24px] xl:text-[28px] font-[800] leading-[1.2em]">Schedule a Consultation</h4>

                            <div className="flex flex-col mt-auto w-full pt-4">
                                <div className="flex flex-col xl:flex-row xl:flex-wrap xl:items-center border-b border-[#ffffff30] py-4 gap-2">
                                    <div className="flex-1">
                                        <p className="text-[#FFFFFF] text-[15px] font-[400] m-0">Emily Thompson</p>
                                    </div>
                                    <div className="xl:text-right">
                                        <p className="text-[#FFFFFF] text-[16px] font-[800] m-0">info@mail.com</p>
                                    </div>
                                </div>
                                <div className="flex flex-col xl:flex-row xl:flex-wrap xl:items-center border-b border-[#ffffff30] py-4 gap-2">
                                    <div className="flex-1">
                                        <p className="text-[#FFFFFF] text-[15px] font-[400] m-0">Benjamin Parker</p>
                                    </div>
                                    <div className="xl:text-right">
                                        <p className="text-[#FFFFFF] text-[16px] font-[800] m-0">contact@mail.com</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>
        </>
    );
};

export default Hero;
