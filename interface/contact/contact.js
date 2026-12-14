window.PortfolioModules = window.PortfolioModules || {};

window.PortfolioModules.setupContactForm = function setupContactForm() {
  const form = document.getElementById("contactForm");
  const feedback = document.getElementById("formFeedback");
  if (!form || !feedback) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const service = form.service.value;
    const message = form.message.value.trim();

    feedback.className = "form-feedback";

    if (!name || !email || !message) {
      feedback.textContent = "Please fill in your name, email, and message.";
      feedback.classList.add("is-error");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      feedback.textContent = "Please enter a valid email address.";
      feedback.classList.add("is-error");
      return;
    }

    const subject = encodeURIComponent(`[Portfolio - ${service}] Message from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nTopic: ${service}\n\n${message}`);
    window.location.href = `mailto:sanuedits26@gmail.com?subject=${subject}&body=${body}`;

    feedback.textContent = `Opening your email app to send your "${service}" message to sanuedits26@gmail.com.`;
    feedback.classList.add("is-success");
    form.reset();
  });
};
