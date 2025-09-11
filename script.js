// ================================
// FORM VALIDATION
// ================================
document.getElementById("signupForm").addEventListener("submit", function(event) {
  event.preventDefault(); // Prevent form submission

  let username = document.getElementById("username").value.trim();
  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value.trim();
  let message = document.getElementById("formMessage");

  // Custom validation
  if (username === "" || email === "" || password === "") {
    message.textContent = "All fields are required!";
    message.style.color = "red";
  } else if (!email.includes("@") || !email.includes(".")) {
    message.textContent = "Please enter a valid email!";
    message.style.color = "red";
  } else if (password.length < 6) {
    message.textContent = "Password must be at least 6 characters long!";
    message.style.color = "red";
  } else {
    message.textContent = "Form submitted successfully!";
    message.style.color = "green";
  }
});

// ================================
// TOGGLE PASSWORD VISIBILITY
// ================================
document.getElementById("togglePassword").addEventListener("click", function() {
  let pwd = document.getElementById("password");
  pwd.type = (pwd.type === "password") ? "text" : "password";
});

// ================================
// INTERACTIVE FEATURE 1: COLOR CHANGER
// ================================
document.getElementById("colorBtn").addEventListener("click", function() {
  let colors = ["#ffcccc", "#ccffcc", "#ccccff", "#ffffcc", "#ffe6cc"];
  let randomColor = colors[Math.floor(Math.random() * colors.length)];
  document.body.style.backgroundColor = randomColor;
});

// ================================
// INTERACTIVE FEATURE 2: COUNTER
// ================================
let counterValue = 0;

document.getElementById("increaseBtn").addEventListener("click", function() {
  counterValue++;
  document.getElementById("counter").textContent = counterValue;
});

document.getElementById("decreaseBtn").addEventListener("click", function() {
  counterValue--;
  document.getElementById("counter").textContent = counterValue;
});
