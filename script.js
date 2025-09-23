// =======================
// Part 1: Light/Dark Mode
// =======================
const toggleModeBtn = document.getElementById("toggleMode");

toggleModeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  if (document.body.classList.contains("dark-mode")) {
    toggleModeBtn.textContent = "Toggle Light Mode";
  } else {
    toggleModeBtn.textContent = "Toggle Dark Mode";
  }
});

// =======================
// Part 2: Counter Example
// =======================
let count = 0;
const countDisplay = document.getElementById("countDisplay");
const increaseBtn = document.getElementById("increaseBtn");
const decreaseBtn = document.getElementById("decreaseBtn");
const resetBtn = document.getElementById("resetBtn");

increaseBtn.addEventListener("click", () => {
  count++;
  countDisplay.textContent = `Count: ${count}`;
});

decreaseBtn.addEventListener("click", () => {
  count--;
  countDisplay.textContent = `Count: ${count}`;
});

resetBtn.addEventListener("click", () => {
  count = 0;
  countDisplay.textContent = `Count: ${count}`;
});

// =======================
// Part 2: FAQ Toggle
// =======================
const faqs = document.querySelectorAll(".faq button");

faqs.forEach((btn) => {
  btn.addEventListener("click", () => {
    const content = btn.nextElementSibling;
    content.style.display =
      content.style.display === "block" ? "none" : "block";
  });
});

// =======================
// Part 3: Form Validation
// =======================
const form = document.getElementById("signupForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const formSuccess = document.getElementById("formSuccess");

form.addEventListener("submit", (e) => {
  e.preventDefault(); // stop form from submitting

  let valid = true;

  // Validate Name
  if (nameInput.value.trim() === "") {
    nameError.textContent = "Name is required.";
    valid = false;
  } else {
    nameError.textContent = "";
  }

  // Validate Email
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!emailPattern.test(emailInput.value.trim())) {
    emailError.textContent = "Enter a valid email address.";
    valid = false;
  } else {
    emailError.textContent = "";
  }

  // Validate Password
  if (passwordInput.value.length < 6) {
    passwordError.textContent = "Password must be at least 6 characters.";
    valid = false;
  } else {
    passwordError.textContent = "";
  }

  // Show success message if valid
  if (valid) {
    formSuccess.textContent = "Signup successful!";
    form.reset();
  } else {
    formSuccess.textContent = "";
  }
});
