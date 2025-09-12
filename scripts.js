document.addEventListener('DOMContentLoaded', function() {
    // ===== Part 1 & 2: Interactive Elements and Event Handling =====

    // Theme toggle functionality
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = themeToggle.querySelector('i');

    themeToggle.addEventListener('click', function() {
        document.body.classList.toggle('dark-mode');

        if (document.body.classList.contains('dark-mode')) {
            themeIcon.className = 'fas fa-sun';
            themeToggle.title = 'Switch to light mode';
        } else {
            themeIcon.className = 'fas fa-moon';
            themeToggle.title = 'Switch to dark mode';
        }
    });

    // Counter functionality
    const counterElement = document.getElementById('counter');
    const increaseBtn = document.getElementById('increase-btn');
    const decreaseBtn = document.getElementById('decrease-btn');
    let count = 0;

    const updateCounter = () => {
        counterElement.textContent = count;
        // Use classList to manage color, which is more scalable
        counterElement.classList.remove('positive', 'negative', 'zero');
        if (count > 0) {
            counterElement.classList.add('positive');
        } else if (count < 0) {
            counterElement.classList.add('negative');
        } else {
            counterElement.classList.add('zero');
        }
    };

    increaseBtn.addEventListener('click', () => {
        count++;
        updateCounter();
        counterElement.classList.add('increase-anim');
        setTimeout(() => counterElement.classList.remove('increase-anim'), 200);
    });

    decreaseBtn.addEventListener('click', () => {
        count--;
        updateCounter();
        counterElement.classList.add('decrease-anim');
        setTimeout(() => counterElement.classList.remove('decrease-anim'), 200);
    });

    // FAQ accordion functionality
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            const answer = this.nextElementSibling;
            const indicator = this.querySelector('.faq-indicator i');

            answer.classList.toggle('open');

            if (answer.classList.contains('open')) {
                indicator.className = 'fas fa-chevron-up';
            } else {
                indicator.className = 'fas fa-chevron-down';
            }
        });
    });

    // Tab functionality
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');

    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Reset all tabs
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabPanes.forEach(pane => pane.classList.remove('active'));

            // Activate clicked tab and its content
            this.classList.add('active');
            const tabId = this.getAttribute('data-tab');
            document.getElementById(tabId).classList.add('active');
        });
    });

    // ===== Part 3: Enhanced Form Validation =====

    const form = document.getElementById('validation-form');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const messageInput = document.getElementById('message');

    const nameError = document.getElementById('name-error');
    const emailError = document.getElementById('email-error');
    const passwordError = document.getElementById('password-error');
    const messageError = document.getElementById('message-error');

    const successMessage = document.getElementById('success-message');

    // Centralized function to show/hide errors
    const showErrorMessage = (element, isVisible, message = '') => {
        element.textContent = message;
        element.classList.toggle('visible', isVisible);
    };

    const validateField = (input, errorElement, validationFn) => {
        const isValid = validationFn(input.value);

        if (isValid) {
            input.classList.remove('invalid-input');
            input.classList.add('valid-input');
            showErrorMessage(errorElement, false);
        } else {
            input.classList.remove('valid-input');
            input.classList.add('invalid-input');
            showErrorMessage(errorElement, true, errorElement.dataset.message);
        }

        return isValid;
    };

    // Individual validation functions
    const validateName = (value) => /^[A-Za-z\s]{2,50}$/.test(value.trim());
    const validateEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
    const validatePassword = (value) => /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(value);
    const validateMessage = (value) => value.trim().length >= 10 && value.trim().length <= 500;

    // Store error messages in a data attribute
    document.querySelectorAll('.error-message').forEach(el => {
        el.dataset.message = el.textContent;
    });

    // Real-time validation
    nameInput.addEventListener('input', () => validateField(nameInput, nameError, validateName));
    emailInput.addEventListener('input', () => validateField(emailInput, emailError, validateEmail));
    passwordInput.addEventListener('input', () => validateField(passwordInput, passwordError, validatePassword));
    messageInput.addEventListener('input', () => validateField(messageInput, messageError, validateMessage));

    // Form submission logic
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Validate all fields on submit
        const isNameValid = validateField(nameInput, nameError, validateName);
        const isEmailValid = validateField(emailInput, emailError, validateEmail);
        const isPasswordValid = validateField(passwordInput, passwordError, validatePassword);
        const isMessageValid = validateField(messageInput, messageError, validateMessage);

        if (isNameValid && isEmailValid && isPasswordValid && isMessageValid) {
            // FIX: Replaced showErrorMessage with a direct class toggle to preserve the original text
            successMessage.classList.add('visible');
            form.reset();
            document.querySelectorAll('.valid-input, .invalid-input').forEach(input => {
                input.classList.remove('valid-input', 'invalid-input');
            });
            // FIX: Updated to remove the class directly
            setTimeout(() => successMessage.classList.remove('visible'), 3000);
        }
    });
});