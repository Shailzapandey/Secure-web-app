const fs = require('fs'); // Allows us to read the HTML file
const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcrypt'); // For Hashing Passwords
const session = require('express-session'); // For User Sessions
const bodyParser = require('body-parser');
const rateLimit = require('express-rate-limit'); // Brute Force Protection
const path = require('path');



const app = express();
const PORT = 3000;

// 1. SETUP MIDDLEWARE (The Setup Crew)
app.use(bodyParser.urlencoded({ extended: true })); // Lets us read HTML form data
app.use(express.static(path.join(__dirname, '.'))); // Serve your HTML/CSS files

// 2. SECURITY: SESSION MANAGEMENT
// Creates a secure cookie so users stay logged in
app.use(session({
    secret: 'super-secret-hacker-key', // In real life, keep this hidden
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false } // Set to true if using HTTPS later
}));

// 3. DATABASE SETUP (SQLite)
// Creates a local database file 'users.db' automatically
const db = new sqlite3.Database('./users.db', (err) => {
    if (err) console.error(err.message);
    console.log('>> CONNECTED TO SECURE DATABASE.');
});

// Create Users Table if it doesn't exist
db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE,
    password TEXT
)`);

// 4. SECURITY: BRUTE FORCE PROTECTION (From previous step)
const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 5, // Limit each IP to 5 attempts
    message: ">> SYSTEM ALERT: TOO MANY ATTEMPTS. IP BLOCKED."
});

// --- ROUTES ( The Pages ) ---

// Serve the Login Page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'login.html'));
});

// SIGNUP ROUTE (Create User)
app.post('/signup', async (req, res) => {
    const { username, password } = req.body;

    // SECURITY: Hashing the password (Bcrypt)
    // We never save the real password, only the "hash"
    const hashedPassword = await bcrypt.hash(password, 10);

    const sql = `INSERT INTO users (username, password) VALUES (?, ?)`;

    db.run(sql, [username, hashedPassword], function (err) {
        if (err) {
            // Likely a duplicate username
            return res.send(`<h2 style="color:red; background:black;">>> ERROR: USERNAME ALREADY TAKEN.</h2><a href="/">TRY AGAIN</a>`);
        }
        console.log(`>> NEW USER REGISTERED: ${username}`);
        res.redirect('/'); // Send them back to login
    });
});

// LOGIN ROUTE (Verify User)
// Apply the Rate Limiter here to stop hackers
app.post('/login', loginLimiter, (req, res) => {
    const { username, password } = req.body;

    const sql = `SELECT * FROM users WHERE username = ?`;

    db.get(sql, [username], async (err, user) => {
        if (err) return console.error(err.message);

        // If user not found OR password doesn't match
        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.send(`<h2 style="color:red; background:black;">>> ACCESS DENIED: INVALID CREDENTIALS</h2><a href="/">RETRY</a>`);
        }

        // Success! Save user in session
        req.session.userId = user.id;
        req.session.username = user.username;
        console.log(`>> USER LOGGED IN: ${username}`);

        // Redirect to a dashboard (or show success)
        res.send(`
            <body style="background:black; color:#00ff00; font-family:Courier;">
                <h1>>> ACCESS GRANTED</h1>
                <p>Welcome, Agent ${username}.</p>
                <p>Session ID: ${req.sessionID}</p>
                <br>
                <a href="/logout" style="color:white;">[ LOGOUT ]</a>
            </body>
        `);
    });
});

// LOGOUT ROUTE
app.get('/logout', (req, res) => {
    req.session.destroy();
    res.redirect('/');
});
// DASHBOARD ROUTE (Protected)
app.get('/dashboard', (req, res) => {
    // Security Check: Is the user logged in?
    if (!req.session.userId) {
        return res.redirect('/'); // If not, kick them back to login
    }

    // Read the dashboard file
    fs.readFile(path.join(__dirname, 'dashboard.html'), 'utf8', (err, data) => {
        if (err) return res.send('System Error: Dashboard offline.');

        // Inject the actual username into the HTML
        const personalizedDashboard = data.replace('{{USERNAME}}', req.session.username.toUpperCase());
        res.send(personalizedDashboard);
    });
});
// Start Server
app.listen(PORT, () => {
    console.log(`>> SERVER ONLINE AT http://localhost:${PORT}`);
});
app.use('/public', express.static('public'));