/* --- PART 1: MATRIX RAIN ANIMATION --- */
const canvas = document.getElementById('matrix-canvas');
const ctx = canvas.getContext('2d');

// Set canvas to full screen
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*';
const fontSize = 16;
const columns = canvas.width / fontSize;
const drops = Array(Math.floor(columns)).fill(1);

function drawMatrix() {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.05)'; // Fade effect
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#0F0'; // Green text
    ctx.font = fontSize + 'px monospace';

    for (let i = 0; i < drops.length; i++) {
        const text = characters.charAt(Math.floor(Math.random() * characters.length));
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
            drops[i] = 0;
        }
        drops[i]++;
    }
}
setInterval(drawMatrix, 33);

// Handle window resize
window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});


/* --- PART 2: UI INTERACTION LOGIC --- */

// Switch between Login and Signup
function showForm(type) {
    const loginForm = document.getElementById('login-box');
    const signupForm = document.getElementById('signup-box');
    const btnLogin = document.getElementById('tab-login');
    const btnSignup = document.getElementById('tab-signup');

    if (type === 'login') {
        loginForm.classList.remove('hidden');
        signupForm.classList.add('hidden');
        btnLogin.classList.add('active');
        btnSignup.classList.remove('active');
    } else {
        loginForm.classList.add('hidden');
        signupForm.classList.remove('hidden');
        btnLogin.classList.remove('active');
        btnSignup.classList.add('active');
    }
}

// Store username on form submit
document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.querySelector('#login-box form');
    const signupForm = document.querySelector('#signup-box form');

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            const username = loginForm.querySelector('input[name="username"]').value;
            localStorage.setItem('username', username);
        });
    }

    if (signupForm) {
        signupForm.addEventListener('submit', (e) => {
            const username = signupForm.querySelector('input[name="username"]').value;
            localStorage.setItem('username', username);
        });
    }
});

// Toggle Password Visibility
function togglePass(fieldId, icon) {
    const input = document.getElementById(fieldId);
    if (input.type === 'password') {
        input.type = 'text';
        icon.textContent = '[🚫]';
        icon.style.color = 'red';
    } else {
        input.type = 'password';
        icon.textContent = '[👁]';
        icon.style.color = '#0F0';
    }
}

// Validate Input and Show Verification Visuals
function validateInput(input) {
    const checkIcon = input.nextElementSibling;
    if (input.name === 'username') {
        // Simple username validation: at least 3 characters
        if (input.value.length >= 3) {
            checkIcon.textContent = '✓';
            checkIcon.style.display = 'inline';
            checkIcon.style.color = '#0F0';
        } else {
            checkIcon.style.display = 'none';
        }
    } else if (input.name === 'password') {
        // Password validation based on validator.cpp: at least 8 characters, at least one uppercase, at least one digit
        const pwd = input.value;
        let upper = false, digit = false;

        if (pwd.length < 8) {
            checkIcon.textContent = 'Weak';
            checkIcon.style.display = 'inline';
            checkIcon.style.color = 'red';
            return;
        }
        for (let c of pwd) {
            if (c >= 'A' && c <= 'Z') upper = true;
            if (c >= '0' && c <= '9') digit = true;
        }

        if (upper && digit) {
            checkIcon.textContent = 'Strong';
            checkIcon.style.display = 'inline';
            checkIcon.style.color = '#0F0';
        } else {
            checkIcon.textContent = 'Weak';
            checkIcon.style.display = 'inline';
            checkIcon.style.color = 'red';
        }
    }
}
