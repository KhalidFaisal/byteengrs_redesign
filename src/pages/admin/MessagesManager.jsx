import { motion } from 'framer-motion';
import React, { useState, useEffect } from 'react';

import { Search, Trash2, Mail, CheckCircle, XCircle } from 'lucide-react';
import api from '../../services/api';

const MessagesManager = () => {
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchMessages();
    }, []);

    const fetchMessages = async () => {
        try {
            const response = await api.get('/messages');
            if (response.data.success) {
                setMessages(response.data.data);
            }
        } catch (error) {
            console.error('Failed to fetch messages:', error);
            setError('Failed to load messages. Please try refreshing.');
        } finally {
            setLoading(false);
        }
    };

    const handleMarkAsRead = async (id) => {
        try {
            await api.post(`/messages/${id}/read`);
            // Optimistic update
            setMessages(messages.map(msg =>
                msg.id === id ? { ...msg, is_read: 1 } : msg
            ));
        } catch (error) {
            console.error('Failed to mark message as read:', error);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this message?')) {
            try {
                await api.delete(`/messages/${id}`);
                setMessages(messages.filter(msg => msg.id !== id));
            } catch (error) {
                console.error('Failed to delete message:', error);
            }
        }
    };

    const filteredMessages = messages.filter(msg =>
        msg.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        msg.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        msg.subject?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) {
        return <div className="text-white text-center mt-10">Loading messages...</div>;
    }

    if (error) {
        return <div className="text-red-500 text-center mt-10">{error}</div>;
    }

    return (
        <div>
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-white mb-2">Messages</h1>
                <p className="text-gray-400">View and manage client inquiries</p>
            </div>

            <div className="bg-gray-900 rounded-xl border border-gray-800 p-6 mb-8">
                <div className="relative">
                    <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500" size={20} />
                    <input
                        type="text"
                        placeholder="Search messages..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full bg-gray-800 border border-gray-700 rounded-lg pl-12 pr-4 py-3 text-white focus:outline-none focus:border-secondary transition-colors"
                    />
                </div>
            </div>

            <div className="space-y-4">
                {filteredMessages.length === 0 ? (
                    <div className="text-center text-gray-500 py-10">
                        No messages found.
                    </div>
                ) : (
                    filteredMessages.map((message) => {
                        const isRead = message.is_read == 1 || message.is_read === '1' || message.is_read === true;

                        return (
                            <motion.div
                                key={message.id}
                                layout
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className={`bg-gray-900 border ${isRead ? 'border-gray-800' : 'border-secondary/50'
                                    } rounded-xl p-6 transition-colors`}
                            >
                                <div className="flex flex-col md:flex-row justify-between gap-4 mb-4">
                                    <div className="flex items-start gap-4">
                                        <div className={`p-3 rounded-full ${isRead ? 'bg-gray-800 text-gray-500' : 'bg-secondary/10 text-secondary'
                                            }`}>
                                            <Mail size={24} />
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-bold text-white">{message.subject || 'No Subject'}</h3>
                                            <div className="flex flex-wrap gap-2 text-sm text-gray-400 mt-1">
                                                <span className="font-medium text-gray-300">{message.name}</span>
                                                <span>•</span>
                                                <span>{message.email}</span>
                                                <span>•</span>
                                                <span>{new Date(message.created_at).toLocaleDateString()}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        {!isRead && (
                                            <button
                                                onClick={() => handleMarkAsRead(message.id)}
                                                className="flex items-center gap-2 px-4 py-2 bg-secondary/10 text-secondary hover:bg-secondary/20 rounded-lg transition-colors font-medium"
                                                title="Mark as Read"
                                            >
                                                <CheckCircle size={18} />
                                                <span>Mark Read</span>
                                            </button>
                                        )}
                                        <button
                                            onClick={() => handleDelete(message.id)}
                                            className="p-2 text-red-500 hover:bg-red-500/10 rounded-lg transition-colors"
                                            title="Delete"
                                        >
                                            <Trash2 size={20} />
                                        </button>
                                    </div>
                                </div>
                                <div className="bg-gray-800/50 rounded-lg p-4 text-gray-300">
                                    {message.message}
                                </div>
                            </motion.div>
                        );
                    })
                )}
            </div>
        </div>
    );
};

export default MessagesManager;
