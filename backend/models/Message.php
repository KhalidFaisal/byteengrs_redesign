<?php
class Message
{
    private $db;

    public function __construct($db)
    {
        $this->db = $db;
    }

    public function getAll()
    {
        $sql = "SELECT * FROM messages ORDER BY created_at DESC";
        return $this->db->fetchAll($sql);
    }

    public function getById($id)
    {
        $sql = "SELECT * FROM messages WHERE id = ? LIMIT 1";
        return $this->db->fetchOne($sql, [$id]);
    }

    public function create($data)
    {
        $sql = "INSERT INTO messages (name, email, subject, message) VALUES (?, ?, ?, ?)";

        $params = [
            $data['name'],
            $data['email'],
            $data['subject'] ?? '',
            $data['message']
        ];

        if ($this->db->execute($sql, $params)) {
            return $this->db->lastInsertId();
        }

        return false;
    }

    public function markAsRead($id)
    {
        $sql = "UPDATE messages SET is_read = 1 WHERE id = ?";
        return $this->db->execute($sql, [$id]);
    }

    public function delete($id)
    {
        $sql = "DELETE FROM messages WHERE id = ?";
        return $this->db->execute($sql, [$id]);
    }

    public function getStats()
    {
        $total = $this->db->fetchOne("SELECT COUNT(*) as count FROM messages")['count'];
        $unread = $this->db->fetchOne("SELECT COUNT(*) as count FROM messages WHERE is_read = 0")['count'];

        return [
            'total' => (int) $total,
            'unread' => (int) $unread
        ];
    }
}
