// Counter feature
let count = 0;
const countSpan = document.getElementById("count");
document.getElementById("increase").addEventListener("click", () => {
  count++;
  countSpan.textContent = count;
});
document.getElementById("decrease").addEventListener("click", () => {
  count--;
  countSpan.textContent = count;
});

// FAQ collapsible
document.querySelectorAll(".faq-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const content = btn.nextElementSibling;
    content.classList.toggle("open");
  });
});

// Form validation
document.getElementById("myForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const msg = document.getElementById("formMessage");

  if (name === "" || email === "" || password === "") {
    msg.textContent = "All fields are required!";
    msg.style.color = "red";
    return;
  }

  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!emailPattern.test(email)) {
    msg.textContent = "Enter a valid email!";
    msg.style.color = "red";
    return;
  }

  if (password.length < 6) {
    msg.textContent = "Password must be at least 6 characters.";
    msg.style.color = "red";
    return;
  }

  msg.textContent = "Form submitted successfully!";
  msg.style.color = "green";
});
