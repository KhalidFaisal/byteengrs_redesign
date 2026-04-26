-- Byte Engineers Database Schema
-- Run this in your MySQL database (cPanel phpMyAdmin)

-- Create users table
CREATE TABLE IF NOT EXISTS users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    email VARCHAR(100),
    name VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Create projects table
CREATE TABLE IF NOT EXISTS projects (
    id INT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(200) NOT NULL,
    category VARCHAR(100) NOT NULL,
    description TEXT NOT NULL,
    image TEXT NOT NULL,
    tags JSON,
    status ENUM('in-progress', 'completed') DEFAULT 'in-progress',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Create messages table
CREATE TABLE IF NOT EXISTS messages (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    subject VARCHAR(200),
    message TEXT NOT NULL,
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Insert default admin user (password: admin123)
INSERT INTO users (username, password, email, name) 
VALUES ('admin', '$2y$10$4jhYyfwPMz2mSwmQ88LXKeLoMEPwsfG0AUbGdQdLrRm7R8sZmiQEm', 'admin@byteengrs.com', 'Admin User')
ON DUPLICATE KEY UPDATE username=username;

-- Insert sample projects (matching your current 9 projects)
INSERT INTO projects (title, category, description, image, tags, status) VALUES
('E-Commerce Platform', 'Web Development', 'Modern online shopping experience with advanced features', 'https://images.unsplash.com/photo-1557821552-17105176677c?w=800', '["React", "Node.js", "MongoDB"]', 'completed'),
('Brand Identity Design', 'Branding', 'Complete brand identity package for tech startup', 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800', '["Illustrator", "Photoshop"]', 'completed'),
('Mobile Banking App', 'Mobile App', 'Secure and intuitive mobile banking solution', 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800', '["React Native", "Firebase"]', 'completed'),
('Corporate Website', 'Web Development', 'Professional corporate website with CMS', 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800', '["WordPress", "PHP"]', 'completed'),
('Social Media Campaign', 'Digital Marketing', 'Viral social media marketing campaign', 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800', '["Facebook Ads", "Instagram"]', 'completed'),
('Restaurant App', 'Mobile App', 'Food ordering and delivery application', 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800', '["Flutter", "Firebase"]', 'in-progress'),
('Interior Design Portfolio', '3D Interior Design', 'Luxury interior design showcase', 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800', '["3ds Max", "V-Ray"]', 'completed'),
('Product Launch Video', 'Video Editing', 'Professional product launch promotional video', 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800', '["Premiere Pro", "After Effects"]', 'completed'),
('Lead Generation System', 'Lead Generation', 'Automated lead generation and nurturing system', 'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800', '["HubSpot", "Automation"]', 'in-progress')
ON DUPLICATE KEY UPDATE title=title;
