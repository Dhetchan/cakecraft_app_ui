const loginForm = document.querySelector(".login-form");
// Confirm password validation
const registerForm = document.querySelector(".register-form");
const showLogin = document.getElementById("show-login");
const showRegister = document.getElementById("show-register");
const form = document.getElementById("registerForm");

showRegister.addEventListener("click", (e) => {
  e.preventDefault();
  loginForm.classList.remove("active");
  registerForm.classList.add("active");
});

showLogin.addEventListener("click", (e) => {
  e.preventDefault();
  registerForm.classList.remove("active");
  loginForm.classList.add("active");
});

registerForm.addEventListener("submit", (e) => {
  const password = registerForm.querySelector(
    'input[placeholder="Password"]',
  ).value;
  const confirmPassword = registerForm.querySelector(
    'input[placeholder="Confirm Password"]',
  ).value;

  if (password !== confirmPassword) {
    e.preventDefault();
    alert("Passwords do not match! Please re-enter.");
  }
});

document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault(); // stop form from reloading page
  // TODO: Validate credentials here
  // Redirect after successful login
  window.location.href = "/Front_End/Client/HTML/index.html"; // change to your home page file
});

// Wait until page loads
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("registerForm");

  form.addEventListener("submit", function (e) {
    e.preventDefault(); // prevent page reload

    // Example: You can validate here if needed

    // Redirect after success
    window.location.href = "/Front_End/Client/HTML/index.html";
  });
});

// Auto-fill day dropdown
const daySelect = document.getElementById("dob-day");
if (daySelect) {
  for (let i = 1; i <= 31; i++) {
    const option = document.createElement("option");
    option.value = i;
    option.textContent = i;
    daySelect.appendChild(option);
  }
}
