import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBars, FaTimes } from 'react-icons/fa';
import Button from '../common/Button';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => setIsOpen(!isOpen);

    const navLinks = [
        { name: 'Home', path: '/' },

        { name: 'Gallery', path: '/gallery' },

        { name: 'Contact', path: '/contact' },
    ];

    return (
        <nav className="fixed w-full z-50 glass transition-all duration-300 top-0 left-0">
            <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                {/* Logo */}
                <Link to="/" className="text-3xl md:text-4xl font-bold font-[var(--font-heading)] text-gradient">
                    NEXUS SALON
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center space-x-8">
                    <NavLink
                        to="/"
                        className={({ isActive }) =>
                            `text-sm font-medium tracking-wide hover:text-[var(--color-gold)] transition-colors ${isActive ? 'text-[var(--color-gold)]' : 'text-gray-300'}`
                        }
                    >
                        Home
                    </NavLink>



                    {[
                        { name: 'Gallery', path: '/gallery' },

                        { name: 'Contact', path: '/contact' },
                    ].map((link) => (
                        <NavLink
                            key={link.name}
                            to={link.path}
                            className={({ isActive }) =>
                                `text-sm font-medium tracking-wide hover:text-[var(--color-gold)] transition-colors ${isActive ? 'text-[var(--color-gold)]' : 'text-gray-300'}`
                            }
                        >
                            {link.name}
                        </NavLink>
                    ))}
                </div>

                {/* Mobile Menu Icon */}
                <div className="md:hidden">
                    <button onClick={toggleMenu} className="text-2xl text-[var(--color-gold)]">
                        {isOpen ? <FaTimes /> : <FaBars />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-[var(--bg-charcoal)] border-t border-gray-800 overflow-hidden"
                    >
                        <div className="flex flex-col p-6 space-y-4 text-center">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    onClick={toggleMenu}
                                    className="text-lg text-white hover:text-[var(--color-gold)]"
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <div className="pt-4">
                                <Button variant="primary" onClick={toggleMenu} className="w-full">
                                    Book Appointment
                                </Button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
