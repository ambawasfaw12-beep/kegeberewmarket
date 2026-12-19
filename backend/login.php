<?php
session_start();
header('Content-Type: application/json');
require __DIR__ . '/config/db.php';

$data = json_decode(file_get_contents("php://input"), true);
$email    = trim($data['email'] ?? '');
$password = trim($data['password'] ?? '');

if ($email === '' || $password === '') {
    echo json_encode(["ok" => false, "msg" => "Email and password required"]);
    exit;
}

try {
    $stmt = $conn->prepare("SELECT * FROM users WHERE email = ? AND password = ?");
    $stmt->execute([$email, $password]);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$user) {
        echo json_encode(["ok" => false, "msg" => "Wrong email or password"]);
        exit;
    }

    $_SESSION['user_id']   = $user['id'];
    $_SESSION['user_name'] = $user['full_name'];
    $_SESSION['user_role'] = $user['role'];

    echo json_encode([
        "ok"   => true,
        "role" => $user['role'],
        "name" => $user['full_name']
    ]);
} catch (Exception $e) {
    echo json_encode(["ok" => false, "msg" => "Error: " . $e->getMessage()]);
}
?>