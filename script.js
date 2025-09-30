document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("registrationForm");

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    // Collect data
    const fullName = document.getElementById("fullname").value.trim();
    const email = document.getElementById("email").value.trim();
    const cellphone = document.getElementById("cellphone").value.trim();
    const stage = document.getElementById("stage").value;

    // Save data to localStorage (or sessionStorage if preferred)
    const registrationData = { fullName, email, cellphone, stage };
    localStorage.setItem("registrationData", JSON.stringify(registrationData));

    // Redirect to confirmation page
    window.location.href = "confirmation.html";
  });
});
document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("themeToggleBtn");
  const body = document.body;

  // Load saved theme from localStorage
  const savedTheme = localStorage.getItem("theme") || "light";
  if (savedTheme === "dark") {
    body.classList.add("dark-theme");
    btn.textContent = "☀️ Light Mode";
  }

  btn.addEventListener("click", () => {
    body.classList.toggle("dark-theme");

    if (body.classList.contains("dark-theme")) {
      btn.textContent = "☀️ Light Mode";
      localStorage.setItem("theme", "dark");
    } else {
      btn.textContent = "🌙 Dark Mode";
      localStorage.setItem("theme", "light");
    }

    // Optionally toggle chat section styles if exists
    const chatSection = document.querySelector(".chat-section");
    if (chatSection) chatSection.classList.toggle("dark-theme");

    const chatBox = document.querySelector(".chat-box");
    if (chatBox) chatBox.classList.toggle("dark-theme");
  });
});
