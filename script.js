const header = document.querySelector(".site-header");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const navItems = document.querySelectorAll(".nav-links a");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    navToggle.classList.toggle("open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });
}

navItems.forEach((link) => {
  link.addEventListener("click", () => {
    if (!navLinks || !navToggle) return;
    navLinks.classList.remove("open");
    navToggle.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

window.addEventListener("scroll", () => {
  if (header) header.classList.toggle("scrolled", window.scrollY > 10);
});

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

  const skillsSection = document.querySelector("#skills");
  if (skillsSection) {
    const skillObserver = new IntersectionObserver((entries, observer) => {
      if (!entries[0].isIntersecting) return;
      document.querySelectorAll(".progress-bar").forEach((bar) => {
        bar.style.width = `${bar.dataset.progress}%`;
      });
      observer.unobserve(skillsSection);
    }, { threshold: 0.25 });

    skillObserver.observe(skillsSection);
  }
} else {
  document.querySelectorAll(".reveal").forEach((element) => element.classList.add("visible"));
  document.querySelectorAll(".progress-bar").forEach((bar) => {
    bar.style.width = `${bar.dataset.progress}%`;
  });
}

const form = document.querySelector(".contact-form");
const status = document.querySelector(".form-status");

function setError(field, message) {
  field.classList.toggle("invalid", Boolean(message));
  const error = field.parentElement.querySelector(".error");
  if (error) error.textContent = message;
}

function validateField(field) {
  const value = field.value.trim();
  if (!value) {
    setError(field, `Please enter ${field.name === "name" ? "your name" : `a ${field.name}`}.`);
    return false;
  }

  if (field.type === "email") {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(value)) {
      setError(field, "Please enter a valid email address.");
      return false;
    }
  }

  setError(field, "");
  return true;
}

if (form && status) {
  form.querySelectorAll("input, textarea").forEach((field) => {
    field.addEventListener("blur", () => validateField(field));
    field.addEventListener("input", () => {
      if (field.classList.contains("invalid")) validateField(field);
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const fields = [...form.querySelectorAll("input, textarea")];
    const isValid = fields.map(validateField).every(Boolean);

    if (!isValid) {
      status.textContent = "";
      fields.find((field) => field.classList.contains("invalid"))?.focus();
      return;
    }

    status.textContent = "Thanks! Your message has been ready to send.";
    form.reset();
    fields.forEach((field) => setError(field, ""));
  });
}

document.querySelectorAll(".year").forEach((year) => {
  year.textContent = new Date().getFullYear();
});
