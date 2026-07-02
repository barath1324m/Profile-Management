<?php

require_once "redis.php";

// Allow only POST requests

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    exit("Invalid Request");
}

// ===============================
// Get Token
// ===============================

$token = $_POST["token"] ?? "";

// ===============================
// Delete Redis Session
// ===============================

if (!empty($token)) {

    if ($redis->exists("session:" . $token)) {

        $redis->del("session:" . $token);

    }

}

// ===============================
// Success Response
// ===============================

echo json_encode([
    "status" => "success",
    "message" => "Logged out successfully."
]);

?>