// Local storage keys
const STORAGE_KEYS = {
    PROJECTS: 'admin_projects',
    MESSAGES: 'admin_messages',
    SERVICES: 'admin_services'
};

// Initialize default data if not exists
export const initializeStorage = () => {
    if (!localStorage.getItem(STORAGE_KEYS.PROJECTS)) {
        const defaultProjects = [
            {
                id: 1,
                title: "E-Commerce Platform",
                category: "Web Development",
                description: "Modern e-commerce solution with seamless checkout experience",
                image: "https://images.unsplash.com/photo-1661956602116-aa6865609028?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                tags: ["React", "Node.js", "Stripe"],
                status: "completed",
                createdAt: new Date().toISOString()
            },
            {
                id: 2,
                title: "Brand Identity Design",
                category: "Branding",
                description: "Complete brand identity for a tech startup",
                image: "https://images.unsplash.com/photo-1634942537034-2531766767d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                tags: ["Logo Design", "Brand Guidelines"],
                status: "completed",
                createdAt: new Date().toISOString()
            },
            {
                id: 3,
                title: "Mobile Banking App",
                category: "UI/UX Design",
                description: "Intuitive mobile banking experience with enhanced security",
                image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                tags: ["Mobile", "Fintech", "UX"],
                status: "completed",
                createdAt: new Date().toISOString()
            },
            {
                id: 4,
                title: "Corporate Website",
                category: "Web Development",
                description: "Professional corporate website with CMS integration",
                image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                tags: ["WordPress", "SEO", "Responsive"],
                status: "completed",
                createdAt: new Date().toISOString()
            },
            {
                id: 5,
                title: "Product Launch Campaign",
                category: "Digital Marketing",
                description: "Multi-channel marketing campaign for product launch",
                image: "https://images.unsplash.com/photo-1557838923-2985c318be48?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                tags: ["Social Media", "PPC", "Content"],
                status: "completed",
                createdAt: new Date().toISOString()
            },
            {
                id: 6,
                title: "Interior Visualization",
                category: "3D Design",
                description: "Photorealistic 3D renders for luxury apartment",
                image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                tags: ["3D Rendering", "Architecture"],
                status: "completed",
                createdAt: new Date().toISOString()
            },
            {
                id: 7,
                title: "SaaS Dashboard",
                category: "UI/UX Design",
                description: "Analytics dashboard with data visualization",
                image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                tags: ["Dashboard", "Analytics", "SaaS"],
                status: "in-progress",
                createdAt: new Date().toISOString()
            },
            {
                id: 8,
                title: "Video Production",
                category: "Video Editing",
                description: "Corporate video with motion graphics and effects",
                image: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                tags: ["Motion Graphics", "Color Grading"],
                status: "completed",
                createdAt: new Date().toISOString()
            },
            {
                id: 9,
                title: "Restaurant Branding",
                category: "Branding",
                description: "Complete branding package for restaurant chain",
                image: "https://images.unsplash.com/photo-1600607686527-6fb886090705?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                tags: ["Logo", "Menu Design", "Packaging"],
                status: "completed",
                createdAt: new Date().toISOString()
            }
        ];
        localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(defaultProjects));
    }

    if (!localStorage.getItem(STORAGE_KEYS.MESSAGES)) {
        localStorage.setItem(STORAGE_KEYS.MESSAGES, JSON.stringify([]));
    }
};

// Projects CRUD
export const getProjects = () => {
    const data = localStorage.getItem(STORAGE_KEYS.PROJECTS);
    return data ? JSON.parse(data) : [];
};

export const addProject = (project) => {
    const projects = getProjects();
    const newProject = {
        ...project,
        id: Date.now(),
        createdAt: new Date().toISOString()
    };
    projects.push(newProject);
    localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(projects));
    return newProject;
};

export const updateProject = (id, updates) => {
    const projects = getProjects();
    const index = projects.findIndex(p => p.id === id);
    if (index !== -1) {
        projects[index] = { ...projects[index], ...updates };
        localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(projects));
        return projects[index];
    }
    return null;
};

export const deleteProject = (id) => {
    const projects = getProjects();
    const filtered = projects.filter(p => p.id !== id);
    localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(filtered));
    return true;
};

// Messages CRUD
export const getMessages = () => {
    const data = localStorage.getItem(STORAGE_KEYS.MESSAGES);
    return data ? JSON.parse(data) : [];
};

export const addMessage = (message) => {
    const messages = getMessages();
    const newMessage = {
        ...message,
        id: Date.now(),
        read: false,
        createdAt: new Date().toISOString()
    };
    messages.unshift(newMessage);
    localStorage.setItem(STORAGE_KEYS.MESSAGES, JSON.stringify(messages));
    return newMessage;
};

export const markMessageAsRead = (id) => {
    const messages = getMessages();
    const index = messages.findIndex(m => m.id === id);
    if (index !== -1) {
        messages[index].read = true;
        localStorage.setItem(STORAGE_KEYS.MESSAGES, JSON.stringify(messages));
        return messages[index];
    }
    return null;
};

export const deleteMessage = (id) => {
    const messages = getMessages();
    const filtered = messages.filter(m => m.id !== id);
    localStorage.setItem(STORAGE_KEYS.MESSAGES, JSON.stringify(filtered));
    return true;
};

// Statistics
export const getStatistics = () => {
    const projects = getProjects();
    const messages = getMessages();

    return {
        totalProjects: projects.length,
        completedProjects: projects.filter(p => p.status === 'completed').length,
        totalMessages: messages.length,
        unreadMessages: messages.filter(m => !m.read).length
    };
};
