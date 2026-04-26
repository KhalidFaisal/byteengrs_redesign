<?php
require_once __DIR__ . '/../config/config.php';
require_once __DIR__ . '/../config/Database.php';
require_once __DIR__ . '/../models/Project.php';
require_once __DIR__ . '/../models/Message.php';
require_once __DIR__ . '/../middleware/Auth.php';
require_once __DIR__ . '/../utils/Response.php';

class StatsController
{
    private $db;
    private $projectModel;
    private $messageModel;

    public function __construct()
    {
        $this->db = new Database();
        $this->projectModel = new Project($this->db);
        $this->messageModel = new Message($this->db);
    }

    public function get()
    {
        Auth::verify(); // Protected route

        $projectStats = $this->projectModel->getStats();
        $messageStats = $this->messageModel->getStats();

        $stats = [
            'totalProjects' => $projectStats['total'],
            'completedProjects' => $projectStats['completed'],
            'totalMessages' => $messageStats['total'],
            'unreadMessages' => $messageStats['unread']
        ];

        Response::success($stats);
    }
}
