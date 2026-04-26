<?php
require_once __DIR__ . '/config/config.php';
require_once __DIR__ . '/config/Database.php';
require_once __DIR__ . '/models/User.php';

header('Content-Type: text/plain');

echo "Checking User Class Methods...\n\n";

if (class_exists('User')) {
    echo "Class 'User' exists.\n";
    $methods = get_class_methods('User');
    echo "Available methods:\n";
    foreach ($methods as $method) {
        echo "- $method\n";
    }

    if (in_array('updatePassword', $methods)) {
        echo "\nSUCCESS: updatePassword method exists.\n";
    } else {
        echo "\nFAILURE: updatePassword method is MISSING!\n";
    }
} else {
    echo "Class 'User' does not exist.\n";
}
