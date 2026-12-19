<?php
header('Content-Type: application/json');
require __DIR__ . '/config/db.php';

try {
    $sql = "SELECT c.id, c.crop_name, c.quantity, c.price, c.location, c.status,
                   u.full_name AS farmer_name, u.id AS farmer_id, u.phone AS farmer_phone
            FROM crops c
            JOIN users u ON c.farmer_id = u.id
            ORDER BY c.created_at DESC";
    $stmt = $conn->query($sql);
    $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);
    echo json_encode(["ok" => true, "crops" => $rows]);
} catch (Exception $e) {
    echo json_encode(["ok" => false, "msg" => "Error: " . $e->getMessage()]);
}
?>