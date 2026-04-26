# Example configuration file
# Copy this to config.php and update with your actual credentials

<?php
// Database Configuration
define('DB_HOST', 'localhost');
define('DB_NAME', 'your_database_name');
define('DB_USER', 'your_database_user');
define('DB_PASS', 'your_database_password');

// JWT Configuration
define('JWT_SECRET', 'change-this-to-a-random-secret-key');
define('JWT_EXPIRE', 604800); // 7 days

// Upload Configuration
define('UPLOAD_DIR', __DIR__ . '/../uploads/');
define('MAX_FILE_SIZE', 5242880); // 5MB
define('ALLOWED_EXTENSIONS', ['jpg', 'jpeg', 'png', 'gif', 'webp']);

// CORS Configuration
define('ALLOWED_ORIGIN', '*'); // Change to your domain

// Error Reporting
define('DEBUG_MODE', false); // Set to false in production

if (DEBUG_MODE) {
    error_reporting(E_ALL);
    ini_set('display_errors', 1);
} else {
    error_reporting(0);
    ini_set('display_errors', 0);
}

date_default_timezone_set('Asia/Dhaka');
