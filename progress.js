document.addEventListener("DOMContentLoaded", () => {
  const progressInfo = document.getElementById("progressInfo");
  const lessonList = document.getElementById("lessonList");
  const titleEl = document.getElementById("selectedLessonTitle");
  const detailEl = document.getElementById("selectedLessonDetails");
  const videoContainer = document.getElementById("videoContainer"); // change from video/videoSource

  const regData = JSON.parse(localStorage.getItem("registrationData"));
  const lessons = JSON.parse(localStorage.getItem("selectedLessons"));

  // Show progress or message
  if (!regData || !lessons || lessons.length === 0) {
    if (progressInfo) {
      progressInfo.innerHTML = `<p>No registration or lesson data found. Please complete the form first.</p>`;
    }
    if (lessonList) {
      lessonList.innerHTML = "<li>No lessons found. Go select some first!</li>";
    }
    if (titleEl) titleEl.textContent = "No Lessons";
    if (detailEl) detailEl.textContent = "Return to the Lessons page to choose lessons.";
    if (videoContainer) videoContainer.innerHTML = ""; // clear iframe
    return;
  }

  // Display progress bars if progressInfo exists
  if (progressInfo) {
    // Simulate lesson progress (random)
    const progressData = lessons.map(lesson => {
      const progress = Math.floor(Math.random() * 100);
      return { lesson, progress };
    });

    progressInfo.innerHTML = `
      <h3>${regData.fullName}'s Progress</h3>
      <ul>
        ${progressData.map(l => `
          <li>
            <strong>${l.lesson}</strong> — ${l.progress}% complete
            <div class="progress-bar-container">
              <div class="progress-bar" style="width: ${l.progress}%;"></div>
            </div>
          </li>
        `).join("")}
      </ul>
    `;
  }

  // YouTube embed URLs for lessons
  const lessonVideos = {
    "Hip Hop": "https://www.youtube.com/embed/m0An5gXzheA",
    "Ballet": "https://www.youtube.com/embed/ImOrJZkzazs",
    "Salsa": "https://www.youtube.com/embed/fcT5LbAe_yQ",
    "Contemporary": "https://www.youtube.com/embed/huYtdVwDPl8",
    "Breakdance": "https://www.youtube.com/embed/WB7QQl2_GQY?list=PLn-lLmvRZlC4dgcRTD0muqZ0_hlC0CnS4",
    "Boombaya": "https://www.youtube.com/embed/X1hbQODLlJI"
  };

  // Populate lesson sidebar if it exists
  if (lessonList && titleEl && detailEl && videoContainer) {
    lessonList.innerHTML = ""; // Clear if any

    lessons.forEach(lesson => {
      const li = document.createElement("li");
      li.textContent = lesson;

      li.addEventListener("click", () => {
        titleEl.textContent = `${lesson} Lesson`;
        detailEl.textContent = `Great choice! You're now focusing on ${lesson}. Complete your practice and come back when ready.`;

        // Highlight selected
        document.querySelectorAll("#lessonList li").forEach(item => item.classList.remove("active"));
        li.classList.add("active");

        // Show YouTube iframe
        const videoURL = lessonVideos[lesson];
        if (videoURL) {
          videoContainer.innerHTML = `<iframe width="560" height="315" src="${videoURL}" 
            title="${lesson} Tutorial" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
        } else {
          videoContainer.innerHTML = "";
        }
      });

      lessonList.appendChild(li);
    });
  }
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

