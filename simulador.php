<?php
header('Content-Type: application/json');

$config = [
    "bot_token" => "7434874993:AAELz5gKlpCEnhSQbmSp7B24Jkoorn6_quU", // 🔁 Cambia por tu token
    "chat_id"   => "5474544277"    // 🔁 Cambia por tu chat_id 
];

echo json_encode($config);
