import { motion } from 'framer-motion';
import React from 'react';

import { Palette, Globe, Box, Video, TrendingUp, MonitorPlay, Layout, Megaphone } from 'lucide-react';

import { Link } from 'react-router-dom';

const Services = () => {
    const services = [
        {
            icon: Palette,
            title: "Branding & Logo Design",
            description: "Memorable logos and cohesive brand identities that define your business.",
            slug: "branding-logo-design"
        },
        {
            icon: Globe,
            title: "Web Design & Development",
            description: "Modern, fast, and responsive websites that elevate your online presence.",
            slug: "web-design-development"
        },
        {
            icon: Layout,
            title: "UI/UX Design",
            description: "Intuitive and engaging user interfaces that enhance user experience and satisfaction.",
            slug: "ui-ux-design"
        },
        {
            icon: Box,
            title: "3D Interior Design",
            description: "Realistic and detailed 3D visualizations for creative design projects.",
            slug: "3d-interior-design"
        },
        {
            icon: Video,
            title: "Video Editing",
            description: "Professional edits with precise color grading and effects.",
            slug: "video-editing"
        },
        {
            icon: Megaphone,
            title: "Digital Marketing",
            description: "Strategic marketing campaigns to grow your audience and increase brand awareness.",
            slug: "digital-marketing"
        },
        {
            icon: TrendingUp,
            title: "Lead Generation",
            description: "Data-driven strategies to reach your ideal clients and boost conversions.",
            slug: "lead-generation"
        },
        {
            icon: MonitorPlay,
            title: "Corporate Presentation",
            description: "Impactful layouts and professional presentation design.",
            slug: "corporate-presentation"
        }
    ];

    return (
        <section id="services" className="py-20 bg-white dark:bg-primary relative transition-colors duration-300">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-secondary font-medium tracking-widest mb-2 uppercase">Our Expertise</h2>
                    <h3 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">What We Do Best</h3>
                </div>

                <div className="flex flex-wrap justify-center gap-8">
                    {services.map((service, index) => (
                        <Link to={`/services/${service.slug}`} key={index} className="block w-full md:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.5rem)]">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1, duration: 0.5 }}
                                whileHover={{ y: -10 }}
                                className="bg-gray-50 dark:bg-gray-900/50 backdrop-blur-sm p-8 rounded-2xl border border-gray-200 dark:border-gray-800 hover:border-secondary/50 transition-all group h-full shadow-lg dark:shadow-none"
                            >
                                <div className="w-14 h-14 bg-white dark:bg-gray-800 rounded-xl flex items-center justify-center mb-6 group-hover:bg-secondary transition-colors shadow-md dark:shadow-none">
                                    <service.icon className="text-secondary dark:text-white group-hover:text-white transition-colors" size={28} />
                                </div>
                                <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-4">{service.title}</h4>
                                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                                    {service.description}
                                </p>
                            </motion.div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
