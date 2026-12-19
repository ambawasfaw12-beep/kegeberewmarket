<?php
session_start();
header('Content-Type: application/json');

if (!isset($_SESSION['user_id'])) {
    echo json_encode(["ok" => false]);
    exit;
}

echo json_encode([
    "ok"   => true,
    "id"   => $_SESSION['user_id'],
    "name" => $_SESSION['user_name'],
    "role" => $_SESSION['user_role']
]);
?>