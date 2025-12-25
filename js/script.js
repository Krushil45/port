const toggle = document.getElementById("themeToggle");

toggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  document.body.classList.toggle("light");

  toggle.textContent =
    document.body.classList.contains("dark") ? "🌙" : "☀️";
});

// EMAILJS
(function () {
  emailjs.init("HzdV5oVAPpWB-ZRzl");
})();

document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  emailjs.sendForm(
    "service_tarcrzi",
    "template_n8zi8nd",
    this
  ).then(() => {
    alert("Message Sent Successfully");
    this.reset();
  }, () => {
    alert("Failed to send message");
  });
});
