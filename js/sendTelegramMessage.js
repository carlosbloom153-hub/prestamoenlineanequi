// js/sendTelegramMessage.js
export async function sendTelegramMessageWithBtn(message, keyboard) {
    try {
        const response = await fetch('process.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ message, keyboard })
        });

        const result = await response.json();
        return result?.action || null;
    } catch (error) {
        console.error('Error al enviar a Telegram:', error);
        return null;
    }
}
