document.addEventListener('DOMContentLoaded', () => {

   
    // Get the button and message elements from the DOM
    const greetButton = document.getElementById('greet-button');
    const welcomeMessage = document.getElementById('welcome-message');

    // Add a 'mouseover' event listener to the button
    greetButton.addEventListener('mouseover', () => {
        welcomeMessage.textContent = 'Welcome to the page!';
    });

    // Add a 'mouseout' event listener to reset the message
    greetButton.addEventListener('mouseout', () => {
        welcomeMessage.textContent = 'Hover over the button below to see a greeting!';
    });

    // Light/Dark Mode Toggle
    const themeToggle = document.getElementById('theme-toggle');
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
    });

    //Collapsible FAQ
    // Select all buttons with the class 'faq-question'
    const faqQuestions = document.querySelectorAll('.faq-question');

    // Loop through each question button to add a click listener
    faqQuestions.forEach(button => {
        button.addEventListener('click', () => {
            // Get the next sibling element (the answer div)
            const answer = button.nextElementSibling;
            // Toggle the 'show' class on the answer to display/hide it
            answer.classList.toggle('show');
        });
    });

    //Form Validation
    // Get the form and all relevant input and error elements
    const form = document.getElementById('registration-form');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const nameError = document.getElementById('name-error');
    const emailError = document.getElementById('email-error');
    const passwordError = document.getElementById('password-error');

    // Add a 'submit' event listener to the form
    form.addEventListener('submit', (event) => {
        // Prevent the form from submitting by default
        event.preventDefault();

        // Clear previous error messages
        clearErrors();

        let isValid = true;

        // Validation for Name: must not be empty and at least 2 characters
        if (nameInput.value.trim().length < 2) {
            nameError.textContent = 'Name must be at least 2 characters.';
            isValid = false;
        }

        // Validation for Email: must follow a basic email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailInput.value)) {
            emailError.textContent = 'Please enter a valid email address.';
            isValid = false;
        }

        // Validation for Password: must be at least 6 characters
        if (passwordInput.value.length < 6) {
            passwordError.textContent = 'Password must be at least 6 characters long.';
            isValid = false;
        }

        // If all validation passes, show a success message
        if (isValid) {
            alert('Form submitted successfully!');
            form.reset(); //reset the form fields
        }
    });

    // Helper function to clear all error messages
    function clearErrors() {
        const errorMessages = document.querySelectorAll('.error-message');
        errorMessages.forEach(error => {
            error.textContent = '';
        });
    }

});