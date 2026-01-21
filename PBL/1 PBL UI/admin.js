// Admin user data
let adminUser = {
    username: 'admin',
    email: 'admin@railway.com',
    mobile: '9999999999',
    password: 'Admin@123'
};

// Sample data
let trains = [];
let customers = [];
let bookings = [];
let trainCounter = 1;
let deleteCustomerId = null;

// Initialize
document.getElementById('adminUser').textContent = adminUser.username;
document.getElementById('profileUsername').value = adminUser.username;
document.getElementById('profileEmail').value = adminUser.email;
document.getElementById('profileMobile').value = adminUser.mobile;

// Tab switching
function showTab(tabName) {
    const tabs = document.querySelectorAll('.tab');
    const sections = document.querySelectorAll('.content-section');
    
    tabs.forEach(tab => tab.classList.remove('active'));
    sections.forEach(section => section.classList.remove('active'));
    
    event.target.classList.add('active');
    document.getElementById(tabName).classList.add('active');

    if (tabName === 'home') {
        updateDashboard();
    } else if (tabName === 'register') {
        renderTrains();
    }
}

// Error handling
function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    const inputElement = errorElement.previousElementSibling;
    errorElement.textContent = message;
    errorElement.classList.add('show');
    inputElement.classList.add('error');
}

function clearErrors(formId) {
    const errors = document.querySelectorAll(`#${formId} .error-message`);
    errors.forEach(error => {
        error.classList.remove('show');
        error.textContent = '';
    });
    const inputs = document.querySelectorAll(`#${formId} input, #${formId} select`);
    inputs.forEach(input => input.classList.remove('error'));
}

// Register Train
function validateTrainForm() {
    clearErrors('trainForm');
    let isValid = true;

    const name = document.getElementById('trainName').value.trim();
    const seats = document.getElementById('trainSeats').value;
    const from = document.getElementById('trainFrom').value;
    const to = document.getElementById('trainTo').value;
    const ownership = document.getElementById('trainOwnership').value;

    if (!name) {
        showError('trainNameError', 'Train name is required');
        isValid = false;
    }

    if (!seats || seats < 1) {
        showError('trainSeatsError', 'Valid number of seats is required');
        isValid = false;
    }

    if (!from) {
        showError('trainFromError', 'From station is required');
        isValid = false;
    }

    if (!to) {
        showError('trainToError', 'To station is required');
        isValid = false;
    } else if (from === to) {
        showError('trainToError', 'Destination must be different from origin');
        isValid = false;
    }

    if (!ownership) {
        showError('trainOwnershipError', 'Ownership is required');
        isValid = false;
    }

    return isValid;
}

function registerTrain() {
    if (!validateTrainForm()) return;

    const train = {
        id: 'TR' + String(trainCounter).padStart(3, '0'),
        name: document.getElementById('trainName').value,
        seats: document.getElementById('trainSeats').value,
        from: document.getElementById('trainFrom').value,
        to: document.getElementById('trainTo').value,
        ownership: document.getElementById('trainOwnership').value
    };

    trains.push(train);
    trainCounter++;

    const successMsg = document.getElementById('trainSuccess');
    successMsg.textContent = `Train ${train.name} registered successfully!`;
    successMsg.classList.add('show');

    // Reset form
    document.getElementById('trainName').value = '';
    document.getElementById('trainSeats').value = '';
    document.getElementById('trainFrom').value = '';
    document.getElementById('trainTo').value = '';
    document.getElementById('trainOwnership').value = '';

    setTimeout(() => {
        successMsg.classList.remove('show');
    }, 3000);

    renderTrains();
    updateDashboard();
    console.log('Train registered:', train);
}

