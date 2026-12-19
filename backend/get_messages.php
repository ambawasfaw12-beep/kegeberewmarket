<?php
session_start();
header('Content-Type: application/json');
require __DIR__ . '/config/db.php';

if (!isset($_SESSION['user_id'])) {
    echo json_encode(["ok" => false, "messages" => []]);
    exit;
}

$me   = $_SESSION['user_id'];
$with = intval($_GET['with'] ?? 0);

try {
    $sql = "SELECT m.id, m.sender_id, m.receiver_id, m.body, m.sent_at,
                   u.full_name AS sender_name
            FROM messages m
            JOIN users u ON m.sender_id = u.id
            WHERE (m.sender_id = ? AND m.receiver_id = ?)
               OR (m.sender_id = ? AND m.receiver_id = ?)
            ORDER BY m.sent_at ASC";
    $stmt = $conn->prepare($sql);
    $stmt->execute([$me, $with, $with, $me]);
    echo json_encode(["ok" => true, "messages" => $stmt->fetchAll(PDO::FETCH_ASSOC)]);
} catch (Exception $e) {
    echo json_encode(["ok" => false, "msg" => "Error: " . $e->getMessage()]);
}
?>