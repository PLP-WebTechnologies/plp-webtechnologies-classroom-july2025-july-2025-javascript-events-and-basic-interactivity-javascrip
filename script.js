// ===== Theme Toggle =====
const toggleThemeBtn = document.getElementById("toggleTheme");
toggleThemeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  toggleThemeBtn.textContent = document.body.classList.contains("dark")
    ? "Switch to Light Mode"
    : "Switch to Dark Mode";
});

// ===== Counter =====
let count = 0;
const counterValue = document.getElementById("counterValue");
document.getElementById("increaseBtn").addEventListener("click", () => {
  count++;
  counterValue.textContent = count;
});
document.getElementById("decreaseBtn").addEventListener("click", () => {
  count--;
  counterValue.textContent = count;
});
document.getElementById("resetBtn").addEventListener("click", () => {
  count = 0;
  counterValue.textContent = count;
});

// ===== FAQ =====
const faqQuestions = document.querySelectorAll(".faq-question");
faqQuestions.forEach((q) => {
  q.addEventListener("click", () => {
    const answer = q.nextElementSibling;
    answer.classList.toggle("hidden");
  });
});

// ===== Form Validation =====
const form = document.getElementById("registerForm");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirmPassword").value;
  const message = document.getElementById("formMessage");

  if (!name || !email || !password || !confirmPassword) {
    message.textContent = "All fields are required!";
    message.style.color = "red";
    return;
  }
  const emailRegex = /^\S+@\S+\.\S+$/;
  if (!emailRegex.test(email)) {
    message.textContent = "Invalid email format!";
    message.style.color = "red";
    return;
  }
  if (password.length < 6) {
    message.textContent = "Password must be at least 6 characters!";
    message.style.color = "red";
    return;
  }
  if (password !== confirmPassword) {
    message.textContent = "Passwords do not match!";
    message.style.color = "red";
    return;
  }
  message.textContent = "Form submitted successfully!";
  message.style.color = "green";
  form.reset();
});

// ===== Key Press Event =====
const keyInput = document.getElementById("keyInput");
const keyOutput = document.getElementById("keyOutput");
keyInput.addEventListener("keydown", (e) => {
  keyOutput.textContent = `You pressed: ${e.key}`;
});

// ===== Background Color Changer =====
const colorPicker = document.getElementById("colorPicker");
const applyBtn = document.getElementById("applyColor");
const resetBtn = document.getElementById("resetColor");
const flagBtn = document.getElementById("flagColor");

applyBtn.addEventListener("click", () => {
  document.body.style.background = colorPicker.value;
});

resetBtn.addEventListener("click", () => {
  document.body.style.background = "#f4f4f4";
});

// Ethiopian flag colors
const flagColors = ["#078930", "#FFEB3B", "#E30B17"]; // green, yellow, red
let flagIndex = 0;
flagBtn.addEventListener("click", () => {
  document.body.style.background = flagColors[flagIndex];
  flagIndex = (flagIndex + 1) % flagColors.length;
});
