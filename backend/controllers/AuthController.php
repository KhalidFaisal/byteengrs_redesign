<?php
require_once __DIR__ . '/../config/config.php';
require_once __DIR__ . '/../config/Database.php';
require_once __DIR__ . '/../models/User.php';
require_once __DIR__ . '/../utils/JWT.php';
require_once __DIR__ . '/../utils/Response.php';

class AuthController
{
    private $db;
    private $userModel;

    public function __construct()
    {
        $this->db = new Database();
        $this->userModel = new User($this->db);
    }

    public function login()
    {
        $data = json_decode(file_get_contents('php://input'), true);

        if (!isset($data['username']) || !isset($data['password'])) {
            Response::error('Username and password are required', 400);
        }

        $user = $this->userModel->findByUsername($data['username']);

        if (!$user || !$this->userModel->verifyPassword($data['password'], $user['password'])) {
            Response::error('Invalid credentials', 401);
        }

        // Generate JWT token
        $payload = [
            'user_id' => $user['id'],
            'username' => $user['username'],
            'exp' => time() + JWT_EXPIRE
        ];

        $token = JWT::encode($payload);

        Response::success([
            'token' => $token,
            'user' => [
                'id' => $user['id'],
                'username' => $user['username'],
                'email' => $user['email'],
                'name' => $user['name']
            ]
        ], 'Login successful');
    }

    public function verify()
    {
        require_once __DIR__ . '/../middleware/Auth.php';
        $payload = Auth::verify();

        $user = $this->userModel->findById($payload['user_id']);

        if (!$user) {
            Response::unauthorized('User not found');
        }

        Response::success([
            'user' => $user
        ], 'Token is valid');
    }

    public function changePassword()
    {
        require_once __DIR__ . '/../middleware/Auth.php';
        $payload = Auth::verify();
        $userId = $payload['user_id'];

        $data = json_decode(file_get_contents('php://input'), true);

        if (!isset($data['current_password']) || !isset($data['new_password'])) {
            Response::error('Current and new password are required', 400);
        }

        $user = $this->userModel->getUserWithPasswordById($userId);

        if (!$user) {
            Response::error('User not found', 404);
        }

        if (!$this->userModel->verifyPassword($data['current_password'], $user['password'])) {
            Response::error('Incorrect current password', 401);
        }

        $newPasswordHash = password_hash($data['new_password'], PASSWORD_DEFAULT);

        if ($this->userModel->updatePassword($userId, $newPasswordHash)) {
            Response::success(null, 'Password updated successfully');
        }

        Response::serverError('Failed to update password');
    }
}
