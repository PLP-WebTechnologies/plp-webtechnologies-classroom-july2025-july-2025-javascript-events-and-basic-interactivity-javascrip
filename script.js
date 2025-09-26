// 🌗 Light/Dark Mode Toggle
document.getElementById("themeToggle").addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
  });
  
  // 🎮 Counter Game
  let count = 0;
  document.getElementById("counterBtn").addEventListener("click", () => {
    count++;
    document.getElementById("counterDisplay").textContent = count;
  });
  
  // 📋 FAQ Toggle
  const faqQuestions = document.querySelectorAll(".faq-question");
  faqQuestions.forEach(question => {
    question.addEventListener("click", () => {
      const answer = question.nextElementSibling;
      answer.classList.toggle("visible");
    });
  });
  
  // ✅ Form Validation
  document.getElementById("myForm").addEventListener("submit", function(e) {
    e.preventDefault(); // Prevent form submission
  
    const name = document.getElementById("nameInput").value.trim();
    const email = document.getElementById("emailInput").value.trim();
    const password = document.getElementById("passwordInput").value;
    const feedback = document.getElementById("formFeedback");
  
    let errors = [];
  
    // Name validation
    if (name === "") {
      errors.push("Name is required.");
    }
  
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      errors.push("Enter a valid email address.");
    }
  
    // Password validation
    if (password.length < 6) {
      errors.push("Password must be at least 6 characters.");
    }
  
    // Display feedback
    if (errors.length > 0) {
      feedback.innerHTML = errors.map(err => `<p>${err}</p>`).join("");
      feedback.style.color = "red";
    } else {
      feedback.textContent = "Form submitted successfully!";
      feedback.style.color = "green";
    }
  });