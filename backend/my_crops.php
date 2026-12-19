<?php
session_start();
header('Content-Type: application/json');
require __DIR__ . '/config/db.php';

if (!isset($_SESSION['user_id'])) {
    echo json_encode(["ok" => false, "crops" => []]);
    exit;
}

try {
    $stmt = $conn->prepare("SELECT id, crop_name, quantity, price, location, status FROM crops WHERE farmer_id = ? ORDER BY created_at DESC");
    $stmt->execute([$_SESSION['user_id']]);
    echo json_encode(["ok" => true, "crops" => $stmt->fetchAll(PDO::FETCH_ASSOC)]);
} catch (Exception $e) {
    echo json_encode(["ok" => false, "msg" => "Error: " . $e->getMessage()]);
}
?>