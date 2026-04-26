<?php
// Main API router

require_once __DIR__ . '/config/config.php';
require_once __DIR__ . '/utils/Response.php';

header('Access-Control-Allow-Origin: ' . ALLOWED_ORIGIN);
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');
header('Content-Type: application/json');

// Handle preflight requests
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

// Get request method and path
$method = $_SERVER['REQUEST_METHOD'];
$path = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$path = str_replace('/api', '', $path);
$path = trim($path, '/');
$segments = explode('/', $path);

// Debug logging
error_log("Request URI: " . $_SERVER['REQUEST_URI']);
error_log("Parsed Path: " . $path);
error_log("Segments: " . print_r($segments, true));

try {
    // Route requests
    if ($segments[0] === 'auth') {
        require_once __DIR__ . '/controllers/AuthController.php';
        $controller = new AuthController();

        if ($segments[1] === 'login' && $method === 'POST') {
            $controller->login();
        } elseif ($segments[1] === 'verify' && $method === 'GET') {
            $controller->verify();
        } elseif ($segments[1] === 'change-password' && $method === 'POST') {
            $controller->changePassword();
        } else {
            Response::notFound('Endpoint not found');
        }

    } elseif ($segments[0] === 'projects') {
        require_once __DIR__ . '/controllers/ProjectController.php';
        $controller = new ProjectController();

        if (!isset($segments[1]) && $method === 'GET') {
            $controller->getAll();
        } elseif (isset($segments[1]) && is_numeric($segments[1]) && $method === 'GET') {
            $controller->getById($segments[1]);
        } elseif (!isset($segments[1]) && $method === 'POST') {
            $controller->create();
        } elseif (isset($segments[1]) && is_numeric($segments[1]) && $method === 'PUT') {
            $controller->update($segments[1]);
        } elseif (isset($segments[1]) && is_numeric($segments[1]) && $method === 'DELETE') {
            $controller->delete($segments[1]);
        } else {
            Response::notFound('Endpoint not found');
        }

    } elseif ($segments[0] === 'messages') {
        require_once __DIR__ . '/controllers/MessageController.php';
        $controller = new MessageController();

        if (!isset($segments[1]) && $method === 'GET') {
            $controller->getAll();
        } elseif (!isset($segments[1]) && $method === 'POST') {
            $controller->create();
        } elseif (isset($segments[1]) && isset($segments[2]) && $segments[2] === 'read' && ($method === 'PUT' || $method === 'POST')) {
            $controller->markAsRead($segments[1]);
        } elseif (isset($segments[1]) && is_numeric($segments[1]) && $method === 'DELETE') {
            $controller->delete($segments[1]);
        } else {
            Response::notFound('Endpoint not found');
        }

    } elseif ($segments[0] === 'stats') {
        require_once __DIR__ . '/controllers/StatsController.php';
        $controller = new StatsController();

        if ($method === 'GET') {
            $controller->get();
        } else {
            Response::notFound('Endpoint not found');
        }

    } elseif ($segments[0] === 'upload') {
        require_once __DIR__ . '/controllers/UploadController.php';
        $controller = new UploadController();

        if ($method === 'POST') {
            $controller->upload();
        } else {
            Response::notFound('Endpoint not found');
        }

    } else {
        Response::notFound('API endpoint not found');
    }

} catch (Exception $e) {
    if (DEBUG_MODE) {
        Response::serverError($e->getMessage());
    } else {
        Response::serverError('An error occurred');
    }
}
