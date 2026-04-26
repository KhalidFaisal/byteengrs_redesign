<?php
require_once __DIR__ . '/config/config.php';
require_once __DIR__ . '/config/Database.php';

header('Content-Type: text/plain');

echo "Debugging Messages...\n\n";

try {
    $db = new Database();
    $conn = $db->getConnection();

    // 1. Check if table exists
    echo "1. Checking 'messages' table existence:\n";
    try {
        $result = $conn->query("SELECT 1 FROM messages LIMIT 1");
        echo "   Table 'messages' exists.\n";
    } catch (Exception $e) {
        echo "   ERROR: Table 'messages' does NOT exist or cannot be accessed.\n";
        echo "   Error details: " . $e->getMessage() . "\n";
        exit;
    }

    // 2. Count rows
    echo "\n2. Counting rows in 'messages':\n";
    $stmt = $conn->query("SELECT COUNT(*) as count FROM messages");
    $count = $stmt->fetch(PDO::FETCH_ASSOC)['count'];
    echo "   Total messages found: " . $count . "\n";

    // 3. Fetch rows
    echo "\n3. Fetching last 5 messages:\n";
    $stmt = $conn->query("SELECT * FROM messages ORDER BY created_at DESC LIMIT 5");
    $messages = $stmt->fetchAll(PDO::FETCH_ASSOC);

    if (empty($messages)) {
        echo "   No messages returned by query.\n";
    } else {
        foreach ($messages as $msg) {
            echo "   - ID: " . $msg['id'] . " | Name: " . $msg['name'] . " | Email: " . $msg['email'] . "\n";
        }
    }

} catch (Exception $e) {
    echo "\nCRITICAL ERROR:\n";
    echo $e->getMessage();
}
