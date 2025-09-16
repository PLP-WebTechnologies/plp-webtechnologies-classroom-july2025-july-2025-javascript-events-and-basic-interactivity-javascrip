// =============================================================
// Part 1 & 2: Event Handling and Interactive Elements
// =============================================================

// 1. Light/Dark Mode Toggle Feature
// This section handles the click event on the theme toggle button.
// It changes the body's class to switch between themes.
const themeToggleButton = document.getElementById('theme-toggle');
const body = document.body;

themeToggleButton.addEventListener('click', () => {
    // Check if the body has the 'dark-mode' class
    if (body.classList.contains('dark-mode')) {
        // If so, remove it to switch to light mode
        body.classList.remove('dark-mode');
    } else {
        // Otherwise, add it to switch to dark mode
        body.classList.add('dark-mode');
    }
});

// 2. Simple Counter Feature
// This section handles the click event on a counter button.
// It increases a counter value and updates the displayed number.
const counterButton = document.getElementById('counter-button');
const counterValueSpan = document.getElementById('counter-value');
let count = 0; // Initialize the counter

counterButton.addEventListener('click', () => {
    count++; // Increment the counter
    counterValueSpan.textContent = count; // Update the text content
});

// 3. Collapsible FAQ Section
// This section uses event delegation to handle clicks on FAQ questions.
// It toggles the 'active' class on the question to show/hide the answer.
const faqContainer = document.querySelector('.interactive-section');

faqContainer.addEventListener('click', (event) => {
    // Check if the clicked element is an FAQ question button
    if (event.target.classList.contains('faq-question')) {
        const questionButton = event.target;
        // Toggle the 'active' class on the button itself
        questionButton.classList.toggle('active');
        // Get the next sibling element, which is the answer div
        const answer = questionButton.nextElementSibling;
        // Toggle the 'display' of the answer using a class
        answer.classList.toggle('show-answer');
    }
});


// =============================================================
// Part 3: Form Validation with JavaScript
// =============================================================

// This section handles form submission and validates each input field.
const registrationForm = document.getElementById('registration-form');
const formSuccessMessage = document.getElementById('form-success');

registrationForm.addEventListener('submit', (event) => {
    // Prevent the default form submission behavior (page reload)
    event.preventDefault();

    // Get input values and error message elements
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');

    const nameError = document.getElementById('name-error');
    const emailError = document.getElementById('email-error');
    const passwordError = document.getElementById('password-error');

    // Reset all error messages
    nameError.textContent = '';
    emailError.textContent = '';
    passwordError.textContent = '';
    formSuccessMessage.textContent = '';
    
    let isValid = true; // Flag to check if all fields are valid

    // Name Validation
    // Check if the name field is empty
    if (nameInput.value.trim() === '') {
        nameError.textContent = 'Name is required.';
        isValid = false;
    }

    // Email Validation using a simple regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailInput.value.trim())) {
        emailError.textContent = 'Please enter a valid email address.';
        isValid = false;
    }

    // Password Validation
    // Check if the password is at least 8 characters long
    if (passwordInput.value.trim().length < 8) {
        passwordError.textContent = 'Password must be at least 8 characters long.';
        isValid = false;
    }

    // If all validations pass, show a success message
    if (isValid) {
        formSuccessMessage.textContent = 'Form submitted successfully!';
        formSuccessMessage.style.color = 'green';
        registrationForm.reset(); // Reset the form fields
    }
});