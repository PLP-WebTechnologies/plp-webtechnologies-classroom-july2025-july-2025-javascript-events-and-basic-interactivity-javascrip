// =======================
// Part 1: Event Handling
// =======================

// Click event
const clickBtn = document.getElementById("clickBtn");
clickBtn.addEventListener("click", () => {
    document.getElementById("clickMsg").textContent = "Button clicked!";
});

// Hover event
const hoverBox = document.getElementById("hoverBox");
hoverBox.addEventListener("mouseover", () => {
    document.getElementById("hoverMsg").textContent = "Mouse is over the box!";
});
hoverBox.addEventListener("mouseout", () => {
    document.getElementById("hoverMsg").textContent = "";
});

// =======================
// Part 2: Interactive Features
// =======================

// 1. Light/Dark Mode Toggle
const themeBtn = document.getElementById("themeToggle");
const themeStatus = document.getElementById("themeStatus");
themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    themeStatus.textContent = document.body.classList.contains("dark-mode") ? "Current Mode: Dark" : "Current Mode: Light";
});

// 2. Counter
let counterValue = 0;
const counterDisplay = document.getElementById("counter");
document.getElementById("increase").addEventListener("click", () => {
    counterValue++;
    counterDisplay.textContent = counterValue;
});
document.getElementById("decrease").addEventListener("click", () => {
    counterValue--;
    counterDisplay.textContent = counterValue;
});

// 3. Collapsible FAQ
const questions = document.querySelectorAll(".faq .question");
questions.forEach(q => {
    q.addEventListener("click", () => {
        const answer = q.nextElementSibling;
        answer.style.display = answer.style.display === "block" ? "none" : "block";
    });
});

// =======================
// Part 3: Form Validation
// =======================
const form = document.getElementById("myForm");

form.addEventListener("submit", (e) => {
    e.preventDefault(); // prevent submission
    let valid = true;

    // Name validation
    const name = document.getElementById("name");
    if (name.value.trim() === "") {
        document.getElementById("nameError").textContent = "Name is required";
        valid = false;
    } else {
        document.getElementById("nameError").textContent = "";
    }

    // Email validation
    const email = document.getElementById("email");
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!email.value.match(emailPattern)) {
        document.getElementById("emailError").textContent = "Invalid email";
        valid = false;
    } else {
        document.getElementById("emailError").textContent = "";
    }

    // Password validation
    const password = document.getElementById("password");
    if (password.value.length < 6) {
        document.getElementById("passwordError").textContent = "Password must be at least 6 characters";
        valid = false;
    } else {
        document.getElementById("passwordError").textContent = "";
    }

    if (valid) {
        document.getElementById("formMsg").textContent = "Form submitted successfully!";
        form.reset();
    } else {
        document.getElementById("formMsg").textContent = "";
    }
});
