// We wrap our code in a 'DOMContentLoaded' event listener.
// This ensures that the JavaScript doesn't run until the HTML
// document has been fully loaded and parsed by the browser.
document.addEventListener('DOMContentLoaded', () => {

    /*
    ============================================================
    🎉 Part 1: JavaScript Event Handling
    ============================================================
    */

    // --- 1.1: Click Event ---
    const clickBtn = document.getElementById('click-btn');
    const eventOutput = document.getElementById('event-output');

    clickBtn.addEventListener('click', () => {
        eventOutput.textContent = 'Button was clicked! 🖱️';
    });

    // --- 1.2: Mouseover / Mouseout Event ---
    const hoverBox = document.getElementById('hover-box');

    hoverBox.addEventListener('mouseover', () => {
        eventOutput.textContent = 'Mouse entered the box! 🐭';
        hoverBox.textContent = 'You found me!';
        hoverBox.classList.add('hovered'); // Add CSS class
    });

    hoverBox.addEventListener('mouseout', () => {
        eventOutput.textContent = 'Mouse left the box. 😢';
        hoverBox.textContent = 'Hover Over Me!';
        hoverBox.classList.remove('hovered'); // Remove CSS class
    });

    // --- 1.3: Keydown Event ---
    const keyInput = document.getElementById('key-input');

    keyInput.addEventListener('keydown', (event) => {
        // 'event' (or 'e') is the event object, which contains data about the event
        eventOutput.textContent = `You pressed the '${event.key}' key.`;
    });


    /*
    ============================================================
    🎮 Part 2: Building Interactive Elements
    ============================================================
    */

    // --- 2.1: Light/Dark Mode Toggle ---
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    // Check for saved theme in localStorage
    if (localStorage.getItem('theme') === 'dark-mode') {
        body.classList.add('dark-mode');
        themeToggle.textContent = 'Toggle Light Mode';
    }

    themeToggle.addEventListener('click', () => {
        // Toggle the 'dark-mode' class on the <body>
        body.classList.toggle('dark-mode');

        // Save preference to localStorage and update button text
        if (body.classList.contains('dark-mode')) {
            localStorage.setItem('theme', 'dark-mode');
            themeToggle.textContent = 'Toggle Light Mode';
        } else {
            localStorage.setItem('theme', 'light-mode');
            themeToggle.textContent = 'Toggle Dark Mode';
        }
    });

    // --- 2.2: Collapsible FAQ Section ---
    // Select all question buttons
    const faqQuestions = document.querySelectorAll('.faq-question');

    // Loop over each question button
    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            // Find the parent '.faq-item' element
            const item = question.parentElement;
            
            // Toggle the 'active' class on the parent element
            // The CSS handles the show/hide animation
            item.classList.toggle('active');
        });
    });


    /*
    ============================================================
    📋✅ Part 3: Form Validation
    ============================================================
    */

    // Select form elements
    const contactForm = document.getElementById('contact-form');
    const username = document.getElementById('username');
    const email = document.getElementById('email');
    const password = document.getElementById('password');
    const formStatus = document.getElementById('form-status');

    // --- 3.1: Helper Functions for Validation ---

    /**
     * Shows an error message and styles for a given input field.
     * @param {HTMLElement} input - The input element to validate.
     * @param {string} message - The error message to display.
     */
    function showError(input, message) {
        const formGroup = input.parentElement;
        const errorDisplay = formGroup.querySelector('.error-message');

        errorDisplay.textContent = message;
        errorDisplay.style.display = 'block'; // Show the error message
        input.classList.add('error'); // Add red border
        input.classList.remove('success'); // Remove green border
    }

    /**
     * Shows success styles for a given input field.
     * @param {HTMLElement} input - The input element to validate.
     */
    function showSuccess(input) {
        const formGroup = input.parentElement;
        const errorDisplay = formGroup.querySelector('.error-message');

        errorDisplay.textContent = '';
        errorDisplay.style.display = 'none'; // Hide the error message
        input.classList.add('success'); // Add green border
        input.classList.remove('error'); // Remove red border
    }

    /**
     * Checks if an email is valid using a regular expression.
     * @param {string} email - The email string to test.
     * @returns {boolean}
     */
    function isValidEmail(email) {
        // A common, simple regex for email validation
        const re = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
        return re.test(String(email).toLowerCase());
    }

    // --- 3.2: Individual Field Validation Functions ---

    function validateUsername() {
        const usernameValue = username.value.trim();
        if (usernameValue === '') {
            showError(username, 'Username is required');
            return false;
        } else if (usernameValue.length < 3) {
            showError(username, 'Username must be at least 3 characters');
            return false;
        } else {
            showSuccess(username);
            return true;
        }
    }

    function validateEmail() {
        const emailValue = email.value.trim();
        if (emailValue === '') {
            showError(email, 'Email is required');
            return false;
        } else if (!isValidEmail(emailValue)) {
            showError(email, 'Please enter a valid email address');
            return false;
        } else {
            showSuccess(email);
            return true;
        }
    }

    function validatePassword() {
        const passwordValue = password.value.trim();
        if (passwordValue === '') {
            showError(password, 'Password is required');
            return false;
        } else if (passwordValue.length < 8) {
            showError(password, 'Password must be at least 8 characters');
            return false;
        } else {
            showSuccess(password);
            return true;
        }
    }
    
    // --- 3.3: Real-time Validation (on 'input' event) ---
    // This provides feedback as the user types
    
    username.addEventListener('input', validateUsername);
    email.addEventListener('input', validateEmail);
    password.addEventListener('input', validatePassword);


    // --- 3.4: Final Form Submission Event ---

    contactForm.addEventListener('submit', (event) => {
        // IMPORTANT: Prevent the form from submitting the traditional way
        event.preventDefault();

        // Run all validations one last time
        const isUsernameValid = validateUsername();
        const isEmailValid = validateEmail();
        const isPasswordValid = validatePassword();

        // Check if the entire form is valid
        if (isUsernameValid && isEmailValid && isPasswordValid) {
            // Show global success message
            formStatus.textContent = 'Success! Your registration is complete.';
            formStatus.className = 'success';
            
            // In a real application, you would now send the data to a server, e.g.:
            // fetch('/register', { method: 'POST', body: new FormData(contactForm) })
            
            console.log('Form is valid and ready to submit');
            console.log({
                username: username.value,
                email: email.value,
                password: password.value
            });
            
            // Reset the form after successful submission
            contactForm.reset();
            // Clear success styles
            [username, email, password].forEach(input => input.classList.remove('success'));
        } else {
            // Show global error message
            formStatus.textContent = 'Please correct the errors in the form.';
            formStatus.className = 'error';
            console.log('Form validation failed');
        }
    });

});
