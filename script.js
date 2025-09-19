// -------------------------------
// Event handling and interactions
// -------------------------------

// 1. FORM VALIDATION (Custom, no HTML5-only validation)
document.getElementById("contactForm").addEventListener("submit", function(event) {
  event.preventDefault(); // stop form from submitting

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const errorElement = document.getElementById("formError");

  // Reset error message
  errorElement.textContent = "";

  // Validate fields
  if (name === "" || email === "" || message === "") {
    errorElement.textContent = "All fields are required.";
    return;
  }

  // Simple email check
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    errorElement.textContent = "Please enter a valid email address.";
    return;
  }

  alert("Form submitted successfully!");
});

// 2. BUTTON INTERACTION – Change background color randomly
document.getElementById("colorButton").addEventListener("click", function() {
  const colors = ["#FFB6C1", "#ADD8E6", "#90EE90", "#FFD700", "#FFA07A"];
  const randomColor = colors[Math.floor(Math.random() * colors.length)];
  document.body.style.backgroundColor = randomColor;
});

// 3. PASSWORD TOGGLE – Show/Hide password text
document.getElementById("togglePassword").addEventListener("click", function() {
  const pwd = document.getElementById("password");
  pwd.type = (pwd.type === "password") ? "text" : "password";
});

// 4. COUNTER FEATURE – Counts button clicks
let count = 0;
document.getElementById("countButton").addEventListener("click", function() {
  count++;
  document.getElementById("count").textContent = count;
});

