import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import {  AnimatePresence , motion } from "framer-motion";
import { HashLink } from 'react-router-hash-link';
import ThemeToggle from './ThemeToggle';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', href: '/#hero' },
        { name: 'About', href: '/#about' },
        { name: 'Services', href: '/#services' },
        { name: 'Portfolio', href: '/#portfolio' },
        { name: 'Contact', href: '/#contact' },
    ];

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-primary/90 backdrop-blur-md py-4 shadow-lg' : 'bg-transparent py-6'}`}>
            <div className="container mx-auto px-6 flex justify-between items-center">
                <HashLink smooth to="/#hero" className="flex items-center gap-2">
                    <img src="https://www.byteengrs.com/img/logo.png" alt="Byte Engineers" className="h-10" />
                </HashLink>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <HashLink
                            key={link.name}
                            smooth
                            to={link.href}
                            className="text-gray-300 hover:text-secondary transition-colors text-sm font-medium tracking-wide"
                        >
                            {link.name.toUpperCase()}
                        </HashLink>
                    ))}
                    <HashLink
                        smooth
                        to="/#contact"
                        className="px-6 py-2 bg-secondary hover:bg-blue-600 text-primary rounded-full font-medium transition-all transform hover:scale-105"
                    >
                        Get Started
                    </HashLink>
                    <ThemeToggle />
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-white"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-primary/95 backdrop-blur-lg border-t border-gray-800 overflow-hidden"
                    >
                        <div className="flex flex-col items-center py-8 gap-6">
                            {navLinks.map((link) => (
                                <HashLink
                                    key={link.name}
                                    smooth
                                    to={link.href}
                                    onClick={() => setIsOpen(false)}
                                    className="text-xl text-gray-300 hover:text-secondary font-medium"
                                >
                                    {link.name}
                                </HashLink>
                            ))}
                            <ThemeToggle />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav >
    );
};

export default Navbar;
