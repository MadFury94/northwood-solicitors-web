import Image from 'next/image';
import { Scale, Users, Home, Briefcase, FileText, Gavel, CheckCircle } from 'lucide-react';
import Link from 'next/link';

const services = [
    {
        id: "criminal",
        icon: Gavel,
        title: "Criminal Law",
        description: "Expert defense representation for all criminal matters",
        image: "/service-criminal.jpg",
        details: [
            "Assault and violent crimes",
            "Drug offenses",
            "Theft and fraud",
            "Traffic violations",
            "White collar crimes",
            "Appeals and reviews"
        ]
    },
    {
        id: "family",
        icon: Users,
        title: "Family Law",
        description: "Compassionate guidance through family matters",
        image: "/service-family.jpg",
        details: [
            "Divorce and separation",
            "Child custody and access",
            "Financial settlements",
            "Domestic violence protection",
            "Adoption proceedings",
            "Prenuptial agreements"
        ]
    },
    {
        id: "property",
        icon: Home,
        title: "Property Law",
        description: "Comprehensive conveyancing and property services",
        image: "/service-property.jpg",
        details: [
            "Residential conveyancing",
            "Commercial property",
            "Landlord and tenant disputes",
            "Property development",
            "Lease agreements",
            "Property litigation"
        ]
    },
    {
        id: "employment",
        icon: Briefcase,
        title: "Employment Law",
        description: "Protecting your workplace rights",
        image: "/service-employment.jpg",
        details: [
            "Unfair dismissal claims",
            "Discrimination cases",
            "Employment contracts",
            "Redundancy advice",
            "Workplace disputes",
            "Settlement agreements"
        ]
    },
    {
        id: "litigation",
        icon: FileText,
        title: "Civil Litigation",
        description: "Strong representation in civil disputes",
        image: "/service-litigation.jpg",
        details: [
            "Personal injury claims",
            "Contract disputes",
            "Debt recovery",
            "Professional negligence",
            "Property disputes",
            "Mediation and arbitration"
        ]
    },
    {
        id: "business",
        icon: Scale,
        title: "Business Law",
        description: "Legal support for your business needs",
        image: "/service-business.jpg",
        details: [
            "Company formation",
            "Commercial contracts",
            "Business disputes",
            "Mergers and acquisitions",
            "Intellectual property",
            "Corporate governance"
        ]
    }
];

export default function ServicesPage() {
    return (
        <main>
            {/* Hero */}
            <section className="relative h-[400px] flex items-center">
                <div className="absolute inset-0">
                    <Image src="/services-hero.jpg" alt="Our Services" fill className="object-cover" />
                    <div className="absolute inset-0 bg-primary-navy/80"></div>
                </div>
                <div className="max-w-[1200px] mx-auto px-6 relative z-10 text-white">
                    <h1 className="text-5xl md:text-6xl font-bold mb-4">Our Services</h1>
                    <p className="text-xl text-gray-200">Comprehensive legal solutions for every need</p>
                </div>
            </section>

            {/* Services */}
            <section className="py-24 bg-white">
                <div className="max-w-[1200px] mx-auto px-6">
                    <div className="space-y-24">
                        {services.map((service, index) => (
                            <div key={service.id} id={service.id} className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                                    <div className="bg-primary-gold/10 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                                        <service.icon className="text-primary-gold" size={36} />
                                    </div>
                                    <h2 className="text-3xl font-bold text-primary-navy mb-4">{service.title}</h2>
                                    <p className="text-dark-grey mb-6 leading-relaxed">{service.description}</p>
                                    <ul className="space-y-3 mb-8">
                                        {service.details.map((detail, idx) => (
                                            <li key={idx} className="flex items-start gap-3">
                                                <CheckCircle className="text-primary-gold flex-shrink-0 mt-1" size={18} />
                                                <span className="text-dark-grey text-sm">{detail}</span>
                                            </li>
                                        ))}
                                    </ul>
                                    <Link href="/contact">
                                        <button className="bg-primary-gold text-white px-8 py-3 rounded-full font-bold uppercase text-sm hover:bg-primary-navy transition-all">
                                            Get Legal Advice
                                        </button>
                                    </Link>
                                </div>
                                <div className={`relative h-[400px] ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                                    <Image src={service.image} alt={service.title} fill className="object-cover rounded-lg shadow-xl" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
}
