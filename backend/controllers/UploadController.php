<?php
require_once __DIR__ . '/../config/config.php';
require_once __DIR__ . '/../middleware/Auth.php';
require_once __DIR__ . '/../utils/Response.php';

class UploadController
{
    public function upload()
    {
        Auth::verify(); // Protected route

        if (!isset($_FILES['image'])) {
            Response::error('No image file provided', 400);
        }

        $file = $_FILES['image'];
        $fileName = $file['name'];
        $fileTmpName = $file['tmp_name'];
        $fileSize = $file['size'];
        $fileError = $file['error'];

        // Check for errors
        if ($fileError !== 0) {
            Response::error('Error uploading file', 400);
        }

        // Check size
        if ($fileSize > MAX_FILE_SIZE) {
            Response::error('File is too large. Max size is 5MB', 400);
        }

        // Check extension
        $fileExt = strtolower(pathinfo($fileName, PATHINFO_EXTENSION));
        if (!in_array($fileExt, ALLOWED_EXTENSIONS)) {
            Response::error('Invalid file type. Allowed: ' . implode(', ', ALLOWED_EXTENSIONS), 400);
        }

        // Generate unique name
        $newFileName = uniqid('', true) . '.' . $fileExt;
        $destination = UPLOAD_DIR . $newFileName;

        // Move file
        if (move_uploaded_file($fileTmpName, $destination)) {
            // Return the URL
            // Assuming the API is at /api, the uploads are at /api/uploads
            // But we need the full URL or relative path that the frontend can use
            // Let's return a relative path from the root
            $url = '/api/uploads/' . $newFileName;

            Response::success(['url' => $url], 'File uploaded successfully');
        } else {
            Response::serverError('Failed to save file');
        }
    }
}
