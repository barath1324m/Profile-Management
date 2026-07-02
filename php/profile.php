<?php

header("Content-Type: application/json");

require_once "db.php";
require_once "redis.php";

try {

    $token = $_POST["token"] ?? "";
    $action = $_POST["action"] ?? "";

    // Check Token
    if (empty($token)) {
        echo json_encode([
            "status" => "error",
            "message" => "Token missing"
        ]);
        exit;
    }

    if (!$redis->exists("session:" . $token)) {
        echo json_encode([
            "status" => "unauthorized",
            "message" => "Session expired. Please login again."
        ]);
        exit;
    }

    $user = json_decode($redis->get("session:" . $token), true);

    if (!$user) {
        echo json_encode([
            "status" => "error",
            "message" => "Invalid session data"
        ]);
        exit;
    }

    $email = $user["email"];

    // ===============================
    // FETCH PROFILE
    // ===============================
    if ($action === "fetch") {

        $stmt = $pdo->prepare("
            SELECT fullname,email,dob,age,phone,profession,address
            FROM users
            WHERE email=?
        ");

        $stmt->execute([$email]);

        $profile = $stmt->fetch(PDO::FETCH_ASSOC);

        if ($profile) {

            echo json_encode([
                "status" => "success",
                "fullname" => $profile["fullname"],
                "email" => $profile["email"],
                "dob" => $profile["dob"],
                "age" => $profile["age"],
                "phone" => $profile["phone"],
                "profession" => $profile["profession"],
                "address" => $profile["address"]
            ]);

        } else {

            echo json_encode([
                "status" => "error",
                "message" => "Profile not found"
            ]);

        }

        exit;
    }

    // ===============================
    // UPDATE PROFILE
    // ===============================
    if ($action === "update") {

        $fullname   = trim($_POST["fullname"] ?? "");
        $dob        = trim($_POST["dob"] ?? "");
        $age        = trim($_POST["age"] ?? "");
        $phone      = trim($_POST["phone"] ?? "");
        $profession = trim($_POST["profession"] ?? "");
        $address    = trim($_POST["address"] ?? "");

        $stmt = $pdo->prepare("
            UPDATE users
            SET
                fullname=?,
                dob=?,
                age=?,
                phone=?,
                profession=?,
                address=?
            WHERE email=?
        ");

        $stmt->execute([
            $fullname,
            $dob,
            $age,
            $phone,
            $profession,
            $address,
            $email
        ]);

        echo json_encode([
            "status" => "success",
            "message" => "Profile updated successfully"
        ]);

        exit;
    }

    echo json_encode([
        "status" => "error",
        "message" => "Invalid action"
    ]);

} catch (Exception $e) {

    echo json_encode([
        "status" => "error",
        "message" => $e->getMessage()
    ]);

}