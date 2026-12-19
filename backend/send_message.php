<?php
session_start();
header('Content-Type: application/json');
require __DIR__ . '/config/db.php';

if (!isset($_SESSION['user_id'])) {
    echo json_encode(["ok" => false, "msg" => "Please login first"]);
    exit;
}

$data = json_decode(file_get_contents("php://input"), true);
$receiver_id = intval($data['receiver_id'] ?? 0);
$body        = trim($data['body'] ?? '');
$crop_id     = isset($data['crop_id']) ? intval($data['crop_id']) : null;

if ($receiver_id <= 0 || $body === '') {
    echo json_encode(["ok" => false, "msg" => "Missing fields"]);
    exit;
}

try {
    $stmt = $conn->prepare("INSERT INTO messages (sender_id, receiver_id, crop_id, body) VALUES (?, ?, ?, ?)");
    $stmt->execute([$_SESSION['user_id'], $receiver_id, $crop_id, $body]);
    echo json_encode(["ok" => true, "msg" => "Message sent"]);
} catch (Exception $e) {
    echo json_encode(["ok" => false, "msg" => "Error: " . $e->getMessage()]);
}
?>