import { motion } from 'framer-motion';
import React, { useState } from 'react';

import { Lock, Save, AlertCircle, CheckCircle } from 'lucide-react';
import api from '../../services/api';

const Settings = () => {
    const [formData, setFormData] = useState({
        current_password: '',
        new_password: '',
        confirm_password: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(null);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
        // Clear errors when user types
        if (error) setError(null);
        if (success) setSuccess(null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        setSuccess(null);

        if (formData.new_password !== formData.confirm_password) {
            setError("New passwords don't match");
            setLoading(false);
            return;
        }

        if (formData.new_password.length < 6) {
            setError("New password must be at least 6 characters long");
            setLoading(false);
            return;
        }

        try {
            const response = await api.post('/auth/change-password', {
                current_password: formData.current_password,
                new_password: formData.new_password
            });

            if (response.data.success) {
                setSuccess('Password updated successfully');
                setFormData({
                    current_password: '',
                    new_password: '',
                    confirm_password: ''
                });
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to update password');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-white mb-2">Settings</h1>
                <p className="text-gray-400">Manage your account preferences</p>
            </div>

            <div className="max-w-2xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-gray-900 rounded-xl border border-gray-800 p-8"
                >
                    <div className="flex items-center gap-4 mb-8">
                        <div className="p-3 bg-secondary/10 rounded-full text-secondary">
                            <Lock size={24} />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-white">Change Password</h2>
                            <p className="text-gray-400 text-sm">Update your admin password</p>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block text-gray-300 mb-2 text-sm font-medium">Current Password</label>
                            <input
                                type="password"
                                name="current_password"
                                value={formData.current_password}
                                onChange={handleChange}
                                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-secondary transition-colors"
                                placeholder="Enter current password"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-gray-300 mb-2 text-sm font-medium">New Password</label>
                            <input
                                type="password"
                                name="new_password"
                                value={formData.new_password}
                                onChange={handleChange}
                                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-secondary transition-colors"
                                placeholder="Enter new password"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-gray-300 mb-2 text-sm font-medium">Confirm New Password</label>
                            <input
                                type="password"
                                name="confirm_password"
                                value={formData.confirm_password}
                                onChange={handleChange}
                                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-secondary transition-colors"
                                placeholder="Confirm new password"
                                required
                            />
                        </div>

                        {error && (
                            <div className="bg-red-500/10 border border-red-500 rounded-lg p-4 flex items-center gap-3 text-red-500">
                                <AlertCircle size={20} />
                                <span>{error}</span>
                            </div>
                        )}

                        {success && (
                            <div className="bg-green-500/10 border border-green-500 rounded-lg p-4 flex items-center gap-3 text-green-500">
                                <CheckCircle size={20} />
                                <span>{success}</span>
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-secondary hover:bg-blue-600 text-primary font-bold py-3 rounded-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? (
                                <span>Updating...</span>
                            ) : (
                                <>
                                    <Save size={20} />
                                    <span>Update Password</span>
                                </>
                            )}
                        </button>
                    </form>
                </motion.div>
            </div>
        </div>
    );
};

export default Settings;
