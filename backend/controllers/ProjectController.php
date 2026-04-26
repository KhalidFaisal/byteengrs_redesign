<?php
require_once __DIR__ . '/../config/config.php';
require_once __DIR__ . '/../config/Database.php';
require_once __DIR__ . '/../models/Project.php';
require_once __DIR__ . '/../middleware/Auth.php';
require_once __DIR__ . '/../utils/Response.php';

class ProjectController
{
    private $db;
    private $projectModel;

    public function __construct()
    {
        $this->db = new Database();
        $this->projectModel = new Project($this->db);
    }

    public function getAll()
    {
        $projects = $this->projectModel->getAll();

        // Parse JSON tags
        foreach ($projects as &$project) {
            $project['tags'] = json_decode($project['tags'], true) ?? [];
        }

        Response::success($projects);
    }

    public function getById($id)
    {
        $project = $this->projectModel->getById($id);

        if (!$project) {
            Response::notFound('Project not found');
        }

        $project['tags'] = json_decode($project['tags'], true) ?? [];
        Response::success($project);
    }

    public function create()
    {
        Auth::verify(); // Protected route

        $data = json_decode(file_get_contents('php://input'), true);

        if (!isset($data['title']) || !isset($data['category']) || !isset($data['description']) || !isset($data['image'])) {
            Response::error('Missing required fields', 400);
        }

        $id = $this->projectModel->create($data);

        if ($id) {
            $project = $this->projectModel->getById($id);
            $project['tags'] = json_decode($project['tags'], true) ?? [];
            Response::success($project, 'Project created successfully', 201);
        }

        Response::serverError('Failed to create project');
    }

    public function update($id)
    {
        Auth::verify(); // Protected route

        $data = json_decode(file_get_contents('php://input'), true);

        if (!isset($data['title']) || !isset($data['category']) || !isset($data['description']) || !isset($data['image'])) {
            Response::error('Missing required fields', 400);
        }

        if ($this->projectModel->update($id, $data)) {
            $project = $this->projectModel->getById($id);
            $project['tags'] = json_decode($project['tags'], true) ?? [];
            Response::success($project, 'Project updated successfully');
        }

        Response::serverError('Failed to update project');
    }

    public function delete($id)
    {
        Auth::verify(); // Protected route

        if ($this->projectModel->delete($id)) {
            Response::success(null, 'Project deleted successfully');
        }

        Response::serverError('Failed to delete project');
    }
}
