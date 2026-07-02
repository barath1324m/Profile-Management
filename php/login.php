<?php

require_once "db.php";
require_once "redis.php";

header("Content-Type: application/json");

if ($_SERVER["REQUEST_METHOD"] !== "POST") {

    http_response_code(405);

    echo json_encode([
        "status" => "error",
        "message" => "Method Not Allowed"
    ]);

    exit;
}

$email = trim($_POST["email"] ?? "");
$password = trim($_POST["password"] ?? "");

if (empty($email) || empty($password)) {

    echo json_encode([
        "status" => "error",
        "message" => "Email and Password are required."
    ]);

    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {

    echo json_encode([
        "status" => "error",
        "message" => "Invalid Email Address."
    ]);

    exit;
}

try {

    $stmt = $pdo->prepare(
        "SELECT id, fullname, email, password
         FROM users
         WHERE email=?"
    );

    $stmt->execute([$email]);

    $user = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$user) {

        echo json_encode([
            "status" => "error",
            "message" => "User not found."
        ]);

        exit;
    }

    if (!password_verify($password, $user["password"])) {

        echo json_encode([
            "status" => "error",
            "message" => "Incorrect Password."
        ]);

        exit;
    }

    $token = bin2hex(random_bytes(32));

    $session = json_encode([

        "id"=>$user["id"],

        "fullname"=>$user["fullname"],

        "email"=>$user["email"]

    ]);

    if(isset($redis)){

        $redis->setEx(

            "session:".$token,

            3600,

            $session

        );

    }

    echo json_encode([

        "status"=>"success",

        "message"=>"Login Successful",

        "token"=>$token,

        "user"=>[

            "id"=>$user["id"],

            "fullname"=>$user["fullname"],

            "email"=>$user["email"]

        ]

    ]);

}
catch(Exception $e){

    echo json_encode([

        "status"=>"error",

        "message"=>$e->getMessage()

    ]);

}