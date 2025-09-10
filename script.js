// ============================
// FORM VALIDATION
// ============================
document.getElementById("signupForm").addEventListener("submit", function (e) {
  e.preventDefault(); // Prevent form from submitting automatically

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const message = document.getElementById("formMessage");

  // Basic validation rules
  if (name.length < 3) {
    message.textContent = "Name must be at least 3 characters long.";
    message.style.color = "red";
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    message.textContent = "Enter a valid email address.";
    message.style.color = "red";
    return;
  }

  if (password.length < 6) {
    message.textContent = "Password must be at least 6 characters.";
    message.style.color = "red";
    return;
  }

  // If all checks pass
  message.textContent = "Form submitted successfully!";
  message.style.color = "green";
});

// ============================
// FEATURE 1: CLICK COUNTER
// ============================
let count = 0;
document.getElementById("countBtn").addEventListener("click", function () {
  count++;
  document.getElementById("counter").textContent = count;
});

// ============================
// FEATURE 2: DARK/LIGHT THEME
// ============================
document.getElementById("themeBtn").addEventListener("click", function () {
  document.body.classList.toggle("dark-theme");
});
