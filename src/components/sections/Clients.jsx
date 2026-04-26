import { motion } from 'framer-motion';
import React from 'react';

import { Hexagon, Triangle, Circle, Square, Star, Diamond } from 'lucide-react';

const Clients = () => {
    const clients = [
        { name: "TechFlow", icon: Hexagon },
        { name: "NexaCorp", icon: Triangle },
        { name: "CircleUp", icon: Circle },
        { name: "SquareOne", icon: Square },
        { name: "StarDust", icon: Star },
        { name: "DiamondEdge", icon: Diamond },
    ];

    return (
        <section id="clients" className="py-20 bg-black border-t border-gray-900">
            <div className="container mx-auto px-6 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="text-secondary font-medium tracking-widest mb-2 uppercase">Trusted By</h2>
                    <h3 className="text-3xl md:text-4xl font-bold text-white mb-12">Our Clients</h3>
                </motion.div>

                <div className="flex flex-wrap justify-center gap-12 md:gap-20 items-center opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
                    {clients.map((client, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.5 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            whileHover={{ scale: 1.1, color: '#3b82f6' }}
                            className="flex flex-col items-center gap-3 group cursor-pointer"
                        >
                            <div className="w-16 h-16 bg-gray-900 rounded-xl flex items-center justify-center group-hover:bg-gray-800 transition-colors">
                                <client.icon size={32} className="text-gray-400 group-hover:text-secondary transition-colors" />
                            </div>
                            <span className="text-gray-500 font-semibold group-hover:text-white transition-colors">{client.name}</span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Clients;
