// --- Custom Login Form Validation ---

// Define a simple, hardcoded username and password for validation
const validUsername = 'user123';
const validPassword = 'password123';

// Event listener for the form submission
const loginForm = document.getElementById('loginForm');
loginForm.addEventListener('submit', function(event) {
    // Prevent the default form submission
    event.preventDefault();

    // Get input values
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    // Reset error messages
    document.getElementById('usernameError').textContent = '';
    document.getElementById('passwordError').textContent = '';

    let isValid = true;

    // Validate Username: Check if it's empty and matches the valid username
    if (username.trim() === '') {
        document.getElementById('usernameError').textContent = 'Username is required.';
        isValid = false;
    } else if (username !== validUsername) {
        document.getElementById('usernameError').textContent = 'Incorrect username.';
        isValid = false;
    }

    // Validate Password: Check if it's empty and matches the valid password
    if (password.trim() === '') {
        document.getElementById('passwordError').textContent = 'Password is required.';
        isValid = false;
    } else if (password !== validPassword) {
        document.getElementById('passwordError').textContent = 'Incorrect password.';
        isValid = false;
    }

    // If both username and password are valid
    if (isValid) {
        alert('Login successful! Welcome, ' + username + '.');
        // In a real application, you would redirect the user to a new page here
        loginForm.reset();
    }
});

// --- Interactive Feature 1: Random Quote Display ---

// Array of inspirational quotes
const quotes = [
    'The best way to predict the future is to create it.',
    'Believe you can and you\'re halfway there.',
    'The only way to do great work is to love what you do.',
    'Success is not final, failure is not fatal: it is the courage to continue that counts.',
    'Strive not to be a success, but rather to be of value.'
];

// Event listener for the "Get a Quote" button
const quoteButton = document.getElementById('quoteButton');
const quoteDisplay = document.getElementById('quoteDisplay');

quoteButton.addEventListener('click', function() {
    // Get a random index from the quotes array
    const randomIndex = Math.floor(Math.random() * quotes.length);
    // Display the random quote
    quoteDisplay.textContent = quotes[randomIndex];
});

// --- Interactive Feature 2: Toggle Text Visibility ---

// Event listener for the "Toggle Greeting" button
const toggleButton = document.getElementById('toggleButton');
const toggleText = document.getElementById('toggleText');

toggleButton.addEventListener('click', function() {
    // Toggle the display style
    if (toggleText.style.display === 'none') {
        toggleText.style.display = 'block';
    } else {
        toggleText.style.display = 'none';
    }
});