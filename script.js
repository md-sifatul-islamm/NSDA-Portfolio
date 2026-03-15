// Back to top
const btn = document.getElementById("topBtn");
window.onscroll = () => {
  btn.style.display = window.scrollY > 200 ? "block" : "none";
};
btn.onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });

// Form validation
const form = document.getElementById("contactForm");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Form submitted successfully!");
  });
}
