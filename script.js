// Smooth scroll effect for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href"))
      .scrollIntoView({ behavior: "smooth" });
  });
});

// Hire Me button action
document.getElementById("hireMeBtn").addEventListener("click", () => {
  window.location.href = "#contact";
});

// Contact form submission (dummy)
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  document.getElementById("formResponse").innerText = "Thank you! I’ll get back to you soon.";
  this.reset();
});