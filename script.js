// Part 1: Event Handling
document.getElementById("messageBtn").addEventListener("click", function() {
  document.getElementById("message").style.display = "block";
});

// Part 2: Interactive Elements
let count = 0;
document.getElementById("increase").addEventListener("click", () => {
  count++;
  document.getElementById("counter").textContent = count;
});
document.getElementById("decrease").addEventListener("click", () => {
  count--;
  document.getElementById("counter").textContent = count;
});

// Theme Toggle
document.getElementById("toggleTheme").addEventListener("click", () => {
  document.body.classList.toggle("dark-theme");
});

// Part 3: Form Validation
document.getElementById("signupForm").addEventListener("submit", function(event) {
  event.preventDefault(); // stop form if invalid

  let isValid = true;

  // Name validation
  const name = document.getElementById("name").value.trim();
  if (name === "") {
    document.getElementById("nameError").textContent = "Name is required";
    isValid = false;
  } else {
    document.getElementById("nameError").textContent = "";
  }

  // Email validation
  const email = document.getElementById("email").value.trim();
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(emailPattern)) {
    document.getElementById("emailError").textContent = "Invalid email";
    isValid = false;
  } else {
    document.getElementById("emailError").textContent = "";
  }

  // Password validation
  const password = document.getElementById("password").value;
  if (password.length < 6 || !/\d/.test(password)) {
    document.getElementById("passwordError").textContent = "Password must be 6+ chars and include a number";
    isValid = false;
  } else {
    document.getElementById("passwordError").textContent = "";
  }

  if (isValid) {
    alert("Form submitted successfully");
    // form.submit() could go here if you want actual submission
  }
});
