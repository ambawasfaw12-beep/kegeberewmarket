<?php
header('Content-Type: application/json');
require __DIR__ . '/config/db.php';

$data = json_decode(file_get_contents("php://input"), true);

$full_name = trim($data['full_name'] ?? '');
$email     = trim($data['email'] ?? '');
$phone     = trim($data['phone'] ?? '');
$password  = trim($data['password'] ?? '');
$role      = trim($data['role'] ?? '');

if ($full_name === '' || $email === '' || $password === '' || $role === '') {
    echo json_encode(["ok" => false, "msg" => "Please fill all required fields"]);
    exit;
}

try {
    $chk = $conn->prepare("SELECT id FROM users WHERE email = ?");
    $chk->execute([$email]);
    if ($chk->fetch()) {
        echo json_encode(["ok" => false, "msg" => "Email already registered"]);
        exit;
    }

    $stmt = $conn->prepare("INSERT INTO users (full_name, email, phone, password, role) VALUES (?, ?, ?, ?, ?)");
    $stmt->execute([$full_name, $email, $phone, $password, $role]);

    echo json_encode(["ok" => true, "msg" => "Account created"]);
} catch (Exception $e) {
    echo json_encode(["ok" => false, "msg" => "Error: " . $e->getMessage()]);
}
?>