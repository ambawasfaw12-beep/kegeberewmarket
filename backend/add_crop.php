<?php
session_start();
header('Content-Type: application/json');
require __DIR__ . '/config/db.php';

if (!isset($_SESSION['user_id']) || $_SESSION['user_role'] !== 'farmer') {
    echo json_encode(["ok" => false, "msg" => "Not logged in as farmer"]);
    exit;
}

$data = json_decode(file_get_contents("php://input"), true);
$crop  = trim($data['crop_name'] ?? '');
$qty   = intval($data['quantity'] ?? 0);
$price = intval($data['price'] ?? 0);
$loc   = trim($data['location'] ?? '');

if ($crop === '' || $qty <= 0 || $price <= 0) {
    echo json_encode(["ok" => false, "msg" => "Fill all fields"]);
    exit;
}

try {
    $stmt = $conn->prepare("INSERT INTO crops (farmer_id, crop_name, quantity, price, location) VALUES (?, ?, ?, ?, ?)");
    $stmt->execute([$_SESSION['user_id'], $crop, $qty, $price, $loc]);
    echo json_encode(["ok" => true, "msg" => "Harvest saved"]);
} catch (Exception $e) {
    echo json_encode(["ok" => false, "msg" => "Error: " . $e->getMessage()]);
}
?>