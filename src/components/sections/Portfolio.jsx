import { motion } from 'framer-motion';
import React, { useState, useEffect } from 'react';

import { ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '../../services/api';

const Portfolio = () => {
    const [projects, setProjects] = useState([]);

    useEffect(() => {
        const fetchProjects = async () => {
            try {
                const response = await api.get('/projects');
                if (response.data.success) {
                    // Take only the first 6 projects for the homepage
                    setProjects(response.data.data.slice(0, 6));
                }
            } catch (error) {
                console.error('Failed to fetch projects:', error);
            }
        };

        fetchProjects();
    }, []);

    return (
        <section id="portfolio" className="py-20 bg-gray-50 dark:bg-black transition-colors duration-300">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-secondary font-medium tracking-widest mb-2 uppercase">Portfolio</h2>
                    <h3 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">Recent Works</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            className="group relative overflow-hidden rounded-xl cursor-pointer shadow-lg"
                        >
                            <img
                                src={project.image}
                                alt={project.title}
                                className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                                <span className="text-secondary text-sm font-medium mb-2">{project.category}</span>
                                <h4 className="text-xl font-bold text-white mb-2">{project.title}</h4>
                                <div className="flex items-center gap-2 text-gray-300 text-sm">
                                    View Project <ExternalLink size={16} />
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="text-center mt-12">
                    <Link to="/projects" className="inline-block px-8 py-3 border border-gray-300 dark:border-gray-700 hover:border-secondary hover:text-secondary text-gray-700 dark:text-white rounded-full transition-all">
                        View All Projects
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default Portfolio;
