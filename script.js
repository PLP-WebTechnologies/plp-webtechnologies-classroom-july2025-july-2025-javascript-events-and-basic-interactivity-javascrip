// 🌟 Interactive Web Page with JavaScript

// --- Part 1: Event Handling with Toggle Message ---
const greetBtn = document.getElementById("greetBtn");
const greetMessage = document.getElementById("greetMessage");

// When button is clicked, toggle visibility of the message
greetBtn.addEventListener("click", () => {
  if (greetMessage.style.display === "none" || greetMessage.style.display === "") {
    greetMessage.textContent = "Hello there! You just clicked the button 😄";
    greetMessage.style.display = "block";
  } else {
    greetMessage.style.display = "none";
  }
});

// --- Part 2: Interactive Elements ---
// Dark Mode Toggle
const toggleMode = document.getElementById("toggleMode");
toggleMode.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

// Counter Game
let count = 0;
const countDisplay = document.getElementById("count");
document.getElementById("increment").addEventListener("click", () => {
  count++;
  countDisplay.textContent = count;
});
document.getElementById("decrement").addEventListener("click", () => {
  count--;
  countDisplay.textContent = count;
});
document.getElementById("reset").addEventListener("click", () => {
  count = 0;
  countDisplay.textContent = count;
});

// --- Part 3: Form Validation ---
const form = document.getElementById("userForm");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  let valid = true;
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  // Reset errors
  document.getElementById("nameError").textContent = "";
  document.getElementById("emailError").textContent = "";
  document.getElementById("passwordError").textContent = "";
  document.getElementById("formSuccess").textContent = "";

  // Validate Name
  if (name === "") {
    document.getElementById("nameError").textContent = "Name is required.";
    valid = false;
  }

  // Validate Email with regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    document.getElementById("emailError").textContent = "Enter a valid email.";
    valid = false;
  }

  // Validate Password
  if (password.length < 6) {
    document.getElementById("passwordError").textContent = "Password must be at least 6 characters.";
    valid = false;
  }

  if (valid) {
    document.getElementById("formSuccess").textContent = "Form submitted successfully! ✅";
    form.reset();
  }
});
