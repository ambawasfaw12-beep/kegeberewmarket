<?php
session_start();
header('Content-Type: application/json');
require __DIR__ . '/config/db.php';

if (!isset($_SESSION['user_id'])) {
    echo json_encode(["ok" => false, "contacts" => []]);
    exit;
}

$me = $_SESSION['user_id'];

try {
    $sql = "SELECT DISTINCT u.id, u.full_name, u.role
            FROM messages m
            JOIN users u ON (u.id = CASE WHEN m.sender_id = ? THEN m.receiver_id ELSE m.sender_id END)
            WHERE m.sender_id = ? OR m.receiver_id = ?
            ORDER BY u.full_name";
    $stmt = $conn->prepare($sql);
    $stmt->execute([$me, $me, $me]);
    echo json_encode(["ok" => true, "contacts" => $stmt->fetchAll(PDO::FETCH_ASSOC)]);
} catch (Exception $e) {
    echo json_encode(["ok" => false, "msg" => "Error: " . $e->getMessage()]);
}
?>