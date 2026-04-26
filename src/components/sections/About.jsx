import { motion } from 'framer-motion';
import React from 'react';

import { CheckCircle } from 'lucide-react';

const About = () => {
    const features = [
        "Strategic Design Thinking",
        "Cutting-edge Technology",
        "Data-Driven Results",
        "Global Partnership Network"
    ];

    return (
        <section id="about" className="py-20 bg-black relative overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="max-w-4xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-secondary font-medium tracking-widest mb-2 uppercase">About Us</h2>
                        <h3 className="text-3xl md:text-4xl font-bold mb-6 text-white">
                            We blend design, strategy, and engineering.
                        </h3>
                        <p className="text-gray-400 mb-8 leading-relaxed">
                            At Byte Engineers, we help businesses stand out online and offline. We build memorable brands, fast websites, and visual experiences that convert. Our team of experts is dedicated to delivering excellence in every pixel and line of code.
                        </p>

                        <div className="flex flex-wrap justify-center gap-6 mb-10">
                            {features.map((feature, index) => (
                                <div key={index} className="flex items-center gap-3">
                                    <CheckCircle className="text-secondary shrink-0" size={20} />
                                    <span className="text-gray-300">{feature}</span>
                                </div>
                            ))}
                        </div>

                        <div className="flex justify-center items-center gap-8">
                            <div>
                                <div className="text-4xl font-bold text-white">5+</div>
                                <div className="text-sm text-gray-400">Years of Experience</div>
                            </div>
                            <div className="w-px h-12 bg-gray-700"></div>
                            <div>
                                <div className="text-4xl font-bold text-white">100+</div>
                                <div className="text-sm text-gray-400">Projects Completed</div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
