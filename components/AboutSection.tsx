"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronUp, ChevronLeft } from 'lucide-react';
import Link from 'next/link';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, EffectFade, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

const AccordionItem = ({ title, content, isOpen, onClick }: { title: string, content: string, isOpen: boolean, onClick: () => void }) => {
    return (
        <div className="border-b border-[#D2D4D8]">
            <button
                className="w-full flex items-center gap-3 py-5 text-left focus:outline-none group"
                onClick={onClick}
            >
                <div className={`${isOpen ? 'text-[#DB1A21]' : 'text-[#878c92] group-hover:text-[#DB1A21]'} transition-colors`}>
                    {isOpen ? <ChevronUp size={16} /> : <ChevronRight size={16} />}
                </div>
                <span className={`font-bold text-[16px] ${isOpen ? 'text-[#DB1A21]' : 'text-[#012696] group-hover:text-[#DB1A21]'} transition-colors`}>
                    {title}
                </span>
            </button>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                    >
                        <div className="pb-6 pt-2 text-[16px] text-[#54595F] leading-[1.8em]">
                            {content}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

const slides = [
    {
        image: "https://elementor-kits-02.nicdark.com/immigration-visa-wordpress-elementor-kit/wp-content/uploads/sites/7/2024/01/sq-02.jpg",
        title: "Driven by Vision",
        desc: "Lorem ipsum dolor sit amet consectetur adipiscing elit dolor"
    },
    {
        image: "https://elementor-kits-02.nicdark.com/immigration-visa-wordpress-elementor-kit/wp-content/uploads/sites/7/2024/01/sq-04.jpg",
        title: "Inspiring Growth",
        desc: "Lorem ipsum dolor sit amet consectetur adipiscing elit dolor"
    }
];

const AboutSection = () => {
    const [openAccordion, setOpenAccordion] = useState<number | null>(0);

    const accordionData = [
        {
            title: "Crafting Solutions",
            content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo."
        },
        {
            title: "Rooted in Values",
            content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo."
        }
    ];

    return (
        <section className="py-[120px] bg-white font-manrope relative" style={{ backgroundImage: "url('https://elementor-kits-02.nicdark.com/immigration-visa-wordpress-elementor-kit/wp-content/uploads/sites/7/2024/01/bg-06.jpg')", backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat' }}>
            <div className="max-w-[1350px] mx-auto px-5">
                <div className="flex flex-col lg:flex-row gap-[40px] items-stretch">

                    {/* Left Column - Swiper Slider */}
                    <div className="w-full lg:w-1/2 relative min-h-[500px] lg:min-h-[600px] overflow-hidden">
                        <Swiper
                            modules={[Navigation, Pagination, EffectFade, Autoplay]}
                            effect="fade"
                            speed={1000}
                            autoplay={{ delay: 5000, disableOnInteraction: false }}
                            navigation={{
                                nextEl: '.about-swiper-button-next',
                                prevEl: '.about-swiper-button-prev',
                            }}
                            pagination={{ clickable: true }}
                            loop={true}
                            className="w-full h-full absolute inset-0"
                        >
                            {slides.map((slide, index) => (
                                <SwiperSlide key={index} className="h-full">
                                    <div className="absolute inset-0">
                                        <img
                                            src={slide.image}
                                            alt={slide.title}
                                            className="w-full h-full object-cover"
                                        />
                                        <div className="absolute inset-0 bg-[#00000030]"></div>
                                        <div className="absolute inset-0 flex flex-col justify-end p-[50px]">
                                            <h5 className="text-white text-[35px] font-[700] leading-[1em] mb-[30px]">{slide.title}</h5>
                                            <p className="text-white text-[17px] leading-[1.4em] mb-[30px]">{slide.desc}</p>
                                        </div>
                                    </div>
                                </SwiperSlide>
                            ))}

                            {/* Navigation Arrows */}
                            <div className="absolute top-1/2 -translate-y-1/2 left-[20px] right-[20px] flex justify-between z-10 pointer-events-none">
                                <div className="about-swiper-button-prev w-12 h-12 bg-white/20 hover:bg-white flex items-center justify-center text-white hover:text-[#DB1A21] cursor-pointer transition-colors pointer-events-auto backdrop-blur-sm rounded-none">
                                    <ChevronLeft size={24} />
                                </div>
                                <div className="about-swiper-button-next w-12 h-12 bg-white/20 hover:bg-white flex items-center justify-center text-white hover:text-[#DB1A21] cursor-pointer transition-colors pointer-events-auto backdrop-blur-sm rounded-none">
                                    <ChevronRight size={24} />
                                </div>
                            </div>
                        </Swiper>
                    </div>

                    {/* Right Column - Text Content */}
                    <div className="w-full lg:w-1/2 flex flex-col justify-center lg:pl-[40px] pt-10 lg:pt-0">
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.8 }}
                            className="max-w-[550px]"
                        >
                            <h5 className="text-[#DB1A21] font-[800] text-[15px] mb-[10px] tracking-[1px] uppercase">
                                Service in Every Detail
                            </h5>

                            <h2 className="text-[40px] lg:text-[45px] font-[800] mb-[25px] text-[#012696] leading-[1.1em]">
                                Trusted Immigration Partner
                            </h2>

                            <p className="text-[#54595F] text-[16px] font-[500] leading-[1.8em] mb-[25px]">
                                Embark on a journey with us that began with a vision. Our relentless pursuit of excellence has transformed this vision into a reality, shaping our business to not only meet but exceed your expectations.
                            </p>

                            <p className="text-[#54595F] text-[16px] font-[500] leading-[1.8em] mb-[35px]">
                                Integrity, innovation, and a customer-centric approach are the cornerstones of our identity. We believe in doing business with transparency, accountability, and a constant drive for improvement. Beyond products and services, we are in the business of building connections. Whether you're a valued client, a potential partner, or a member of our community.
                            </p>

                            {/* Accordion / Toggle */}
                            <div className="mb-[40px]">
                                {accordionData.map((item, index) => (
                                    <AccordionItem
                                        key={index}
                                        title={item.title}
                                        content={item.content}
                                        isOpen={openAccordion === index}
                                        onClick={() => setOpenAccordion(openAccordion === index ? null : index)}
                                    />
                                ))}
                            </div>

                            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.8 }}>
                                <Link href="#" className="inline-flex bg-[#DB1A21] text-white px-[40px] py-[20px] font-[800] text-[14.4px] tracking-[1px] hover:bg-[#012696] hover:text-white transition-colors">
                                    <span>More Info</span>
                                </Link>
                            </motion.div>

                        </motion.div>
                    </div>

                </div>

                {/* Bottom Row - Services Boxes */}
                <div className="flex flex-col md:flex-row flex-wrap lg:grid lg:grid-cols-4 gap-10 mt-[50px]">
                    {/* Box 1 */}
                    <div className="flex flex-col items-start gap-4">
                        <img src="https://elementor-kits-02.nicdark.com/immigration-visa-wordpress-elementor-kit/wp-content/uploads/sites/7/2024/01/icon-07.png" alt="Visa release" className="w-[60px] h-[60px] object-contain" />
                        <h4 className="text-[20px] font-[800] text-[#012696] mb-2 leading-[1.2em]">Visa release</h4>
                        <p className="text-[#54595F] text-[16px] font-[500] leading-[1.5em] m-0">Ensuring adherence to standards</p>
                    </div>

                    {/* Box 2 */}
                    <div className="flex flex-col items-start gap-4">
                        <img src="https://elementor-kits-02.nicdark.com/immigration-visa-wordpress-elementor-kit/wp-content/uploads/sites/7/2024/01/icon-05.png" alt="Embassy Support" className="w-[60px] h-[60px] object-contain" />
                        <h4 className="text-[20px] font-[800] text-[#012696] mb-2 leading-[1.2em]">Embassy Support</h4>
                        <p className="text-[#54595F] text-[16px] font-[500] leading-[1.5em] m-0">Crafting and implementing strategies</p>
                    </div>

                    {/* Box 3 */}
                    <div className="flex flex-col items-start gap-4">
                        <img src="https://elementor-kits-02.nicdark.com/immigration-visa-wordpress-elementor-kit/wp-content/uploads/sites/7/2024/01/icon-01.png" alt="Passport Issuance" className="w-[60px] h-[60px] object-contain" />
                        <h4 className="text-[20px] font-[800] text-[#012696] mb-2 leading-[1.2em]">Passport Issuance</h4>
                        <p className="text-[#54595F] text-[16px] font-[500] leading-[1.5em] m-0">Streamlined solutions for efficient</p>
                    </div>

                    {/* Box 4 */}
                    <div className="flex flex-col items-start gap-4">
                        <img src="https://elementor-kits-02.nicdark.com/immigration-visa-wordpress-elementor-kit/wp-content/uploads/sites/7/2024/01/icon-03.png" alt="Legal Assistance" className="w-[60px] h-[60px] object-contain" />
                        <h4 className="text-[20px] font-[800] text-[#012696] mb-2 leading-[1.2em]">Legal Assistance</h4>
                        <p className="text-[#54595F] text-[16px] font-[500] leading-[1.5em] m-0 whitespace-pre-line">
                            {"Promoting a secure and healthy work\n\n\n\n"}
                        </p>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default AboutSection;
