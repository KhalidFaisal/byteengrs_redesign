<?php
require_once __DIR__ . '/config/config.php';
require_once __DIR__ . '/config/Database.php';

header('Content-Type: text/plain');

echo "Debugging Password Update...\n\n";

try {
    $db = new Database();
    $conn = $db->getConnection();
    $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    // 1. Get Admin User
    echo "1. Fetching Admin User:\n";
    $stmt = $conn->prepare("SELECT * FROM users WHERE username = 'admin'");
    $stmt->execute();
    $user = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$user) {
        echo "   ERROR: Admin user not found!\n";
        exit;
    }
    echo "   Found user: " . $user['username'] . " (ID: " . $user['id'] . ")\n";

    // 2. Simulate Update
    echo "\n2. Attempting Dummy Update (setting same password):\n";
    $currentHash = $user['password'];

    try {
        $updateStmt = $conn->prepare("UPDATE users SET password = ? WHERE id = ?");
        $result = $updateStmt->execute([$currentHash, $user['id']]);

        if ($result) {
            echo "   SUCCESS: Update query executed successfully.\n";
            echo "   Rows affected: " . $updateStmt->rowCount() . "\n";
        } else {
            echo "   FAILURE: Update query returned false.\n";
        }
    } catch (PDOException $e) {
        echo "   PDO EXCEPTION during update: " . $e->getMessage() . "\n";
    }

} catch (Exception $e) {
    echo "\nCRITICAL ERROR:\n";
    echo $e->getMessage();
}
