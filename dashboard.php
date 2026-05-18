<?php
/**
 * Simple Admin Dashboard for viewing submissions
 * Place in an 'admin' folder with proper authentication
 */

session_start();

// Simple authentication (implement proper auth in production)
if (!isset($_SESSION['admin_logged_in'])) {
    // Simple password check (change password!)
    if ($_POST['password'] ?? '' === 'Admin123!') {
        $_SESSION['admin_logged_in'] = true;
    } else {
        ?>
        <!DOCTYPE html>
        <html>
        <head>
            <title>Admin Login - Icon Construction</title>
            <style>
                body { font-family: Arial, sans-serif; background: #f4f4f4; display: flex; justify-content: center; align-items: center; height: 100vh; }
                .login-box { background: white; padding: 30px; border-radius: 10px; box-shadow: 0 0 20px rgba(0,0,0,0.1); width: 300px; }
                h2 { color: #f39c12; margin-bottom: 20px; }
                input { width: 100%; padding: 10px; margin: 10px 0; border: 1px solid #ddd; border-radius: 5px; }
                button { background: #f39c12; color: white; border: none; padding: 10px; width: 100%; border-radius: 5px; cursor: pointer; }
                button:hover { background: #e67e22; }
            </style>
        </head>
        <body>
            <div class="login-box">
                <h2>Admin Login</h2>
                <form method="POST">
                    <input type="password" name="password" placeholder="Enter Password" required>
                    <button type="submit">Login</button>
                </form>
            </div>
        </body>
        </html>
        <?php
        exit;
    }
}

require_once '../config/database.php';

$pdo = getDBConnection();

// Get counts
$quoteCount = $pdo->query("SELECT COUNT(*) FROM quote_requests WHERE status = 'pending'")->fetchColumn();
$contactCount = $pdo->query("SELECT COUNT(*) FROM contact_messages WHERE status = 'unread'")->fetchColumn();

?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Admin Dashboard - Icon Construction</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
    <style>
        body { background: #f8f9fa; }
        .dashboard-header { background: linear-gradient(135deg, #2c3e50, #34495e); color: white; padding: 20px 0; margin-bottom: 30px; }
        .stat-card { background: white; border-radius: 10px; padding: 20px; text-align: center; box-shadow: 0 2px 10px rgba(0,0,0,0.1); margin-bottom: 20px; }
        .stat-number { font-size: 36px; font-weight: bold; color: #f39c12; }
        .table-container { background: white; border-radius: 10px; padding: 20px; margin-top: 20px; }
        .status-pending { background: #ffc107; color: #000; padding: 3px 10px; border-radius: 20px; font-size: 12px; }
        .status-unread { background: #dc3545; color: white; padding: 3px 10px; border-radius: 20px; font-size: 12px; }
    </style>
</head>
<body>
    <div class="dashboard-header">
        <div class="container">
            <h1>Icon Construction - Admin Dashboard</h1>
            <p>Manage quote requests and contact form submissions</p>
        </div>
    </div>
    
    <div class="container">
        <div class="row">
            <div class="col-md-6">
                <div class="stat-card">
                    <div class="stat-number"><?= $quoteCount ?></div>
                    <div>Pending Quote Requests</div>
                </div>
            </div>
            <div class="col-md-6">
                <div class="stat-card">
                    <div class="stat-number"><?= $contactCount ?></div>
                    <div>Unread Messages</div>
                </div>
            </div>
        </div>
        
        <div class="table-container">
            <h3>Recent Quote Requests</h3>
            <table class="table table-striped">
                <thead>
                    <tr><th>ID</th><th>Name</th><th>Email</th><th>Phone</th><th>Status</th><th>Date</th><th>Action</th></tr>
                </thead>
                <tbody>
                    <?php
                    $quotes = $pdo->query("SELECT id, full_name, email, phone, status, created_at FROM quote_requests ORDER BY created_at DESC LIMIT 20");
                    while ($row = $quotes->fetch()):
                    ?>
                    <tr>
                        <td><?= $row['id'] ?></td>
                        <td><?= htmlspecialchars($row['full_name']) ?></td>
                        <td><?= htmlspecialchars($row['email']) ?></td>
                        <td><?= htmlspecialchars($row['phone']) ?></td>
                        <td><span class="status-pending"><?= $row['status'] ?></span></td>
                        <td><?= date('M d, Y', strtotime($row['created_at'])) ?></td>
                        <td><a href="view-quote.php?id=<?= $row['id'] ?>" class="btn btn-sm btn-primary">View</a></td>
                    </tr>
                    <?php endwhile; ?>
                </tbody>
            </table>
        </div>
        
        <div class="table-container">
            <h3>Recent Contact Messages</h3>
            <table class="table table-striped">
                <thead>
                    <tr><th>ID</th><th>Name</th><th>Email</th><th>Subject</th><th>Status</th><th>Date</th><th>Action</th></tr>
                </thead>
                <tbody>
                    <?php
                    $messages = $pdo->query("SELECT id, name, email, subject, status, created_at FROM contact_messages ORDER BY created_at DESC LIMIT 20");
                    while ($row = $messages->fetch()):
                    ?>
                    <tr>
                        <td><?= $row['id'] ?></td>
                        <td><?= htmlspecialchars($row['name']) ?></td>
                        <td><?= htmlspecialchars($row['email']) ?></td>
                        <td><?= htmlspecialchars($row['subject']) ?></td>
                        <td><span class="status-unread"><?= $row['status'] ?></span></td>
                        <td><?= date('M d, Y', strtotime($row['created_at'])) ?></td>
                        <td><a href="view-message.php?id=<?= $row['id'] ?>" class="btn btn-sm btn-primary">View</a></td>
                    </tr>
                    <?php endwhile; ?>
                </tbody>
            </table>
        </div>
    </div>
</body>
</html>