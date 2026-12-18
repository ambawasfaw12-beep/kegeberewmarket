<?php
function loadEnv($path) {
    if (!file_exists($path)) return;
    $lines = file($path, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
    foreach ($lines as $line) {
        if (strpos(trim($line), '#') === 0) continue;
        if (strpos($line, '=') === false) continue;
        list($key, $val) = explode('=', $line, 2);
        $_ENV[trim($key)] = trim($val);
    }
}

loadEnv(__DIR__ . '/../.env');

$server = $_ENV['DB_SERVER'] ?? 'localhost\SQLEXPRESS';
$dbname = $_ENV['DB_NAME'] ?? 'Kegeberew';
$user   = $_ENV['DB_USER'] ?? '';
$pass   = $_ENV['DB_PASS'] ?? '';
$port   = $_ENV['DB_PORT'] ?? '1433';

try {
    $dsn = "sqlsrv:Server=$server,$port;Database=$dbname;TrustServerCertificate=true";

    if ($user === '') {
        $conn = new PDO($dsn);
    } else {
        $conn = new PDO($dsn, $user, $pass);
    }
    $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
    die("DB connection failed: " . $e->getMessage());
}
?>