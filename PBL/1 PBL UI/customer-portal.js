
// Check if user is logged in
let currentUser = null;
const userData = sessionStorage.getItem('loggedInUser');

if (!userData) {
    // No user logged in, redirect to login page
    alert('Please login first');
    window.location.href = 'index.html';
} else {
    currentUser = JSON.parse(userData);
    // Generate user ID if not exists
    if (!currentUser.id) {
        currentUser.id = 'USER' + String(Math.floor(Math.random() * 1000)).padStart(3, '0');
    }
    // Set default address if not exists
    if (!currentUser.address) {
        currentUser.address = '';
    }
}

// Available trains
const trains = [
    { id: 'TR001', name: 'Rajdhani Express', from: 'Mumbai Central', to: 'Delhi Junction' },
    { id: 'TR002', name: 'Shatabdi Express', from: 'Delhi Junction', to: 'Bangalore City' },
    { id: 'TR003', name: 'Duronto Express', from: 'Bangalore City', to: 'Chennai Central' },
    { id: 'TR004', name: 'Garib Rath', from: 'Chennai Central', to: 'Kolkata' },
    { id: 'TR005', name: 'Jan Shatabdi', from: 'Mumbai Central', to: 'Pune Junction' },
    { id: 'TR006', name: 'Humsafar Express', from: 'Ahmedabad', to: 'Mumbai Central' },
    { id: 'TR007', name: 'Tejas Express', from: 'Pune Junction', to: 'Mumbai Central' },
    { id: 'TR008', name: 'Vande Bharat', from: 'Delhi Junction', to: 'Ahmedabad' }
];

// Bookings storage
let bookings = [];
let bookingCounter = 1;
let cancelTicketId = null;

// Initialize
document.getElementById('currentUser').textContent = currentUser.username;
document.getElementById('userId').value = currentUser.id;
document.getElementById('updateEmail').value = currentUser.email;
document.getElementById('updateMobile').value = currentUser.mobile;
document.getElementById('updateAddress').value = currentUser.address;

// Tab switching
function showTab(tabName) {
    const tabs = document.querySelectorAll('.tab');
    const sections = document.querySelectorAll('.content-section');

    tabs.forEach(tab => tab.classList.remove('active'));
    sections.forEach(section => section.classList.remove('active'));

    event.target.classList.add('active');
    document.getElementById(tabName).classList.add('active');

    if (tabName === 'view') {
        renderTickets();
    } else if (tabName === 'home') {
        updateDashboard();
    }
}

// Filter trains based on route
function filterTrains() {
    const boarding = document.getElementById('boardingStation').value;
    const destination = document.getElementById('destinationStation').value;
    const trainSelect = document.getElementById('trainSelect');

    trainSelect.innerHTML = '<option value="">Select Train</option>';

    if (boarding && destination && boarding !== destination) {
        const availableTrains = trains.filter(train =>
            train.from === boarding && train.to === destination
        );

        if (availableTrains.length === 0) {
            trainSelect.innerHTML = '<option value="">No trains available for this route</option>';
        } else {
            availableTrains.forEach(train => {
                const option = document.createElement('option');
                option.value = train.id;
                option.textContent = `${train.name} (${train.id})`;
                trainSelect.appendChild(option);
            });
        }
    }
}

document.getElementById('boardingStation').addEventListener('change', filterTrains);
document.getElementById('destinationStation').addEventListener('change', filterTrains);

// Clear errors
function clearBookingErrors() {
    const errors = document.querySelectorAll('[id^="book"][id$="Error"]');
    errors.forEach(error => {
        error.classList.remove('show');
        error.textContent = '';
    });
    const inputs = document.querySelectorAll('#book input, #book select');
    inputs.forEach(input => input.classList.remove('error'));
}

function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    const inputElement = errorElement.previousElementSibling;
    errorElement.textContent = message;
    errorElement.classList.add('show');
    inputElement.classList.add('error');
}

