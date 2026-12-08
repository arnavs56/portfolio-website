// 1. Mobile menu: open / close when the ☰ button is clicked
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", function () {
  nav.classList.toggle("open");
});

// Close the menu after clicking a link
nav.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    nav.classList.remove("open");
  });
});

// 2. Contact form: simple check before "sending"
const form = document.getElementById("contactForm");
const status = document.getElementById("status");

form.addEventListener("submit", function (event) {
  event.preventDefault();   // stop page reload

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (name === "" || email === "" || message === "") {
    status.textContent = "Please fill in all fields.";
    status.className = "status error";
  } else if (!email.includes("@") || !email.includes(".")) {
    status.textContent = "Please enter a valid email address.";
    status.className = "status error";
  } else {
    status.textContent = "Thanks " + name + "! Your message was sent.";
    status.className = "status ok";
    form.reset();
  }
});

// 3. Footer: show the current year automatically
document.getElementById("year").textContent = new Date().getFullYear();
