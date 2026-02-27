import Hero from "@/components/Hero";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import TeamSection from "@/components/TeamSection";
import CTASection from "@/components/CTASection";

export default function Home() {
    return (
        <main>
            <Hero />
            <AboutSection />
            <ServicesSection />
            <WhyChooseUs />
            <TeamSection />
            <CTASection />
        </main>
    );
}
