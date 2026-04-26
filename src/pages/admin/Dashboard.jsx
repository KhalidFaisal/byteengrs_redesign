import { motion } from 'framer-motion';
import React, { useState, useEffect } from 'react';

import { LayoutDashboard, Users, Briefcase, MessageSquare, ExternalLink, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '../../services/api';

const Dashboard = () => {
    const [stats, setStats] = useState({
        totalProjects: 0,
        completedProjects: 0,
        totalMessages: 0,
        unreadMessages: 0
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await api.get('/stats');
                if (response.data.success) {
                    setStats(response.data.data);
                }
            } catch (error) {
                console.error('Failed to fetch stats:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    const statCards = [
        {
            title: 'Total Projects',
            value: stats.totalProjects,
            icon: Briefcase,
            color: 'text-blue-500',
            bg: 'bg-blue-500/10'
        },
        {
            title: 'Completed',
            value: stats.completedProjects,
            icon: LayoutDashboard,
            color: 'text-green-500',
            bg: 'bg-green-500/10'
        },
        {
            title: 'Total Messages',
            value: stats.totalMessages,
            icon: MessageSquare,
            color: 'text-purple-500',
            bg: 'bg-purple-500/10'
        },
        {
            title: 'Unread',
            value: stats.unreadMessages,
            icon: MessageSquare,
            color: 'text-red-500',
            bg: 'bg-red-500/10'
        }
    ];

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="text-white">Loading stats...</div>
            </div>
        );
    }

    return (
        <div>
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
                <p className="text-gray-400">Welcome back to your admin panel.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {statCards.map((stat, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="bg-gray-900 border border-gray-800 p-6 rounded-xl"
                    >
                        <div className="flex items-center justify-between mb-4">
                            <div className={`${stat.bg} p-3 rounded-lg`}>
                                <stat.icon className={stat.color} size={24} />
                            </div>
                        </div>
                        <h3 className="text-gray-400 text-sm font-medium mb-1">{stat.title}</h3>
                        <div className="flex items-end justify-between">
                            <h2 className="text-3xl font-bold text-white">{stat.value}</h2>
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
                    <h3 className="text-xl font-bold text-white mb-6">Quick Actions</h3>
                    <div className="space-y-4">
                        <Link to="/admin/projects" className="block group">
                            <div className="bg-gray-800 hover:bg-gray-700 p-4 rounded-lg transition-colors flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className="bg-blue-500/10 p-3 rounded-lg">
                                        <Briefcase className="text-blue-500" size={20} />
                                    </div>
                                    <div>
                                        <h4 className="text-white font-medium">Manage Projects</h4>
                                        <p className="text-gray-400 text-sm">Add, edit or remove portfolio items</p>
                                    </div>
                                </div>
                                <ArrowRight className="text-gray-500 group-hover:text-white transition-colors" size={20} />
                            </div>
                        </Link>

                        <Link to="/admin/messages" className="block group">
                            <div className="bg-gray-800 hover:bg-gray-700 p-4 rounded-lg transition-colors flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className="bg-purple-500/10 p-3 rounded-lg">
                                        <MessageSquare className="text-purple-500" size={20} />
                                    </div>
                                    <div>
                                        <h4 className="text-white font-medium">View Messages</h4>
                                        <p className="text-gray-400 text-sm">Check new inquiries from clients</p>
                                    </div>
                                </div>
                                <ArrowRight className="text-gray-500 group-hover:text-white transition-colors" size={20} />
                            </div>
                        </Link>

                        <a href="/" target="_blank" rel="noopener noreferrer" className="block group">
                            <div className="bg-gray-800 hover:bg-gray-700 p-4 rounded-lg transition-colors flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className="bg-green-500/10 p-3 rounded-lg">
                                        <ExternalLink className="text-green-500" size={20} />
                                    </div>
                                    <div>
                                        <h4 className="text-white font-medium">View Website</h4>
                                        <p className="text-gray-400 text-sm">Visit the live public website</p>
                                    </div>
                                </div>
                                <ArrowRight className="text-gray-500 group-hover:text-white transition-colors" size={20} />
                            </div>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
