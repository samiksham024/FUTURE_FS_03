import React from 'react';
import { Link } from 'react-router-dom';
import { FaInstagram, FaFacebookF, FaTwitter, FaWhatsapp } from 'react-icons/fa';
import Button from '../common/Button';

const Footer = () => {
    return (
        <footer className="bg-[var(--bg-dark)] border-t border-gray-800 pt-16 pb-8">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    {/* Brand */}
                    <div>
                        <Link to="/" className="text-2xl font-bold font-[var(--font-heading)] text-gradient mb-6 block">
                            NEXUS SALON
                        </Link>
                        <p className="text-gray-400 mb-6">
                            Elevating beauty and wellness with premium care and expert styling.
                        </p>

                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-bold mb-6 text-white">Quick Links</h3>
                        <ul className="space-y-3">
                            {['Home', 'Services', 'Gallery', 'Careers', 'Contact'].map((item) => (
                                <li key={item}>
                                    <Link to={`/${item.toLowerCase()}`} className="text-gray-400 hover:text-[var(--color-gold)] transition-colors">
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h3 className="text-lg font-bold mb-6 text-white">Services</h3>
                        <ul className="space-y-3">
                            {['Haircut & Styling', 'Bridal Makeup', 'Skin Treatment', 'Spa & Massage'].map((item) => (
                                <li key={item} className="text-gray-400 hover:text-[var(--color-gold)] transition-colors cursor-pointer">
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Newsletter / Contact */}
                    <div>
                        <h3 className="text-lg font-bold mb-6 text-white">Contact Us</h3>
                        <p className="text-gray-400 mb-2">123 Luxury Lane, Cityville</p>
                        <p className="text-gray-400 mb-2">+1 (555) 123-4567</p>
                        <p className="text-gray-400 mb-6">info@nexussalon.com</p>
                        <Button variant="outline" className="!py-2 !px-6 text-sm">Get Directions</Button>
                    </div>
                </div>

                <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
                    <p>&copy; {new Date().getFullYear()} Nexus Salon. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
