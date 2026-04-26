<?php
require_once __DIR__ . '/config/config.php';
require_once __DIR__ . '/config/Database.php';
require_once __DIR__ . '/models/User.php';

header('Content-Type: text/plain');

echo "Debugging Application Logic (User Model)...\n\n";

try {
    $db = new Database();
    $userModel = new User($db);

    // 1. Get Admin User
    echo "1. Fetching Admin User via Model:\n";
    $user = $userModel->findByUsername('admin');

    if (!$user) {
        echo "   ERROR: Admin user not found!\n";
        exit;
    }
    echo "   Found user: " . $user['username'] . " (ID: " . $user['id'] . ")\n";

    // 2. Simulate Update via Model
    echo "\n2. Attempting Update via User::updatePassword:\n";
    $currentHash = $user['password'];

    // We use the SAME hash to avoid actually changing it, but it should still execute valid SQL.
    $result = $userModel->updatePassword($user['id'], $currentHash);

    if ($result) {
        echo "   SUCCESS: User::updatePassword returned TRUE.\n";
    } else {
        echo "   FAILURE: User::updatePassword returned FALSE.\n";
    }

} catch (Exception $e) {
    echo "\nCRITICAL ERROR:\n";
    echo $e->getMessage();
}