// Validation functions
function validateBookingForm() {
    clearBookingErrors();
    let isValid = true;

    const name = document.getElementById('bookName').value.trim();
    const mobile = document.getElementById('bookMobile').value.trim();
    const age = document.getElementById('bookAge').value;
    const date = document.getElementById('bookDate').value;
    const boarding = document.getElementById('boardingStation').value;
    const destination = document.getElementById('destinationStation').value;
    const category = document.getElementById('ticketCategory').value;
    const train = document.getElementById('trainSelect').value;
    const numTickets = document.getElementById('numTickets').value;

    if (!name) {
        showError('bookNameError', 'Name is required');
        isValid = false;
    }

    if (!mobile) {
        showError('bookMobileError', 'Mobile number is required');
        isValid = false;
    } else if (!/^\d{10}$/.test(mobile)) {
        showError('bookMobileError', 'Mobile number must be 10 digits');
        isValid = false;
    }

    if (!age || age < 1 || age > 120) {
        showError('bookAgeError', 'Valid age is required');
        isValid = false;
    }

    if (!date) {
        showError('bookDateError', 'Journey date is required');
        isValid = false;
    } else {
        const selectedDate = new Date(date);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        if (selectedDate < today) {
            showError('bookDateError', 'Journey date cannot be in the past');
            isValid = false;
        }
    }

    if (!boarding) {
        showError('boardingStationError', 'Boarding station is required');
        isValid = false;
    }

    if (!destination) {
        showError('destinationStationError', 'Destination station is required');
        isValid = false;
    } else if (boarding === destination) {
        showError('destinationStationError', 'Destination must be different from boarding station');
        isValid = false;
    }

    if (!category) {
        showError('ticketCategoryError', 'Ticket category is required');
        isValid = false;
    }

    if (!train) {
        showError('trainSelectError', 'Please select a train');
        isValid = false;
    }

    if (!numTickets || numTickets < 1 || numTickets > 6) {
        showError('numTicketsError', 'Number of tickets must be between 1 and 6');
        isValid = false;
    }

    return isValid;
}

// Submit booking
function submitBooking() {
    if (!validateBookingForm()) return;

    const trainId = document.getElementById('trainSelect').value;
    const trainName = document.getElementById('trainSelect').options[document.getElementById('trainSelect').selectedIndex].text;
    const bookingId = 'BK' + String(bookingCounter).padStart(5, '0');

    const booking = {
        bookingId: bookingId,
        trainId: trainId,
        trainName: trainName,
        userId: currentUser.id,
        name: document.getElementById('bookName').value,
        mobile: document.getElementById('bookMobile').value,
        age: document.getElementById('bookAge').value,
        date: document.getElementById('bookDate').value,
        boarding: document.getElementById('boardingStation').value,
        destination: document.getElementById('destinationStation').value,
        category: document.getElementById('ticketCategory').value,
        numTickets: document.getElementById('numTickets').value,
        departureTime: '08:30 AM',
        arrivalTime: '06:45 PM'
    };

    bookings.push(booking);
    bookingCounter++;

    // Show confirmation
    document.getElementById('confBookingId').textContent = booking.bookingId;
    document.getElementById('confUserId').textContent = booking.userId;
    document.getElementById('confTrainId').textContent = booking.trainId;
    document.getElementById('confTrainName').textContent = booking.trainName;
    document.getElementById('confName').textContent = booking.name;
    document.getElementById('confBoarding').textContent = booking.boarding;
    document.getElementById('confDestination').textContent = booking.destination;
    document.getElementById('confDate').textContent = booking.date;
    document.getElementById('confClass').textContent = booking.category;
    document.getElementById('confNumTickets').textContent = booking.numTickets;

    document.getElementById('bookingForm').style.display = 'none';
    document.getElementById('confirmationDisplay').style.display = 'block';

    updateDashboard();
    console.log('Booking created:', booking);
}

