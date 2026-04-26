<?php
class User
{
    private $db;

    public function __construct($db)
    {
        $this->db = $db;
    }

    public function findByUsername($username)
    {
        $sql = "SELECT * FROM users WHERE username = ? LIMIT 1";
        return $this->db->fetchOne($sql, [$username]);
    }

    public function findById($id)
    {
        $sql = "SELECT id, username, email, name, created_at FROM users WHERE id = ? LIMIT 1";
        return $this->db->fetchOne($sql, [$id]);
    }

    public function verifyPassword($password, $hash)
    {
        return password_verify($password, $hash);
    }

    public function create($username, $password, $email = null, $name = null)
    {
        $hashedPassword = password_hash($password, PASSWORD_DEFAULT);
        $sql = "INSERT INTO users (username, password, email, name) VALUES (?, ?, ?, ?)";

        if ($this->db->execute($sql, [$username, $hashedPassword, $email, $name])) {
            return $this->db->lastInsertId();
        }

        return false;
    }

    public function getUserWithPasswordById($id)
    {
        $sql = "SELECT * FROM users WHERE id = ? LIMIT 1";
        return $this->db->fetchOne($sql, [$id]);
    }

    public function updatePassword($id, $passwordHash)
    {
        $sql = "UPDATE users SET password = ? WHERE id = ?";
        return $this->db->execute($sql, [$passwordHash, $id]);
    }
}
