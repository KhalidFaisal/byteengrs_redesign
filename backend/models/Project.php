<?php
class Project
{
    private $db;

    public function __construct($db)
    {
        $this->db = $db;
    }

    public function getAll()
    {
        $sql = "SELECT * FROM projects ORDER BY created_at DESC";
        return $this->db->fetchAll($sql);
    }

    public function getById($id)
    {
        $sql = "SELECT * FROM projects WHERE id = ? LIMIT 1";
        return $this->db->fetchOne($sql, [$id]);
    }

    public function create($data)
    {
        $sql = "INSERT INTO projects (title, category, description, image, tags, status) 
                VALUES (?, ?, ?, ?, ?, ?)";

        $tags = isset($data['tags']) ? json_encode($data['tags']) : json_encode([]);

        $params = [
            $data['title'],
            $data['category'],
            $data['description'],
            $data['image'],
            $tags,
            $data['status'] ?? 'in-progress'
        ];

        if ($this->db->execute($sql, $params)) {
            return $this->db->lastInsertId();
        }

        return false;
    }

    public function update($id, $data)
    {
        $sql = "UPDATE projects 
                SET title = ?, category = ?, description = ?, image = ?, tags = ?, status = ?
                WHERE id = ?";

        $tags = isset($data['tags']) ? json_encode($data['tags']) : json_encode([]);

        $params = [
            $data['title'],
            $data['category'],
            $data['description'],
            $data['image'],
            $tags,
            $data['status'] ?? 'in-progress',
            $id
        ];

        return $this->db->execute($sql, $params);
    }

    public function delete($id)
    {
        $sql = "DELETE FROM projects WHERE id = ?";
        return $this->db->execute($sql, [$id]);
    }

    public function getStats()
    {
        $total = $this->db->fetchOne("SELECT COUNT(*) as count FROM projects")['count'];
        $completed = $this->db->fetchOne("SELECT COUNT(*) as count FROM projects WHERE status = 'completed'")['count'];

        return [
            'total' => (int) $total,
            'completed' => (int) $completed
        ];
    }
}
