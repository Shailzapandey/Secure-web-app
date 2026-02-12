<img width="1906" height="1096" alt="Screenshot 2026-02-12 222536" src="https://github.com/user-attachments/assets/0e9e3ce7-0a01-4764-be7d-81163f0518e4" /><img width="1906" height="1096" alt="Screenshot 2026-02-12 222536" src="https://github.com/user-attachments/assets/e2212260-04a0-4a2f-889c-89159ccdc5b1" /># Secure Auth System & Dashboard 🛡️

> A robust, security-focused web application built to demonstrate defense against common web vulnerabilities (OWASP Top 10).

![Project Status](https://img.shields.io/badge/Status-Active-success)
![Security Level](https://img.shields.io/badge/Security-High-red)
![Tech Stack](https://img.shields.io/badge/PHP-MySQL-blue)

## 🚨 The Problem
Most student login systems are vulnerable to SQL Injection and Session Hijacking. This project was built specifically to close those gaps and demonstrate secure coding practices in a raw PHP/MySQL environment.

## 🔒 Security Features Implemented

### 1. SQL Injection Prevention
* **Defense:** Used **Prepared Statements (PDO)** for all database queries.
* **Why:** Prevents attackers from injecting malicious SQL commands via input fields.
* *Code Snippet:* `$stmt = $pdo->prepare('SELECT * FROM users WHERE email = :email');`

### 2. Cross-Site Scripting (XSS) Protection
* **Defense:** Implemented `htmlspecialchars()` on all user-generated output.
* **Why:** Stops attackers from injecting malicious JavaScript that could steal session cookies.

### 3. Secure Password Storage
* **Defense:** Passwords are hashed using **Bcrypt** (`password_hash()`) before storage.
* **Why:** Even if the database is leaked, raw passwords remain irretrievable.

### 4. Session Security
* **Defense:**
    * `session_regenerate_id(true)` on login to prevent **Session Fixation**.
    * Implemented secure cookie flags (`HttpOnly`, `Secure`).
    * Enforced session timeouts.

## 🛠️ Tech Stack
* **Backend:** PHP (Raw, no frameworks for educational depth)
* **Database:** MySQL
* **Frontend:** HTML5, CSS3, JavaScript (ES6)
* **Server:** Apache (XAMPP/WAMP compatible)

## 🚀 How to Run Locally

1.  **Clone the Repo**
    ```bash
    git clone [https://github.com/shailzapandey/Secure-web-app.git](https://github.com/shailzapandey/Secure-web-app.git)
    ```
2.  **Database Setup**
    * Import `database.sql` into your MySQL server (via phpMyAdmin or CLI).
    * Update `db_connect.php` with your local credentials.
3.  **Launch**
    * Place files in your `htdocs` or `www` folder.
    * Navigate to `localhost/Secure-web-app`.


## 📸 Screenshots

<img width="1906" height="1096" alt="Screenshot 2026-02-12 222536" src="https://github.com/user-attachments/assets/2c689eea-0d68-49ae-8e35-cb1c412588e0" />
<img width="1914" height="1076" alt="Screenshot 2026-02-12 222850" src="https://github.com/user-attachments/assets/d7583e59-2bd3-4d4f-bcfa-56457fb7b4a3" />




---
**Author:** Shailza Pandey
*MCA Candidate & Cybersecurity Enthusiast*
