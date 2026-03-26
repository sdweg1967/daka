<?php
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require 'phpmailer/Exception.php';
require 'phpmailer/PHPMailer.php';
require 'phpmailer/SMTP.php';

header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['success' => false, 'error' => 'Method not allowed']);
    exit;
}

$name = trim($_POST['name'] ?? '');
$email = trim($_POST['email'] ?? '');
$phone = trim($_POST['phone'] ?? '');

if (empty($name) || empty($phone)) {
    echo json_encode(['success' => false, 'error' => 'Заполните имя и телефон']);
    exit;
}

$mail = new PHPMailer(true);

try {
    $mail->isSMTP();
    $mail->Host       = 'smtp.mail.ru';
    $mail->SMTPAuth   = true;
    $mail->Username   = 'kovalska.a.l@mail.ru';
    $mail->Password   = 'vOqgrsW7Bsaxv3omi8df';
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS;
    $mail->Port       = 465;
    $mail->CharSet    = 'UTF-8';

    $mail->setFrom('kovalska.a.l@mail.ru', 'Портал АКАЛАН');
    $mail->addAddress('kovalska.a.l@mail.ru'); // сюда будут приходить заявки

    $mail->isHTML(false);
    $mail->Subject = 'Новая заявка с портала АКАЛАН';
    $body = "Имя: $name\nТелефон: $phone";
    if (!empty($email)) {
        $body .= "\nE-mail: $email";
    }
    $mail->Body = $body;

    $mail->send();
    echo json_encode(['success' => true]);
} catch (Exception $e) {
    file_put_contents(__DIR__ . '/mail_errors.log', date('Y-m-d H:i:s') . " - $name, $phone - Ошибка: {$mail->ErrorInfo}\n", FILE_APPEND);
    echo json_encode(['success' => false, 'error' => 'Не удалось отправить заявку. Попробуйте позже.']);
}
?>