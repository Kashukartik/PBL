
let customers = [
    {
        username: 'KartikS',
        password: 'Kartiksingh@12345',
        email: 'Kartiksingh@gmail.com',
        mobile: '9876543210',
        adhaar: '987654321987'
    }
];
// Storage for registered customers (first 2 customers as objects)
//let customers = [];

// Page switching functions
function showLogin() {
    document.getElementById('loginPage').classList.add('active');
    document.getElementById('registerPage').classList.remove('active');
    document.getElementById('loginForm').reset();
    clearErrors('login');
}

function showRegister() {
    document.getElementById('registerPage').classList.add('active');
    document.getElementById('loginPage').classList.remove('active');
    document.getElementById('registerForm').reset();
    clearErrors('register');
}

// Clear all error messages
function clearErrors(form) {
    const prefix = form === 'login' ? 'login' : 'reg';
    const errors = document.querySelectorAll(`[id^="${prefix}"][id$="Error"]`);
    errors.forEach(error => {
        error.classList.remove('show');
        error.textContent = '';
    });
    const inputs = document.querySelectorAll(`#${form}Form input`);
    inputs.forEach(input => input.classList.remove('error'));
}

// Show error message
function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    const inputElement = errorElement.previousElementSibling;
    errorElement.textContent = message;
    errorElement.classList.add('show');
    inputElement.classList.add('error');
}

// Validation functions
function validateLoginUsername(username) {
    if (!username || username.trim() === '') {
        showError('loginUsernameError', 'Username is required');
        return false;
    }
    return true;
}

function validateLoginPassword(password) {
    if (!password || password.trim() === '') {
        showError('loginPasswordError', 'Password is required');
        return false;
    }
    return true;
}

function validateRegUsername(username) {
    if (!username || username.trim() === '') {
        showError('regUsernameError', 'Username is required');
        return false;
    }
    if (username.length < 6) {
        showError('regUsernameError', 'Username must be at least 6 characters long');
        return false;
    }
    if (!/^[a-zA-Z]+$/.test(username)) {
        showError('regUsernameError', 'Username must contain only letters (no numbers or special characters)');
        return false;
    }
    return true;
}

function validateRegPassword(password) {
    if (!password || password.trim() === '') {
        showError('regPasswordError', 'Password is required');
        return false;
    }
    if (password.length < 8) {
        showError('regPasswordError', 'Password must be at least 8 characters long');
        return false;
    }
    if (!/[A-Z]/.test(password)) {
        showError('regPasswordError', 'Password must contain at least 1 uppercase letter');
        return false;
    }
    if (!/[0-9]/.test(password)) {
        showError('regPasswordError', 'Password must contain at least 1 number');
        return false;
    }
    if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) {
        showError('regPasswordError', 'Password must contain at least 1 special character');
        return false;
    }
    return true;
}

function validateConfirmPassword(password, confirmPassword) {
    if (!confirmPassword || confirmPassword.trim() === '') {
        showError('regConfirmPasswordError', 'Confirm password is required');
        return false;
    }
    if (password !== confirmPassword) {
        showError('regConfirmPasswordError', 'Passwords do not match');
        return false;
    }
    return true;
}

function validateEmail(email) {
    if (!email || email.trim() === '') {
        showError('regEmailError', 'Email is required');
        return false;
    }
    if (!email.includes('@')) {
        showError('regEmailError', 'Email must contain @ symbol');
        return false;
    }
    const parts = email.split('@');
    if (parts.length !== 2 || !parts[1].includes('.')) {
        showError('regEmailError', 'Email must have a valid domain (e.g., gmail.com)');
        return false;
    }
    return true;
}

function validateMobile(mobile) {
    if (!mobile || mobile.trim() === '') {
        showError('regMobileError', 'Mobile number is required');
        return false;
    }
    if (!/^\d{10}$/.test(mobile)) {
        showError('regMobileError', 'Mobile number must be exactly 10 digits');
        return false;
    }
    return true;
}

function validateAdhaar(adhaar) {
    if (!adhaar || adhaar.trim() === '') {
        showError('regAdhaarError', 'Aadhaar number is required');
        return false;
    }
    return true;
}

// Login form submission
document.getElementById('loginForm').addEventListener('submit', function (e) {
    e.preventDefault();
    clearErrors('login');

    const username = document.getElementById('loginUsername').value;
    const password = document.getElementById('loginPassword').value;

    let isValid = true;

    if (!validateLoginUsername(username)) isValid = false;
    if (!validateLoginPassword(password)) isValid = false;

    if (isValid) {
        // Check if user exists
        const user = customers.find(c => c.username === username && c.password === password);

        if (user) {
            // Store user data in sessionStorage
            sessionStorage.setItem('loggedInUser', JSON.stringify(user));

            const successMsg = document.getElementById('loginSuccess');
            successMsg.textContent = `Welcome back, ${username}! Redirecting...`;
            successMsg.classList.add('show');

            // Redirect to customer portal after 1 second
            setTimeout(() => {
                window.location.href = 'customer-portal.html';
            }, 1000);
        } else {
            showError('loginPasswordError', 'Invalid username or password');
        }
    }
});

// Register form submission
document.getElementById('registerForm').addEventListener('submit', function (e) {
    e.preventDefault();
    clearErrors('register');

    const username = document.getElementById('regUsername').value;
    const password = document.getElementById('regPassword').value;
    const confirmPassword = document.getElementById('regConfirmPassword').value;
    const email = document.getElementById('regEmail').value;
    const mobile = document.getElementById('regMobile').value;
    const adhaar = document.getElementById('regAdhaar').value;

    let isValid = true;

    if (!validateRegUsername(username)) isValid = false;
    if (!validateRegPassword(password)) isValid = false;
    if (!validateConfirmPassword(password, confirmPassword)) isValid = false;
    if (!validateEmail(email)) isValid = false;
    if (!validateMobile(mobile)) isValid = false;
    if (!validateAdhaar(adhaar)) isValid = false;

    if (isValid) {
        // Check if username already exists
        if (customers.find(c => c.username === username)) {
            showError('regUsernameError', 'Username already exists');
            return;
        }

        // Create customer object (only store first 2 customers)
        if (customers.length < 2) {
            const customer = {
                username: username,
                password: password,
                email: email,
                mobile: mobile,
                adhaar: adhaar
            };
            customers.push(customer);
            console.log('Customer registered:', customer);
            console.log('Total customers:', customers);
        }

        const successMsg = document.getElementById('registerSuccess');
        successMsg.textContent = `Registration successful! Welcome, ${username}!`;
        successMsg.classList.add('show');
        document.getElementById('registerForm').reset();

        setTimeout(() => {
            successMsg.classList.remove('show');
            showLogin();
        }, 2000);
    }
});