// Event Handling + Form Validation
const form = document.getElementById("signup");
const username = document.getElementById("username");
const email = document.getElementById("email");
const password = document.getElementById("password");

const usernameError = document.getElementById("usernameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const formMessage = document.getElementById("formMessage");

// Validate form on submit
form.addEventListener("submit", (e) => {
  e.preventDefault(); // Prevent page refresh
  let valid = true;

  // Username validation
  if (username.value.trim().length < 3) {
    usernameError.textContent = "Username must be at least 3 characters.";
    valid = false;
  } else {
    usernameError.textContent = "";
  }

  // Email validation (simple regex)
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.value.match(emailPattern)) {
    emailError.textContent = "Enter a valid email.";
    valid = false;
  } else {
    emailError.textContent = "";
  }

  // Password validation
  if (password.value.length < 6) {
    passwordError.textContent = "Password must be at least 6 characters.";
    valid = false;
  } else {
    passwordError.textContent = "";
  }

  // Final message
  if (valid) {
    formMessage.textContent = "Form submitted successfully 🎉";
    formMessage.className = "success";
  } else {
    formMessage.textContent = "Please fix the errors above.";
    formMessage.className = "error";
  }
});

// Interactive Feature 1: Change background color
const colorBtn = document.getElementById("colorBtn");
colorBtn.addEventListener("click", () => {
  // Generate random color
  const randomColor = "#" + Math.floor(Math.random() * 16777215).toString(16);
  document.body.style.backgroundColor = randomColor;
});

// Interactive Feature 2: Live text preview
const liveInput = document.getElementById("liveInput");
const preview = document.getElementById("preview");

liveInput.addEventListener("input", () => {
  // Update preview as user types
  preview.textContent = liveInput.value || "Your text will appear here...";
});
