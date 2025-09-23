// --- Light/Dark Mode Toggle ---
const modeToggleBtn = document.getElementById('modeToggle');
modeToggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
});

// --- Counter Section ---
const countDisplay = document.getElementById('count');
const incrementBtn = document.getElementById('incrementBtn');
const decrementBtn = document.getElementById('decrementBtn');

let count = 0;

incrementBtn.addEventListener('click', () => {
    count++;
    updateCountDisplay();
});

decrementBtn.addEventListener('click', () => {
    count--;
    updateCountDisplay();
});

function updateCountDisplay() {
    countDisplay.textContent = count;
}

// --- FAQ Section: Toggle answers ---
const faqQuestions = document.querySelectorAll('.faq-question');
faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
        const answer = question.nextElementSibling;
        answer.classList.toggle('visible');
        question.classList.toggle('active');
    });
});

// --- Form Validation ---
const form = document.getElementById('signupForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const confirmPasswordInput = document.getElementById('confirmPassword');

const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');
const confirmPasswordError = document.getElementById('confirmPasswordError');
const formSuccess = document.getElementById('formSuccess');

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validateName() {
    const name = nameInput.value.trim();
    if (name === '') {
        nameError.textContent = "Name cannot be empty";
        return false;
    }
    nameError.textContent = '';
    return true;
}

function validateEmail() {
    const email = emailInput.value.trim();
    if (email === '') {
        emailError.textContent = "Email cannot be empty";
        return false;
    }
    if (!isValidEmail(email)) {
        emailError.textContent = "Invalid email format";
        return false;
    }
    emailError.textContent = '';
    return true;
}

function validatePassword() {
    const password = passwordInput.value;
    if (password.length < 6) {
        passwordError.textContent = "Password must be at least 6 characters";
        return false;
    }
    passwordError.textContent = '';
    return true;
}

function validateConfirmPassword() {
    if (confirmPasswordInput.value !== passwordInput.value) {
        confirmPasswordError.textContent = "Passwords do not match";
        return false;
    }
    confirmPasswordError.textContent = '';
    return true;
}

// Real-time validation
nameInput.addEventListener('input', validateName);
emailInput.addEventListener('input', validateEmail);
passwordInput.addEventListener('input', () => {
    validatePassword();
    validateConfirmPassword();
});
confirmPasswordInput.addEventListener('input', validateConfirmPassword);

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isPasswordValid = validatePassword();
    const isConfirmPassValid = validateConfirmPassword();

    if (isNameValid && isEmailValid && isPasswordValid && isConfirmPassValid) {
        formSuccess.textContent = "Form submitted successfully!";
        form.reset();
        nameError.textContent = '';
        emailError.textContent = '';
        passwordError.textContent = '';
        confirmPasswordError.textContent = '';
    } else {
        formSuccess.textContent = "";
    }
});
