import { motion } from 'framer-motion';
import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

import { ArrowLeft, CheckCircle } from 'lucide-react';

const serviceData = {
    "branding-logo-design": {
        title: "Branding & Logo Design",
        description: "We create memorable logos and cohesive brand identities that define your business and leave a lasting impression.",
        details: [
            "Logo Design & Redesign",
            "Brand Identity Systems",
            "Brand Guidelines",
            "Stationery Design",
            "Social Media Kits"
        ],
        image: "https://images.unsplash.com/photo-1600607686527-6fb886090705?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    },
    "web-design-development": {
        title: "Web Design & Development",
        description: "Modern, fast, and responsive websites that elevate your online presence and drive conversions.",
        details: [
            "Custom Website Design",
            "Responsive Development",
            "E-commerce Solutions",
            "CMS Integration",
            "Performance Optimization"
        ],
        image: "https://images.unsplash.com/photo-1547658719-da2b51169166?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    },
    "ui-ux-design": {
        title: "UI/UX Design",
        description: "We design intuitive and engaging interfaces that prioritize user experience, ensuring your digital products are both beautiful and easy to use.",
        details: [
            "User Research & Personas",
            "Wireframing & Prototyping",
            "Mobile App Design",
            "Web Application Design",
            "Usability Testing"
        ],
        image: "https://images.unsplash.com/photo-1586717791821-3f44a5638d48?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    },
    "3d-interior-design": {
        title: "3D Interior Design",
        description: "Realistic and detailed 3D visualizations for creative design projects, bringing your spaces to life before they exist.",
        details: [
            "Residential Interior Rendering",
            "Commercial Space Visualization",
            "3D Floor Plans",
            "Virtual Walkthroughs",
            "Furniture Modeling"
        ],
        image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    },
    "video-editing": {
        title: "Video Editing",
        description: "Professional edits with precise color grading and effects to tell your story compellingly.",
        details: [
            "Corporate Video Editing",
            "Social Media Content",
            "Promotional Videos",
            "Motion Graphics",
            "Color Grading"
        ],
        image: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    },
    "digital-marketing": {
        title: "Digital Marketing",
        description: "Comprehensive digital marketing strategies to increase your brand's visibility, drive traffic, and generate leads.",
        details: [
            "Social Media Marketing",
            "Search Engine Optimization (SEO)",
            "Pay-Per-Click (PPC) Advertising",
            "Content Marketing",
            "Email Marketing"
        ],
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    },
    "lead-generation": {
        title: "Lead Generation",
        description: "Data-driven strategies to reach your ideal clients and boost conversions, growing your business effectively.",
        details: [
            "Target Audience Research",
            "Email Marketing Campaigns",
            "LinkedIn Lead Generation",
            "Sales Funnel Optimization",
            "Performance Tracking"
        ],
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    },
    "corporate-presentation": {
        title: "Corporate Presentation",
        description: "Impactful layouts and professional presentation design that persuade and inform your stakeholders.",
        details: [
            "Investor Pitch Decks",
            "Company Profiles",
            "Sales Presentations",
            "Annual Reports",
            "Infographic Design"
        ],
        image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    }
};

const ServiceDetail = () => {
    const { slug } = useParams();
    const service = serviceData[slug];

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [slug]);

    if (!service) {
        return (
            <div className="min-h-screen flex items-center justify-center pt-20">
                <div className="text-center">
                    <h2 className="text-3xl font-bold mb-4">Service Not Found</h2>
                    <Link to="/" className="text-secondary hover:underline">Return Home</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="pt-20 min-h-screen bg-white dark:bg-primary transition-colors duration-300">
            {/* Hero Section */}
            <div className="relative h-[50vh] overflow-hidden">
                <div className="absolute inset-0 bg-black/60 z-10"></div>
                <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 z-20 flex items-center justify-center">
                    <div className="container mx-auto px-6 text-center">
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-4xl md:text-6xl font-bold text-white mb-4"
                        >
                            {service.title}
                        </motion.h1>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.2 }}
                        >
                            <Link to="/#services" className="inline-flex items-center gap-2 text-gray-300 hover:text-white transition-colors">
                                <ArrowLeft size={20} /> Back to Services
                            </Link>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Content Section */}
            <div className="container mx-auto px-6 py-20">
                <div className="max-w-4xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-secondary font-medium tracking-widest mb-2 uppercase">Overview</h2>
                            <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Why Choose This Service?</h3>
                            <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed mb-8">
                                {service.description}
                            </p>
                            <Link
                                to="/#contact"
                                className="inline-block px-8 py-4 bg-secondary hover:bg-blue-600 text-primary rounded-full font-bold text-lg transition-all transform hover:scale-105 shadow-lg shadow-secondary/20"
                            >
                                Get a Quote
                            </Link>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="bg-gray-50 dark:bg-gray-900/50 p-8 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-lg dark:shadow-none"
                        >
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">What's Included</h3>
                            <ul className="space-y-4">
                                {service.details.map((detail, index) => (
                                    <li key={index} className="flex items-start gap-3">
                                        <CheckCircle className="text-secondary shrink-0 mt-1" size={20} />
                                        <span className="text-gray-700 dark:text-gray-300">{detail}</span>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ServiceDetail;