function renderTrains() {
    const tbody = document.getElementById('trainsTableBody');
    
    if (trains.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align: center; padding: 40px;">No trains registered yet</td></tr>';
        return;
    }

    tbody.innerHTML = '';
    trains.forEach(train => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${train.id}</td>
            <td>${train.name}</td>
            <td>${train.from}</td>
            <td>${train.to}</td>
            <td>${train.seats}</td>
            <td>${train.ownership}</td>
        `;
        tbody.appendChild(row);
    });
}

// Update Dashboard
function updateDashboard() {
    document.getElementById('totalTrains').textContent = trains.length;
    document.getElementById('totalCustomers').textContent = customers.length;
    document.getElementById('totalBookings').textContent = bookings.length;

    // Tickets by class
    const classCounts = {
        'First Class': 0,
        'AC Tier 1': 0,
        'AC Tier 2': 0,
        'Tatkal': 0,
        'Sleeper': 0
    };

    bookings.forEach(b => {
        if (b.category) {
            classCounts[b.category] = (classCounts[b.category] || 0) + parseInt(b.numTickets || 0);
        }
    });

    document.getElementById('adminFirstClass').textContent = classCounts['First Class'];
    document.getElementById('adminAcTier1').textContent = classCounts['AC Tier 1'];
    document.getElementById('adminAcTier2').textContent = classCounts['AC Tier 2'];
    document.getElementById('adminTatkal').textContent = classCounts['Tatkal'];
    document.getElementById('adminSleeper').textContent = classCounts['Sleeper'];

    // Sales per quarter
    const quarterData = {
        q1: { bookings: 0, revenue: 0 },
        q2: { bookings: 0, revenue: 0 },
        q3: { bookings: 0, revenue: 0 },
        q4: { bookings: 0, revenue: 0 }
    };

    const prices = {
        'First Class': 2000,
        'AC Tier 1': 1500,
        'AC Tier 2': 1000,
        'Tatkal': 800,
        'Sleeper': 500
    };

    bookings.forEach(b => {
        if (b.date) {
            const date = new Date(b.date);
            const month = date.getMonth() + 1;
            let quarter;
            
            if (month <= 3) quarter = 'q1';
            else if (month <= 6) quarter = 'q2';
            else if (month <= 9) quarter = 'q3';
            else quarter = 'q4';

            const numTickets = parseInt(b.numTickets || 0);
            quarterData[quarter].bookings += numTickets;
            quarterData[quarter].revenue += numTickets * (prices[b.category] || 500);
        }
    });

    document.getElementById('adminQ1Bookings').textContent = quarterData.q1.bookings;
    document.getElementById('adminQ1Revenue').textContent = quarterData.q1.revenue;
    document.getElementById('adminQ2Bookings').textContent = quarterData.q2.bookings;
    document.getElementById('adminQ2Revenue').textContent = quarterData.q2.revenue;
    document.getElementById('adminQ3Bookings').textContent = quarterData.q3.bookings;
    document.getElementById('adminQ3Revenue').textContent = quarterData.q3.revenue;
    document.getElementById('adminQ4Bookings').textContent = quarterData.q4.bookings;
    document.getElementById('adminQ4Revenue').textContent = quarterData.q4.revenue;

    renderCustomers();
}

// Render Customers
function renderCustomers() {
    const tbody = document.getElementById('customerTableBody');
    
    if (customers.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" style="text-align: center; padding: 40px;">No customers registered yet</td></tr>';
        return;
    }

    tbody.innerHTML = '';
    customers.forEach(customer => {
        const customerBookings = bookings.filter(b => b.userId === customer.id);
        const totalTickets = customerBookings.reduce((sum, b) => sum + parseInt(b.numTickets || 0), 0);
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${customer.id}</td>
            <td>${customer.username}</td>
            <td>${customer.mobile}</td>
            <td>${totalTickets}</td>
            <td><button class="btn btn-danger" onclick="openDeleteModal('${customer.id}')">Delete</button></td>
        `;
        tbody.appendChild(row);
    });
}

// Delete Customer
function openDeleteModal(customerId) {
    deleteCustomerId = customerId;
    document.getElementById('deleteCustomerId').textContent = customerId;
    document.getElementById('deleteCustomerModal').classList.add('show');
}

function closeDeleteModal() {
    deleteCustomerId = null;
    document.getElementById('deleteCustomerModal').classList.remove('show');
}

function confirmDeleteCustomer() {
    if (deleteCustomerId) {
        customers = customers.filter(c => c.id !== deleteCustomerId);
        bookings = bookings.filter(b => b.userId !== deleteCustomerId);
        closeDeleteModal();
        updateDashboard();
        console.log('Customer deleted:', deleteCustomerId);
    }
}

