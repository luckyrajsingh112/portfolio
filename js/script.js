// Typing effect for the role line
const roles = ["BCA Graduate", "Web Development Student", "HTML, CSS & JavaScript Developer"];
const typed = document.getElementById("typed");
let r = 0, c = 0, deleting = false;

function type() {
  const word = roles[r];
  typed.textContent = word.slice(0, c);
  if (!deleting && c < word.length) { c++; setTimeout(type, 90); }
  else if (!deleting) { deleting = true; setTimeout(type, 1400); }
  else if (c > 0) { c--; setTimeout(type, 45); }
  else { deleting = false; r = (r + 1) % roles.length; setTimeout(type, 300); }
}
if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  typed.textContent = roles[0];
} else {
  type();
}

// Highlight the current section in the navbar
new bootstrap.ScrollSpy(document.body, { target: ".navbar", offset: 90 });

// Close the mobile menu after clicking a link
document.querySelectorAll(".navbar .nav-link").forEach(function (link) {
  link.addEventListener("click", function () {
    const menu = document.getElementById("menu");
    if (menu.classList.contains("show")) bootstrap.Collapse.getInstance(menu).hide();
  });
});

// Back-to-top button
const toTop = document.getElementById("toTop");
window.addEventListener("scroll", function () {
  toTop.style.display = window.scrollY > 400 ? "block" : "none";
});
toTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });

// Contact form opens the visitor's email app
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const message = document.getElementById("message").value.trim();
  const error = document.getElementById("formError");
  if (!name || !message) { error.style.display = "block"; return; }
  error.style.display = "none";
  const subject = encodeURIComponent("Portfolio message from " + name);
  const body = encodeURIComponent(message);
  window.location.href = "mailto:luckyrajsingh112@gmail.com?subject=" + subject + "&body=" + body;
});

// Scroll reveal: elements fade and slide in when they enter the screen
const revealItems = document.querySelectorAll(
  "section .section-title, .lead-text, .skill-chip, .soft, .card-dark, .edu-item, #contact .col-md-5, #contact .col-md-7"
);
revealItems.forEach(function (el, i) {
  el.classList.add("reveal");
  // small stagger for items that sit next to each other
  el.style.transitionDelay = ((i % 4) * 0.1) + "s";
});
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        const el = entry.target;
        el.classList.add("show");
        observer.unobserve(el);
        if (!el.classList.contains("section-title")) {
          // once it has appeared, hand control back to the hover effects
          setTimeout(function () {
            el.classList.remove("reveal", "show");
            el.style.transitionDelay = "";
          }, 1300);
        }
      }
    });
  }, { threshold: 0.15 });
  revealItems.forEach(function (el) { observer.observe(el); });
} else {
  revealItems.forEach(function (el) { el.classList.add("show"); });
}

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();
