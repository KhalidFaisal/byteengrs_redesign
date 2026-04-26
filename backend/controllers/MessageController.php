<?php
require_once __DIR__ . '/../config/config.php';
require_once __DIR__ . '/../config/Database.php';
require_once __DIR__ . '/../models/Message.php';
require_once __DIR__ . '/../middleware/Auth.php';
require_once __DIR__ . '/../utils/Response.php';

class MessageController
{
    private $db;
    private $messageModel;

    public function __construct()
    {
        $this->db = new Database();
        $this->messageModel = new Message($this->db);
    }

    public function getAll()
    {
        Auth::verify(); // Protected route

        $messages = $this->messageModel->getAll();
        Response::success($messages);
    }

    public function create()
    {
        // Public route - for contact form
        $data = json_decode(file_get_contents('php://input'), true);

        if (!isset($data['name']) || !isset($data['email']) || !isset($data['message'])) {
            Response::error('Missing required fields', 400);
        }

        $id = $this->messageModel->create($data);

        if ($id) {
            Response::success(['id' => $id], 'Message sent successfully', 201);
        }

        Response::serverError('Failed to send message');
    }

    public function markAsRead($id)
    {
        Auth::verify(); // Protected route

        if ($this->messageModel->markAsRead($id)) {
            Response::success(null, 'Message marked as read');
        }

        Response::serverError('Failed to update message');
    }

    public function delete($id)
    {
        Auth::verify(); // Protected route

        if ($this->messageModel->delete($id)) {
            Response::success(null, 'Message deleted successfully');
        }

        Response::serverError('Failed to delete message');
    }
}
