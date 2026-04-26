<?php
// Router script for PHP built-in server

$path = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);

// Serve static files if they exist
if (file_exists(__DIR__ . $path) && !is_dir(__DIR__ . $path)) {
    return false; // Let PHP serve the file
}

// Otherwise, include index.php
require_once __DIR__ . '/index.php';
