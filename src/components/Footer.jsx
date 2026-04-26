import React from 'react';
import { Code2, Facebook, Twitter, Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { HashLink } from 'react-router-hash-link';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-gray-100 dark:bg-black text-gray-900 dark:text-white pt-20 pb-10 border-t border-gray-200 dark:border-gray-800 transition-colors duration-300">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    <div className="col-span-1 md:col-span-2">
                        <div className="flex items-center gap-2 text-2xl font-bold text-gray-900 dark:text-white mb-6">
                            <Code2 className="text-secondary" size={32} />
                            <span>Byte<span className="text-secondary">Engineers</span></span>
                        </div>
                        <p className="text-gray-600 dark:text-gray-400 max-w-md mb-8">
                            Empowering businesses through design, innovation, and technology. We build memorable brands and digital experiences.
                        </p>
                        <div className="flex gap-4">
                            {[Facebook, Twitter, Instagram, Linkedin].map((Icon, index) => (
                                <a key={index} href="#" className="w-10 h-10 rounded-full bg-white dark:bg-gray-800 flex items-center justify-center hover:bg-secondary transition-colors shadow-sm dark:shadow-none">
                                    <Icon size={20} />
                                </a>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 className="text-gray-900 dark:text-white font-bold mb-4">Services</h4>
                        <ul className="space-y-2">
                            <li><Link to="/services/web-design-development" className="text-gray-600 dark:text-gray-400 hover:text-secondary transition-colors">Web Design & Development</Link></li>
                            <li><Link to="/services/ui-ux-design" className="text-gray-600 dark:text-gray-400 hover:text-secondary transition-colors">UI/UX Design</Link></li>
                            <li><Link to="/services/branding-logo-design" className="text-gray-600 dark:text-gray-400 hover:text-secondary transition-colors">Branding & Logo Design</Link></li>
                            <li><Link to="/services/digital-marketing" className="text-gray-600 dark:text-gray-400 hover:text-secondary transition-colors">Digital Marketing</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-gray-900 dark:text-white font-bold mb-4">Contact</h4>
                        <ul className="space-y-4 text-gray-600 dark:text-gray-400">
                            <li className="flex items-start gap-3">
                                <MapPin className="text-secondary shrink-0" size={20} />
                                <span>Dhaka, Bangladesh</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="text-secondary shrink-0" size={20} />
                                <span>+880 1719 319072</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="text-secondary shrink-0" size={20} />
                                <span>info@byteengrs.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-200 dark:border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-500 text-sm">
                    <p>© 2025 Byte Engineers. All Rights Reserved.</p>
                    <div className="flex gap-6">
                        <Link to="/privacy-policy" className="hover:text-gray-900 dark:hover:text-white">Privacy Policy</Link>
                        <Link to="/terms-of-service" className="hover:text-gray-900 dark:hover:text-white">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
