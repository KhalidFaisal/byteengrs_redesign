import { motion } from 'framer-motion';
import React, { useState, useEffect } from 'react';

import { Plus, Search, Edit2, Trash2, X, Image as ImageIcon, Upload, Loader } from 'lucide-react';
import api from '../../services/api';

const ProjectsManager = () => {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [currentProject, setCurrentProject] = useState(null);
    const [imageFile, setImageFile] = useState(null);
    const [uploading, setUploading] = useState(false);

    const categories = [
        "Web Development",
        "Mobile App",
        "UI/UX Design",
        "Digital Marketing",
        "Branding",
        "Video Editing",
        "3D Interior Design",
        "Lead Generation",
        "Software Development"
    ];

    const [formData, setFormData] = useState({
        title: '',
        category: categories[0],
        description: '',
        image: '',
        tags: '',
        status: 'in-progress'
    });

    useEffect(() => {
        fetchProjects();
    }, []);

    const fetchProjects = async () => {
        try {
            const response = await api.get('/projects');
            if (response.data.success) {
                setProjects(response.data.data);
            }
        } catch (error) {
            console.error('Failed to fetch projects:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImageFile(file);
            // Create preview URL
            const previewUrl = URL.createObjectURL(file);
            setFormData(prev => ({
                ...prev,
                image: previewUrl // Temporary preview
            }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setUploading(true);

        try {
            let imageUrl = formData.image;

            // Upload image if a file is selected
            if (imageFile) {
                const uploadData = new FormData();
                uploadData.append('image', imageFile);

                const uploadResponse = await api.post('/upload', uploadData, {
                    headers: {
                        'Content-Type': 'multipart/form-data'
                    }
                });

                if (uploadResponse.data.success) {
                    imageUrl = uploadResponse.data.data.url;
                }
            }

            const projectData = {
                ...formData,
                image: imageUrl,
                tags: formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag)
            };

            if (currentProject) {
                await api.put(`/projects/${currentProject.id}`, projectData);
            } else {
                await api.post('/projects', projectData);
            }

            fetchProjects();
            closeModal();
        } catch (error) {
            console.error('Failed to save project:', error);
            alert('Failed to save project. Please try again.');
        } finally {
            setUploading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this project?')) {
            try {
                await api.delete(`/projects/${id}`);
                fetchProjects();
            } catch (error) {
                console.error('Failed to delete project:', error);
            }
        }
    };

    const openModal = (project = null) => {
        if (project) {
            setCurrentProject(project);
            setFormData({
                title: project.title,
                category: project.category,
                description: project.description,
                image: project.image,
                tags: Array.isArray(project.tags) ? project.tags.join(', ') : project.tags,
                status: project.status
            });
        } else {
            setCurrentProject(null);
            setFormData({
                title: '',
                category: categories[0],
                description: '',
                image: '',
                tags: '',
                status: 'in-progress'
            });
        }
        setImageFile(null);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setCurrentProject(null);
        setImageFile(null);
    };

    const filteredProjects = projects.filter(project =>
        project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.category.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) {
        return <div className="text-white text-center mt-10">Loading projects...</div>;
    }

    return (
        <div>
            <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2">Projects Manager</h1>
                    <p className="text-gray-400">Manage your portfolio items</p>
                </div>
                <button
                    onClick={() => openModal()}
                    className="bg-secondary hover:bg-blue-600 text-primary font-bold py-3 px-6 rounded-lg transition-colors flex items-center gap-2"
                >
                    <Plus size={20} />
                    Add New Project
                </button>
            </div>

            <div className="bg-gray-900 rounded-xl border border-gray-800 p-6 mb-8">
                <div className="relative">
                    <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500" size={20} />
                    <input
                        type="text"
                        placeholder="Search projects..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full bg-gray-800 border border-gray-700 rounded-lg pl-12 pr-4 py-3 text-white focus:outline-none focus:border-secondary transition-colors"
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProjects.map((project) => (
                    <motion.div
                        key={project.id}
                        layout
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden group"
                    >
                        <div className="relative h-48 overflow-hidden">
                            <img
                                src={project.image}
                                alt={project.title}
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                onError={(e) => { e.target.src = 'https://via.placeholder.com/400x300?text=No+Image'; }}
                            />
                            <div className="absolute top-4 right-4">
                                <span className={`px-3 py-1 rounded-full text-xs font-medium ${project.status === 'completed' ? 'bg-green-500/20 text-green-500' : 'bg-yellow-500/20 text-yellow-500'
                                    }`}>
                                    {project.status === 'completed' ? 'Completed' : 'In Progress'}
                                </span>
                            </div>
                        </div>
                        <div className="p-6">
                            <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                            <p className="text-secondary text-sm mb-4">{project.category}</p>
                            <p className="text-gray-400 text-sm mb-4 line-clamp-2">{project.description}</p>

                            <div className="flex flex-wrap gap-2 mb-6">
                                {Array.isArray(project.tags) && project.tags.map((tag, index) => (
                                    <span key={index} className="bg-gray-800 text-gray-400 px-2 py-1 rounded text-xs">
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            <div className="flex gap-3">
                                <button
                                    onClick={() => openModal(project)}
                                    className="flex-1 bg-gray-800 hover:bg-gray-700 text-white py-2 rounded-lg transition-colors flex items-center justify-center gap-2"
                                >
                                    <Edit2 size={16} /> Edit
                                </button>
                                <button
                                    onClick={() => handleDelete(project.id)}
                                    className="flex-1 bg-red-500/10 hover:bg-red-500/20 text-red-500 py-2 rounded-lg transition-colors flex items-center justify-center gap-2"
                                >
                                    <Trash2 size={16} /> Delete
                                </button>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {isModalOpen && (
                <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-gray-900 border border-gray-800 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
                    >
                        <div className="p-6 border-b border-gray-800 flex justify-between items-center sticky top-0 bg-gray-900 z-10">
                            <h2 className="text-2xl font-bold text-white">
                                {currentProject ? 'Edit Project' : 'Add New Project'}
                            </h2>
                            <button onClick={closeModal} className="text-gray-400 hover:text-white">
                                <X size={24} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="p-6 space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-gray-300 mb-2 text-sm font-medium">Project Title</label>
                                    <input
                                        type="text"
                                        name="title"
                                        value={formData.title}
                                        onChange={handleInputChange}
                                        className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-secondary"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-gray-300 mb-2 text-sm font-medium">Category</label>
                                    <select
                                        name="category"
                                        value={formData.category}
                                        onChange={handleInputChange}
                                        className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-secondary"
                                    >
                                        {categories.map((cat, index) => (
                                            <option key={index} value={cat}>{cat}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-gray-300 mb-2 text-sm font-medium">Description</label>
                                <textarea
                                    name="description"
                                    value={formData.description}
                                    onChange={handleInputChange}
                                    rows="4"
                                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-secondary"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-gray-300 mb-2 text-sm font-medium">Project Image</label>
                                <div className="space-y-4">
                                    {/* Image Preview */}
                                    {formData.image && (
                                        <div className="relative w-full h-48 bg-gray-800 rounded-lg overflow-hidden">
                                            <img
                                                src={formData.image}
                                                alt="Preview"
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                    )}

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {/* File Upload */}
                                        <div className="relative">
                                            <input
                                                type="file"
                                                accept="image/*"
                                                onChange={handleFileChange}
                                                className="hidden"
                                                id="image-upload"
                                            />
                                            <label
                                                htmlFor="image-upload"
                                                className="flex items-center justify-center gap-2 w-full bg-gray-800 hover:bg-gray-700 border border-gray-700 border-dashed rounded-lg px-4 py-3 text-gray-300 cursor-pointer transition-colors"
                                            >
                                                <Upload size={20} />
                                                <span>Upload Image</span>
                                            </label>
                                        </div>

                                        {/* URL Input */}
                                        <div className="relative">
                                            <ImageIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" size={20} />
                                            <input
                                                type="url"
                                                name="image"
                                                value={formData.image}
                                                onChange={handleInputChange}
                                                placeholder="Or enter image URL"
                                                className="w-full bg-gray-800 border border-gray-700 rounded-lg pl-10 pr-4 py-3 text-white focus:outline-none focus:border-secondary"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-gray-300 mb-2 text-sm font-medium">Tags (comma separated)</label>
                                    <input
                                        type="text"
                                        name="tags"
                                        value={formData.tags}
                                        onChange={handleInputChange}
                                        placeholder="React, Node.js, Design"
                                        className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-secondary"
                                    />
                                </div>
                                <div>
                                    <label className="block text-gray-300 mb-2 text-sm font-medium">Status</label>
                                    <select
                                        name="status"
                                        value={formData.status}
                                        onChange={handleInputChange}
                                        className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-secondary"
                                    >
                                        <option value="in-progress">In Progress</option>
                                        <option value="completed">Completed</option>
                                    </select>
                                </div>
                            </div>

                            <div className="flex justify-end gap-4 pt-4 border-t border-gray-800">
                                <button
                                    type="button"
                                    onClick={closeModal}
                                    className="px-6 py-3 bg-gray-800 hover:bg-gray-700 text-white rounded-lg transition-colors"
                                    disabled={uploading}
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="px-6 py-3 bg-secondary hover:bg-blue-600 text-primary font-bold rounded-lg transition-colors flex items-center gap-2"
                                    disabled={uploading}
                                >
                                    {uploading ? (
                                        <>
                                            <Loader className="animate-spin" size={20} />
                                            Saving...
                                        </>
                                    ) : (
                                        currentProject ? 'Update Project' : 'Create Project'
                                    )}
                                </button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            )}
        </div>
    );
};

export default ProjectsManager;