// Profile Management
function validateEmail(email) {
    if (!email || email.trim() === '') {
        showError('profileEmailError', 'Email is required');
        return false;
    }
    if (!email.includes('@')) {
        showError('profileEmailError', 'Email must contain @ symbol');
        return false;
    }
    const parts = email.split('@');
    if (parts.length !== 2 || !parts[1].includes('.')) {
        showError('profileEmailError', 'Email must have a valid domain');
        return false;
    }
    return true;
}

function validateMobile(mobile) {
    if (!mobile || mobile.trim() === '') {
        showError('profileMobileError', 'Mobile number is required');
        return false;
    }
    if (!/^\d{10}$/.test(mobile)) {
        showError('profileMobileError', 'Mobile number must be 10 digits');
        return false;
    }
    return true;
}

function validateUsername(username) {
    if (!username || username.trim() === '') {
        showError('profileUsernameError', 'Username is required');
        return false;
    }
    return true;
}

function updateAdminProfile() {
    clearErrors('profileForm');

    const username = document.getElementById('profileUsername').value;
    const email = document.getElementById('profileEmail').value;
    const mobile = document.getElementById('profileMobile').value;

    let isValid = true;
    if (!validateUsername(username)) isValid = false;
    if (!validateEmail(email)) isValid = false;
    if (!validateMobile(mobile)) isValid = false;

    if (isValid) {
        adminUser.username = username;
        adminUser.email = email;
        adminUser.mobile = mobile;

        document.getElementById('adminUser').textContent = username;

        const successMsg = document.getElementById('profileSuccess');
        successMsg.textContent = 'Profile updated successfully!';
        successMsg.classList.add('show');

        setTimeout(() => {
            successMsg.classList.remove('show');
        }, 3000);

        console.log('Admin profile updated:', adminUser);
    }
}

function validatePassword(password) {
    if (!password || password.trim() === '') {
        showError('newPasswordError', 'Password is required');
        return false;
    }
    if (password.length < 8) {
        showError('newPasswordError', 'Password must be at least 8 characters');
        return false;
    }
    if (!/[A-Z]/.test(password)) {
        showError('newPasswordError', 'Password must contain at least 1 uppercase letter');
        return false;
    }
    if (!/[0-9]/.test(password)) {
        showError('newPasswordError', 'Password must contain at least 1 number');
        return false;
    }
    if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) {
        showError('newPasswordError', 'Password must contain at least 1 special character');
        return false;
    }
    return true;
}

function updateAdminPassword() {
    clearErrors('passwordForm');

    const currentPwd = document.getElementById('currentPassword').value;
    const newPwd = document.getElementById('newPassword').value;
    const confirmPwd = document.getElementById('confirmPassword').value;

    let isValid = true;

    if (!currentPwd) {
        showError('currentPasswordError', 'Current password is required');
        isValid = false;
    } else if (currentPwd !== adminUser.password) {
        showError('currentPasswordError', 'Current password is incorrect');
        isValid = false;
    }

    if (!validatePassword(newPwd)) isValid = false;

    if (!confirmPwd) {
        showError('confirmPasswordError', 'Please confirm your password');
        isValid = false;
    } else if (newPwd !== confirmPwd) {
        showError('confirmPasswordError', 'Passwords do not match');
        isValid = false;
    }

    if (isValid) {
        adminUser.password = newPwd;

        const successMsg = document.getElementById('passwordSuccess');
        successMsg.textContent = 'Password changed successfully!';
        successMsg.classList.add('show');

        document.getElementById('currentPassword').value = '';
        document.getElementById('newPassword').value = '';
        document.getElementById('confirmPassword').value = '';

        setTimeout(() => {
            successMsg.classList.remove('show');
        }, 3000);

        console.log('Admin password updated');
    }
}

function deleteAdminAccount() {
    if (confirm('Are you sure you want to delete your admin account? This action cannot be undone!')) {
        if (confirm('This will permanently delete all your data. Are you absolutely sure?')) {
            alert('Admin account deleted successfully!');
            window.location.href = 'index.html';
        }
    }
}

// Logout
function logout() {
    if (confirm('Are you sure you want to logout?')) {
        window.location.href = 'index.html';
    }
}

// Initialize dashboard
updateDashboard();