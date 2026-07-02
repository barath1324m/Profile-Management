<?php

// ==========================
// Database Configuration
// ==========================

$host = "localhost";
$dbname = "devconnect";
$username = "root";
$password = "9884";

// ==========================
// PDO Connection
// ==========================

try {

    $pdo = new PDO(
        "mysql:host=$host;dbname=$dbname;charset=utf8mb4",
        $username,
        $password
    );

    // Enable Exception Mode
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    // Return associative array
    $pdo->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);

    // Disable emulated prepared statements
    $pdo->setAttribute(PDO::ATTR_EMULATE_PREPARES, false);

} catch (PDOException $e) {

    die("Database Connection Failed : " . $e->getMessage());

}

?>