<?php
/**
 * Contact Form Handler for Icon Construction
 * Processes the contact form message
 */

require_once __DIR__ . '/../config/database.php';

header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    exit;
}

// Validate required fields
if (empty($_POST['name']) || empty($_POST['email']) || empty($_POST['subject']) || empty($_POST['message'])) {
    echo json_encode(['success' => false, 'message' => 'Please fill in all fields']);
    exit;
}

// Sanitize inputs
$name = trim(htmlspecialchars(strip_tags($_POST['name'])));
$email = filter_var(trim($_POST['email']), FILTER_SANITIZE_EMAIL);
$subject = trim(htmlspecialchars(strip_tags($_POST['subject'])));
$message = trim(htmlspecialchars(strip_tags($_POST['message'])));

// Validate email
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    echo json_encode(['success' => false, 'message' => 'Please enter a valid email address']);
    exit;
}

$ip_address = $_SERVER['HTTP_CF_CONNECTING_IP'] ?? $_SERVER['HTTP_X_FORWARDED_FOR'] ?? $_SERVER['REMOTE_ADDR'] ?? null;

try {
    $pdo = getDBConnection();
    
    $sql = "INSERT INTO contact_messages (name, email, subject, message, status, ip_address) 
            VALUES (:name, :email, :subject, :message, 'unread', :ip)";
    
    $stmt = $pdo->prepare($sql);
    $stmt->execute([
        ':name' => $name,
        ':email' => $email,
        ':subject' => $subject,
        ':message' => $message,
        ':ip' => $ip_address
    ]);
    
    $message_id = $pdo->lastInsertId();
    
    // Notify admin (optional)
    sendContactNotification($name, $email, $subject, $message);
    
    echo json_encode([
        'success' => true,
        'message' => 'Your message has been sent successfully. We will respond within 24 hours.',
        'message_id' => $message_id
    ]);
    
} catch (PDOException $e) {
    error_log("Contact Form Error: " . $e->getMessage());
    echo json_encode([
        'success' => false,
        'message' => 'Unable to send message. Please try again or call us directly.'
    ]);
}

function sendContactNotification($name, $email, $subject, $message) {
    error_log("Contact message from $name ($email): $subject");
    // Implement actual email sending in production
}