import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../components/common/Button';
import { FaCut, FaGem, FaSpa, FaStar, FaLeaf, FaTimes, FaGift, FaRing } from 'react-icons/fa';
import RevealOnScroll from '../components/common/RevealOnScroll';

// Placeholder or imported images
import aboutImage from '../assets/images/about-salon.png';
import heroBg from '../assets/images/hero-bg.png';

const Home = () => {
    const [selectedService, setSelectedService] = useState(null);
    return (
        <div className="home">
            {/* Hero Section */}
            <section className="relative h-screen flex items-center justify-center overflow-hidden">
                {/* Background Image Overlay */}
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-black/60 z-10"></div>
                    <img
                        src={heroBg}
                        alt="Salon Interior"
                        className="w-full h-full object-cover"
                    />
                </div>

                <div className="container relative z-20 text-center px-4">
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-5xl md:text-7xl font-bold mb-6 font-[var(--font-heading)]"
                    >
                        Welcome to <span className="text-gradient">Nexus Salon</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-xl md:text-2xl text-gray-300 mb-10 max-w-2xl mx-auto"
                    >
                        Where Style Meets Perfection. Experience luxury, expert styling, and premium care.
                    </motion.p>
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="flex flex-col md:flex-row justify-center gap-4"
                    >


                    </motion.div>
                </div>
            </section>

            {/* About Section */}
            <section className="py-20 bg-[var(--bg-dark)]">
                <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
                    <RevealOnScroll>
                        <h2 className="section-title text-left">Redefining Beauty</h2>
                        <p className="text-gray-400 mb-6 leading-relaxed">
                            At Nexus Salon, we believe that beauty is an art form. Our team of expert stylists and therapists are dedicated to providing you with a personalized experience that enhances your natural beauty.
                        </p>
                        <p className="text-gray-400 mb-8 leading-relaxed">
                            Step into our world of luxury and relaxation. From precision haircuts to rejuvenating spa treatments, every service is designed to make you look and feel your absolute best.
                        </p>
                        <Button variant="outline">Learn More</Button>
                    </RevealOnScroll>
                    <RevealOnScroll delay={0.2}>
                        <div className="h-96 bg-[var(--bg-charcoal)] rounded-lg relative overflow-hidden glass hover:scale-[1.02] transition-transform duration-500 group">
                            <img
                                src={aboutImage}
                                alt="Luxury Salon Interior"
                                className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-500"
                            />
                        </div>
                    </RevealOnScroll>
                </div>
            </section>

            {/* Services Preview */}
            <section className="py-20 bg-[var(--bg-charcoal)]">
                <div className="container mx-auto px-4">
                    <RevealOnScroll>
                        <h2 className="section-title">Our Services</h2>
                        <p className="section-subtitle">Curated treatments for your hair, skin, and body.</p>
                    </RevealOnScroll>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            {
                                icon: <FaCut />,
                                title: "Hair Styling",
                                desc: "Expert cuts, coloring, and styling.",
                                details: [
                                    "Hair cut",
                                    "Gel polish / Nail art",
                                    "Wash + Style",
                                    "Oil Spa",
                                    "Smart Bond",
                                    "Power Mix",
                                    "Hair Color & Highlights",
                                    "Keratin & Smoothening"
                                ]
                            },
                            {
                                icon: <FaGem />,
                                title: "Bridal",
                                desc: "Radiant looks for your special day.",
                                details: [
                                    "Bridal Makeup",
                                    "Bridal Hair Styling",
                                    "Pre-bridal Skin Treatments",
                                    "Pre-bridal Hair Treatments",
                                    "Bridal Mehendi",
                                    "Bridal Nail Art",
                                    "Bridal Shower Package",
                                    "Bridal Makeup Trial",
                                    "Bridal Hair Trial",
                                    "Bridal Saree Draping",
                                    "Bridal Jewelry Consultation",
                                    "Bridal Lehenga Drape"
                                ]
                            },
                            {
                                icon: <FaSpa />,
                                title: "Spa & Wellness",
                                desc: "Rejuvenating therapies for mind and body.",
                                details: [
                                    "Body Massage Therapies",
                                    "Body Scrub & Polishing",
                                    "Body Wrap Treatments",
                                    "Facial Treatments",
                                    "Hair Spa Treatments",
                                    "Scalp Therapy",
                                    "Steam Bath & Sauna",
                                    "Reflexology (Foot Therapy)"
                                ]
                            },
                            {
                                icon: <FaLeaf />,
                                title: "Skin Treatment",
                                desc: "Your Skin's Best Investment",
                                details: [
                                    "Facial",
                                    "Microdermabrasion",
                                    "Chemical Peel",
                                    "Dermaplaning",
                                    "LED Light Therapy",
                                    "Hydrafacial",
                                    "Microneedling",
                                    "Oxygen Facial",
                                    "Eyelash Extensions",
                                    "Eyebrow Tinting",
                                    "Waxing",
                                    "Massage"
                                ]
                            }
                        ].map((service, index) => (
                            <RevealOnScroll key={index} delay={index * 0.1}>
                                <motion.div
                                    whileHover={{ y: -10 }}
                                    className={`bg-[var(--bg-dark)] p-8 rounded-2xl border border-gray-800 hover:border-[var(--color-gold)] transition-colors group cursor-pointer ${service.details ? 'hover:bg-gray-800' : ''}`}
                                    onClick={() => service.details && setSelectedService(service)}
                                >
                                    <div className="text-4xl text-[var(--color-gold)] mb-6 group-hover:scale-110 transition-transform duration-300">
                                        {service.icon}
                                    </div>
                                    <h3 className="text-xl font-bold mb-4 font-[var(--font-heading)]">{service.title}</h3>
                                    <p className="text-gray-400">{service.desc}</p>
                                    {service.details && <p className="text-[var(--color-gold)] text-sm mt-4 font-bold">Click to view details &rarr;</p>}
                                </motion.div>
                            </RevealOnScroll>
                        ))}
                    </div>

                    <AnimatePresence>
                        {selectedService && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
                                onClick={() => setSelectedService(null)}
                            >
                                <motion.div
                                    initial={{ scale: 0.9, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    exit={{ scale: 0.9, opacity: 0 }}
                                    className="bg-[var(--bg-charcoal)] p-8 rounded-2xl max-w-md w-full border border-[var(--color-gold)] relative"
                                    onClick={(e) => e.stopPropagation()}
                                >
                                    <button
                                        className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
                                        onClick={() => setSelectedService(null)}
                                    >
                                        <FaTimes className="text-xl" />
                                    </button>
                                    <div className="text-4xl text-[var(--color-gold)] mb-4">
                                        {selectedService.icon}
                                    </div>
                                    <h3 className="text-2xl font-bold mb-6 font-[var(--font-heading)] text-white">{selectedService.title} Services</h3>
                                    <ul className="space-y-3">
                                        {selectedService.details.map((item, idx) => (
                                            <li key={idx} className="flex items-center text-gray-300">
                                                <span className="w-2 h-2 bg-[var(--color-gold)] rounded-full mr-3"></span>
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </motion.div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                </div>
            </section>

            {/* Offers & Packages Section */}
            <section className="py-20 bg-[var(--bg-dark)] relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--color-gold)] opacity-5 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"></div>
                <div className="container mx-auto px-4 relative z-10">
                    <RevealOnScroll>
                        <h2 className="section-title text-center">Exclusive Offers</h2>
                        <p className="section-subtitle text-center mb-12">Limited time packages designs just for you.</p>
                    </RevealOnScroll>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                        {/* Festival Offer */}
                        <RevealOnScroll delay={0.1}>
                            <motion.div
                                whileHover={{ y: -5 }}
                                className="bg-gradient-to-br from-[var(--bg-charcoal)] to-black border border-[var(--color-gold)] rounded-2xl p-8 relative overflow-hidden group"
                            >
                                <div className="absolute top-0 right-0 bg-[var(--color-gold)] text-black font-bold px-4 py-1 rounded-bl-xl">
                                    Limited Time
                                </div>
                                <div className="text-5xl text-[var(--color-gold)] mb-6 opacity-80 group-hover:scale-110 transition-transform duration-500">
                                    <FaGift />
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-2 font-[var(--font-heading)]">Festival Glow</h3>
                                <p className="text-gray-400 mb-6">Get radiant for the festive season with our special combo.</p>
                                <div className="text-3xl font-bold text-[var(--color-gold)] mb-6">
                                    Flat 20% OFF <span className="text-sm text-gray-400 font-normal block mt-1">on all facial treatments</span>
                                </div>
                                <Button
                                    variant="primary"
                                    className="w-full"
                                    onClick={() => window.open('https://wa.me/918088698003?text=Hi, I am interested in the Festival Glow offer (Flat 20% OFF).', '_blank')}
                                >
                                    Book Now
                                </Button>
                            </motion.div>
                        </RevealOnScroll>

                        {/* Bridal Package */}
                        <RevealOnScroll delay={0.2}>
                            <motion.div
                                whileHover={{ y: -5 }}
                                className="bg-gradient-to-br from-[var(--bg-charcoal)] to-black border border-gray-700 hover:border-pink-500 rounded-2xl p-8 relative overflow-hidden group transition-colors duration-300"
                            >
                                <div className="absolute top-0 right-0 bg-pink-500 text-white font-bold px-4 py-1 rounded-bl-xl">
                                    Best Seller
                                </div>
                                <div className="text-5xl text-pink-500 mb-6 opacity-80 group-hover:scale-110 transition-transform duration-500">
                                    <FaRing />
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-2 font-[var(--font-heading)]">Bridal Bliss</h3>
                                <p className="text-gray-400 mb-6">Complete bridal makeover packages for your big day.</p>
                                <ul className="space-y-2 mb-6 text-gray-300">
                                    <li className="flex items-center"><span className="text-pink-500 mr-2">✓</span> Premium Makeup</li>
                                    <li className="flex items-center"><span className="text-pink-500 mr-2">✓</span> Hair Styling & Draping</li>
                                    <li className="flex items-center"><span className="text-pink-500 mr-2">✓</span> Pre-bridal Skin Care</li>
                                </ul>
                                <Button
                                    variant="outline"
                                    className="w-full border-pink-500 text-pink-500 hover:bg-pink-500 hover:text-white"
                                    onClick={() => window.open('https://wa.me/918088698003?text=Hi, I am interested in the Bridal Bliss packages.', '_blank')}
                                >
                                    View Details
                                </Button>
                            </motion.div>
                        </RevealOnScroll>
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="py-20 bg-[var(--bg-dark)]">
                <div className="container mx-auto px-4 text-center">
                    <RevealOnScroll>
                        <h2 className="section-title">Why Choose Nexus</h2>
                        <p className="section-subtitle">Experience the difference of premium care.</p>
                    </RevealOnScroll>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        {[
                            { icon: <FaStar />, title: "Expert Stylists", desc: "Highly trained professionals." },
                            { icon: <FaGem />, title: "Premium Products", desc: "Only the best for your skin & hair." },
                            { icon: <FaSpa />, title: "Relaxing Ambience", desc: "A sanctuary of peace and luxury." },
                            { icon: <FaCut />, title: "Personalized Care", desc: "Treatments tailored to you." }
                        ].map((item, index) => (
                            <RevealOnScroll key={index} delay={index * 0.1}>
                                <div className="p-6">
                                    <div className="text-3xl text-[var(--color-gold)] mb-4 inline-block bg-[var(--bg-charcoal)] p-4 rounded-full">
                                        {item.icon}
                                    </div>
                                    <h3 className="text-lg font-bold mb-2 font-[var(--font-heading)]">{item.title}</h3>
                                    <p className="text-gray-400 text-sm">{item.desc}</p>
                                </div>
                            </RevealOnScroll>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="py-20 bg-[var(--bg-charcoal)]">
                <div className="container mx-auto px-4">
                    <h2 className="section-title">Client Love</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            { name: "Sarah J.", text: "The best salon experience I've ever had. Truly luxurious.", role: "Regular Client" },
                            { name: "Emily R.", text: "My bridal makeup was flawless. Thank you Nexus!", role: "Happy Bride" },
                            { name: "Michael T.", text: "Professional, clean, and top-notch grooming services.", role: "Customer" }
                        ].map((t, i) => (
                            <div key={i} className="bg-[var(--bg-dark)] p-8 rounded-xl relative">
                                <div className="text-[var(--color-gold)] text-4xl absolute top-4 left-4 opacity-20">"</div>
                                <p className="text-gray-300 italic mb-6 relative z-10">{t.text}</p>
                                <div>
                                    <h4 className="font-bold text-[var(--color-gold)]">{t.name}</h4>
                                    <p className="text-xs text-gray-500 uppercase tracking-wider">{t.role}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Locations */}
            <section className="py-20 bg-[var(--bg-dark)]">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="section-title">Visit Us</h2>
                    <p className="text-gray-400 mb-8">Conveniently located in prime areas.</p>
                    <div className="flex flex-wrap justify-center gap-8">
                        {["Downtown Luxury", "Westside Studio", "North Hills Spa"].map((loc) => (
                            <div key={loc} className="bg-[var(--bg-charcoal)] px-8 py-4 rounded-lg border border-gray-800 hover:border-[var(--color-gold)] transition-colors cursor-pointer">
                                <h3 className="font-bold text-white">{loc}</h3>
                            </div>
                        ))}
                    </div>
                </div>
            </section>


        </div>
    );
};

export default Home;
