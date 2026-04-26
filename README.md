# Byte Engineers Redesign

A modern, responsive, and premium web application for Byte Engineers. It features a React-based frontend styled with Tailwind CSS and Framer Motion, and a lightweight PHP backend handling authentication, messages, and project management.

## 🚀 Technologies Used

### Frontend
- **React 19**
- **Vite** (Build Tool)
- **Tailwind CSS** (Styling)
- **Framer Motion** (Animations)
- **React Router** (Navigation)
- **Lucide React** (Icons)

### Backend
- **PHP 8+** (Custom routing and API)
- **MySQL/MariaDB** (Database)
- **JWT** (Authentication)

## 📁 Project Structure

```text
├── backend/                  # PHP Backend API
│   ├── config/               # Database and environment configurations
│   ├── controllers/          # API endpoint controllers
│   ├── database/             # Schema and seed scripts
│   ├── middleware/           # Auth middleware (JWT)
│   ├── models/               # Database models
│   ├── uploads/              # Project and portfolio assets
│   └── index.php             # Main entry point for API
├── src/                      # React Frontend
│   ├── components/           # Reusable UI components
│   ├── context/              # React Context (Auth, Theme)
│   ├── pages/                # Public and Admin pages
│   ├── services/             # API connection logic
│   └── main.jsx              # React entry point
└── public/                   # Static assets
```

## ⚙️ Setup and Installation

### Prerequisites
- Node.js (v18+ recommended)
- PHP 8+
- MySQL Server

### 1. Frontend Setup
1. Clone the repository and navigate to the project directory:
   ```bash
   git clone https://github.com/KhalidFaisal/byteengrs_redesign.git
   cd byteengrs_redesign
   ```
2. Install Node.js dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```

### 2. Backend Setup
1. Navigate to the `backend/config` directory.
2. Ensure you create a local copy of the configuration (e.g. `config.php` from `config.example.php`).
3. Update the database credentials inside `backend/config/config.php`.
4. Import the database schema from `backend/database/schema.sql` into your MySQL server.
5. If running locally, you can start the PHP backend using the provided script:
   ```bash
   npm run server
   ```

## 🔒 Environment Variables

Ensure you have your environment variables set up for your development or production build. For example, create a `.env.development` file in the root:

```env
VITE_API_URL=http://localhost:8000/api
```
*(Sensitive files like `.env.*` and `backend/config/config.php` are properly tracked in `.gitignore` and omitted from version control).*

## 🛠️ Key Features
- **Modern UI:** Dynamic styling with Tailwind CSS, animated transitions with Framer Motion, and a fully responsive layout.
- **Dark/Light Mode:** Seamless theme toggling.
- **Admin Dashboard:** A protected portal for managing projects, reading contact form messages, and configuring settings.
- **JWT Authentication:** Secure backend API endpoints utilizing JSON Web Tokens.
- **Native File Uploads:** Custom image upload handling via the PHP backend.

## 📝 License
Proprietary / Internal Use Only.
