import Image from 'next/image';
import { CheckCircle, Award, Users, Target } from 'lucide-react';

export default function AboutPage() {
    return (
        <main>
            {/* Hero Section */}
            <section className="relative h-[400px] flex items-center">
                <div className="absolute inset-0">
                    <Image
                        src="/about-hero.jpg"
                        alt="About Northwood Solicitors"
                        fill
                        className="object-cover"
                    />
                    <div className="absolute inset-0 bg-primary-navy/80"></div>
                </div>
                <div className="max-w-[1200px] mx-auto px-6 relative z-10 text-white">
                    <h1 className="text-5xl md:text-6xl font-bold mb-4">About Us</h1>
                    <p className="text-xl text-gray-200">Your trusted legal partner for over 25 years</p>
                </div>
            </section>

            {/* Our Story */}
            <section className="py-24 bg-white">
                <div className="max-w-[1200px] mx-auto px-6">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <span className="text-primary-gold font-semibold tracking-[0.2em] uppercase text-sm mb-4 block">
                                Our Story
                            </span>
                            <h2 className="text-4xl font-bold text-primary-navy mb-6">
                                Building Trust Through Excellence
                            </h2>
                            <p className="text-dark-grey mb-4 leading-relaxed">
                                Founded in 1998, Northwood Solicitors has grown from a small practice to one of the region's most respected law firms. Our commitment to providing exceptional legal services has remained unchanged throughout our journey.
                            </p>
                            <p className="text-dark-grey mb-4 leading-relaxed">
                                We believe that every client deserves personalized attention and expert legal representation. Our team of experienced solicitors brings together decades of combined experience across various practice areas.
                            </p>
                            <p className="text-dark-grey leading-relaxed">
                                Today, we continue to serve individuals, families, and businesses with the same dedication and integrity that has defined our practice from the beginning.
                            </p>
                        </div>
                        <div className="relative h-[500px]">
                            <Image
                                src="/about-story.jpg"
                                alt="Our Story"
                                fill
                                className="object-cover rounded-lg shadow-xl"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="py-24 bg-light-grey">
                <div className="max-w-[1200px] mx-auto px-6">
                    <div className="text-center mb-16">
                        <span className="text-primary-gold font-semibold tracking-[0.2em] uppercase text-sm mb-4 block">
                            Our Values
                        </span>
                        <h2 className="text-4xl font-bold text-primary-navy mb-6">
                            What Drives Us
                        </h2>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { icon: Award, title: "Excellence", desc: "Delivering the highest quality legal services" },
                            { icon: Users, title: "Client Focus", desc: "Your needs are at the heart of everything we do" },
                            { icon: Target, title: "Integrity", desc: "Honest, transparent, and ethical practice" },
                            { icon: CheckCircle, title: "Results", desc: "Committed to achieving the best outcomes" }
                        ].map((value, index) => (
                            <div key={index} className="bg-white p-8 rounded-lg shadow-lg text-center">
                                <div className="bg-primary-gold/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <value.icon className="text-primary-gold" size={32} />
                                </div>
                                <h3 className="text-xl font-bold text-primary-navy mb-3">{value.title}</h3>
                                <p className="text-dark-grey text-sm">{value.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
}
