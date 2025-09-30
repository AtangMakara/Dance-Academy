document.addEventListener("DOMContentLoaded", function () {
    const userInfoDiv = document.getElementById("userInfo");
    const lessonForm = document.getElementById("lessonForm");
    const lessonOutput = document.getElementById("lessonOutput");

    // Load registration data from localStorage
    const regDataJSON = localStorage.getItem("registrationData");

    if (!regDataJSON) {
        userInfoDiv.innerHTML = "<p>Error: No registration data found. Please register first.</p>";
        lessonForm.style.display = "none";
        return;
    }

    const regData = JSON.parse(regDataJSON);

    // Display user info
    userInfoDiv.innerHTML = `
    <p><strong>Full Name:</strong> ${regData.fullName}</p>
    <p><strong>Email:</strong> ${regData.email}</p>
    <p><strong>Cellphone:</strong> ${regData.cellphone}</p>
    <p><strong>Stage:</strong> ${regData.stage === 'little' ? 'Little Training' : 'No Training at All'}</p>
  `;
  // Select All Lessons button functionality
const selectAllBtn = document.getElementById("selectAllBtn");

selectAllBtn.addEventListener("click", function () {
  const lessonCheckboxes = document.querySelectorAll('input[name="lessons"]');
  lessonCheckboxes.forEach(checkbox => {
    checkbox.checked = true;
  });
});


    // Handle lesson form submission
    lessonForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const selectedLessons = Array.from(lessonForm.elements.lessons)
            .filter(input => input.checked)
            .map(input => input.value);

        if (selectedLessons.length === 0) {
            lessonOutput.textContent = "Please select at least one lesson.";
            lessonOutput.style.color = "red";
            return;
        }

        lessonOutput.style.color = "green";
        lessonOutput.innerHTML = `
      <strong>Lessons added to your plan:</strong><br>
      <ul>${selectedLessons.map(lesson => `<li>${lesson}</li>`).join("")}</ul>
    `;
    localStorage.setItem("selectedLessons", JSON.stringify(selectedLessons));

        // 🎉 Trigger confetti
        confetti({
            particleCount: 150,
            spread: 70,
            origin: { y: 0.6 },
        });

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


