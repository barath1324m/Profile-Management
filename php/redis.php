<?php

// ===============================
// Redis Connection
// ===============================

try {

    $redis = new Redis();

    // Host
    $redis->connect("127.0.0.1", 6379);

    // Optional Password
    // $redis->auth("your_password");

}
catch(Exception $e){

    die("Redis Connection Failed");

}

?>