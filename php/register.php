<?php

require_once "db.php";

// Only allow POST requests
if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    exit("Invalid Request");
}

// =========================
// Get Form Data
// =========================

$fullname = trim($_POST["fullname"] ?? "");
$email = trim($_POST["email"] ?? "");
$password = trim($_POST["password"] ?? "");

// =========================
// Validation
// =========================

if (empty($fullname) || empty($email) || empty($password)) {
    exit("All fields are required");
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    exit("Invalid email address");
}

if (strlen($password) < 8) {
    exit("Password must contain at least 8 characters");
}

// =========================
// Check Existing Email
// =========================

try {

    $checkUser = $pdo->prepare("
        SELECT id
        FROM users
        WHERE email = ?
    ");

    $checkUser->execute([$email]);

    if ($checkUser->rowCount() > 0) {
        exit("Email already exists");
    }

    // =========================
    // Password Encryption
    // =========================

    $hashedPassword = password_hash(
        $password,
        PASSWORD_BCRYPT
    );

    // =========================
    // Insert User
    // =========================

    $insert = $pdo->prepare("
        INSERT INTO users
        (
            fullname,
            email,
            password
        )
        VALUES
        (
            ?,
            ?,
            ?
        )
    ");

    $insert->execute([
        $fullname,
        $email,
        $hashedPassword
    ]);

    echo "success";

} catch (PDOException $e) {

    echo "Registration Failed";

}
?>