// THEME TOGGLE + COLOR PICKER
const themeToggle = document.getElementById("themeToggle");
const themeOptions = document.getElementById("themeOptions");
const themeColors = document.querySelectorAll(".theme-color");

// Show/hide color options or toggle dark/light with Shift key
themeToggle.addEventListener("click", (event) => {
  if (event.shiftKey) {
    // Toggle dark/light theme
    document.body.dataset.theme = document.body.dataset.theme === "dark" ? "light" : "dark";
  } else {
    // Show/hide color options
    themeOptions.style.display = themeOptions.style.display === "flex" ? "none" : "flex";
  }
});

// Apply selected color theme
themeColors.forEach(color => {
  color.addEventListener("click", () => {
    const selectedTheme = color.getAttribute("data-theme");
    document.body.dataset.theme = selectedTheme;
    themeOptions.style.display = "none"; // hide palette
  });
});

// SET CURRENT YEAR
document.getElementById("year").textContent = new Date().getFullYear();

 const scrollBtn = document.getElementById("scrollTopBtn");

      // Show/Hide button on scroll
      window.addEventListener("scroll", () => {
        if (window.scrollY > 200) {
          scrollBtn.style.display = "flex";
        } else {
          scrollBtn.style.display = "none";
        }
      });

      // Smooth scroll to top
      function scrollToTop() {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }

// REVEAL ANIMATIONS
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("show");
        observer.unobserve(e.target);
      }
    });
  },
  { threshold: 0.15 }
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// LIGHTBOX
function openLightbox(img) {
  document.getElementById("lightbox").style.display = "block";
  document.getElementById("lightbox-img").src = img.src;
}
function closeLightbox() {
  document.getElementById("lightbox").style.display = "none";
}

// CONNECT CARD
function openConnectCard() {
  document.getElementById("connectCard").style.display = "flex";
}
function closeConnectCard() {
  document.getElementById("connectCard").style.display = "none";
}

// FORM SUBMIT ALERT
function handleSubmit(form) {
  alert("Message sent!");
  form.reset();
}
const cursor = document.querySelector('.custom-cursor');

document.addEventListener('mousemove', e => {
  cursor.style.top = e.clientY + 'px';
  cursor.style.left = e.clientX + 'px';
});