function bookAnother() {
    document.getElementById('bookingForm').style.display = 'block';
    document.getElementById('confirmationDisplay').style.display = 'none';

    // Reset form
    document.getElementById('bookName').value = '';
    document.getElementById('bookMobile').value = '';
    document.getElementById('bookAge').value = '';
    document.getElementById('bookDate').value = '';
    document.getElementById('boardingStation').value = '';
    document.getElementById('destinationStation').value = '';
    document.getElementById('ticketCategory').value = '';
    document.getElementById('trainSelect').innerHTML = '<option value="">Select Train</option>';
    document.getElementById('numTickets').value = '1';
    clearBookingErrors();
}

// Render tickets
function renderTickets() {
    const tbody = document.getElementById('ticketsTableBody');

    if (bookings.length === 0) {
        tbody.innerHTML = '<tr><td colspan="10" style="text-align: center; padding: 40px;">No tickets booked yet</td></tr>';
        return;
    }

    tbody.innerHTML = '';
    bookings.forEach(booking => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${booking.bookingId}</td>
            <td>${booking.trainId}</td>
            <td>${booking.userId}</td>
            <td>${booking.name}</td>
            <td>${booking.boarding}</td>
            <td>${booking.destination}</td>
            <td>${booking.date} ${booking.departureTime}</td>
            <td>${booking.date} ${booking.arrivalTime}</td>
            <td>${booking.numTickets}</td>
            <td><button class="btn btn-danger" onclick="openCancelModal('${booking.bookingId}')">Cancel</button></td>
        `;
        tbody.appendChild(row);
    });
}

// Cancel ticket modal
function openCancelModal(ticketId) {
    cancelTicketId = ticketId;
    document.getElementById('cancelTicketId').textContent = ticketId;
    document.getElementById('cancelModal').classList.add('show');
}

function closeCancelModal() {
    cancelTicketId = null;
    document.getElementById('cancelModal').classList.remove('show');
}

function confirmCancel() {
    if (cancelTicketId) {
        bookings = bookings.filter(b => b.bookingId !== cancelTicketId);
        closeCancelModal();
        renderTickets();
        updateDashboard();
        console.log('Ticket cancelled:', cancelTicketId);
    }
}

// Update dashboard
function updateDashboard() {
    document.getElementById('totalTickets').textContent = bookings.reduce((sum, b) => sum + parseInt(b.numTickets), 0);

    const today = new Date();
    const upcoming = bookings.filter(b => new Date(b.date) >= today).length;
    document.getElementById('upcomingJourneys').textContent = upcoming;

    // Tickets by class
    const classCounts = {
        'First Class': 0,
        'AC Tier 1': 0,
        'AC Tier 2': 0,
        'Tatkal': 0,
        'Sleeper': 0
    };

    bookings.forEach(b => {
        classCounts[b.category] = (classCounts[b.category] || 0) + parseInt(b.numTickets);
    });

    document.getElementById('firstClass').textContent = classCounts['First Class'];
    document.getElementById('acTier1').textContent = classCounts['AC Tier 1'];
    document.getElementById('acTier2').textContent = classCounts['AC Tier 2'];
    document.getElementById('tatkal').textContent = classCounts['Tatkal'];
    document.getElementById('sleeper').textContent = classCounts['Sleeper'];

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
        const date = new Date(b.date);
        const month = date.getMonth() + 1;
        let quarter;

        if (month <= 3) quarter = 'q1';
        else if (month <= 6) quarter = 'q2';
        else if (month <= 9) quarter = 'q3';
        else quarter = 'q4';

        quarterData[quarter].bookings += parseInt(b.numTickets);
        quarterData[quarter].revenue += parseInt(b.numTickets) * prices[b.category];
    });

    document.getElementById('q1Bookings').textContent = quarterData.q1.bookings;
    document.getElementById('q1Revenue').textContent = quarterData.q1.revenue;
    document.getElementById('q2Bookings').textContent = quarterData.q2.bookings;
    document.getElementById('q2Revenue').textContent = quarterData.q2.revenue;
    document.getElementById('q3Bookings').textContent = quarterData.q3.bookings;
    document.getElementById('q3Revenue').textContent = quarterData.q3.revenue;
    document.getElementById('q4Bookings').textContent = quarterData.q4.bookings;
    document.getElementById('q4Revenue').textContent = quarterData.q4.revenue;
}

// Update profile
function validateEmail(email) {
    if (!email || email.trim() === '') {
        showError('updateEmailError', 'Email is required');
        return false;
    }
    if (!email.includes('@')) {
        showError('updateEmailError', 'Email must contain @ symbol');
        return false;
    }
    const parts = email.split('@');
    if (parts.length !== 2 || !parts[1].includes('.')) {
        showError('updateEmailError', 'Email must have a valid domain');
        return false;
    }
    return true;
}

function validateMobile(mobile) {
    if (!mobile || mobile.trim() === '') {
        showError('updateMobileError', 'Mobile number is required');
        return false;
    }
    if (!/^\d{10}$/.test(mobile)) {
        showError('updateMobileError', 'Mobile number must be 10 digits');
        return false;
    }
    return true;
}

function updateProfile() {
    // Clear errors
    document.getElementById('updateEmailError').classList.remove('show');
    document.getElementById('updateMobileError').classList.remove('show');
    document.getElementById('updateAddressError').classList.remove('show');

    const email = document.getElementById('updateEmail').value;
    const mobile = document.getElementById('updateMobile').value;
    const address = document.getElementById('updateAddress').value;

    let isValid = true;
    if (!validateEmail(email)) isValid = false;
    if (!validateMobile(mobile)) isValid = false;

    if (isValid) {
        currentUser.email = email;
        currentUser.mobile = mobile;
        currentUser.address = address;

        // Update sessionStorage
        sessionStorage.setItem('loggedInUser', JSON.stringify(currentUser));

        const successMsg = document.getElementById('updateSuccess');
        successMsg.textContent = 'Profile updated successfully!';
        successMsg.classList.add('show');

        setTimeout(() => {
            successMsg.classList.remove('show');
        }, 3000);

        console.log('Profile updated:', currentUser);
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

function updatePassword() {
    // Clear errors
    document.getElementById('currentPasswordError').classList.remove('show');
    document.getElementById('newPasswordError').classList.remove('show');
    document.getElementById('confirmNewPasswordError').classList.remove('show');

    const currentPwd = document.getElementById('currentPassword').value;
    const newPwd = document.getElementById('newPassword').value;
    const confirmPwd = document.getElementById('confirmNewPassword').value;

    let isValid = true;

    if (!currentPwd) {
        showError('currentPasswordError', 'Current password is required');
        isValid = false;
    } else if (currentPwd !== currentUser.password) {
        showError('currentPasswordError', 'Current password is incorrect');
        isValid = false;
    }

    if (!validatePassword(newPwd)) isValid = false;

    if (!confirmPwd) {
        showError('confirmNewPasswordError', 'Please confirm your password');
        isValid = false;
    } else if (newPwd !== confirmPwd) {
        showError('confirmNewPasswordError', 'Passwords do not match');
        isValid = false;
    }

    if (isValid) {
        currentUser.password = newPwd;

        // Update sessionStorage
        sessionStorage.setItem('loggedInUser', JSON.stringify(currentUser));

        const successMsg = document.getElementById('passwordSuccess');
        successMsg.textContent = 'Password changed successfully!';
        successMsg.classList.add('show');

        document.getElementById('currentPassword').value = '';
        document.getElementById('newPassword').value = '';
        document.getElementById('confirmNewPassword').value = '';

        setTimeout(() => {
            successMsg.classList.remove('show');
        }, 3000);

        console.log('Password updated');
    }
}

// Logout
function logout() {
    if (confirm('Are you sure you want to logout?')) {
        sessionStorage.removeItem('loggedInUser');
        window.location.href = 'index.html';
    }
}

// Initialize dashboard
updateDashboard();