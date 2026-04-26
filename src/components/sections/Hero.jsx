import { motion } from 'framer-motion';
import React from 'react';

import { ArrowRight } from 'lucide-react';

const Hero = () => {
    return (
        <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
            {/* Background Elements */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-primary to-primary z-0"></div>
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
            </div>

            <div className="container mx-auto px-6 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="text-secondary font-medium tracking-widest mb-4 uppercase">Bits of Future</h2>
                    <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                        Empowering businesses through <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-accent">
                            Design, Innovation & Tech
                        </span>
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10">
                        Creative agency — design, web, 3D, video & corporate solutions. We build memorable brands and visual experiences that convert.
                    </p>

                    <div className="flex flex-col md:flex-row gap-4 justify-center">
                        <a
                            href="#services"
                            className="px-8 py-4 bg-secondary hover:bg-blue-600 text-primary rounded-full font-bold text-lg transition-all transform hover:scale-105 flex items-center justify-center gap-2 shadow-lg shadow-secondary/20"
                        >
                            Our Services
                            <ArrowRight size={20} />
                        </a>
                        <a
                            href="#contact"
                            className="px-8 py-4 border border-gray-300 dark:border-gray-600 hover:border-secondary hover:text-secondary text-gray-700 dark:text-gray-300 rounded-full font-bold text-lg transition-all"
                        >
                            Get in Touch
                        </a>
                    </div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
                className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
            >
                <div className="w-6 h-10 border-2 border-gray-500 rounded-full flex justify-center p-1">
                    <motion.div
                        animate={{ y: [0, 12, 0] }}
                        transition={{ repeat: Infinity, duration: 1.5 }}
                        className="w-1 h-1 bg-secondary rounded-full"
                    />
                </div>
            </motion.div>
        </section>
    );
};

export default Hero;
