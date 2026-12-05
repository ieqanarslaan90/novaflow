
// ==========================
// NOVAFLOW - JAVASCRIPT
// ==========================

// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");

  menuToggle.setAttribute("aria-expanded", String(isOpen));
});


// CLOSE MENU AFTER CLICKING A LINK

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});


// AUTOMATIC COPYRIGHT YEAR

document.getElementById("year").textContent =
  new Date().getFullYear();


// CONTACT FORM

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

// IMPORTANT:
// Replace this with your actual business email.

const BUSINESS_EMAIL = "your-email@example.com";

contactForm.addEventListener("submit", function(event) {
  event.preventDefault();

  if (!contactForm.reportValidity()) {
    return;
  }

  const formData = new FormData(contactForm);

  const name = formData.get("name");
  const email = formData.get("email");
  const service = formData.get("service");
  const message = formData.get("message");

  const subject = `New Project Enquiry - ${service}`;

  const body = `
Hello NovaFlow,

I would like to enquire about your services.

Name: ${name}

Email: ${email}

Service Required: ${service}

Project Details:
${message}

`;

  const mailtoLink =
    `mailto:${BUSINESS_EMAIL}` +
    `?subject=${encodeURIComponent(subject)}` +
    `&body=${encodeURIComponent(body)}`;

  formStatus.textContent =
    "Opening your email application. Please send the prepared enquiry.";

  window.location.href = mailtoLink;
});


// SMOOTH SCROLL FOR INTERNAL LINKS

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", function(event) {
    const targetId = this.getAttribute("href");

    if (targetId === "#") {
      event.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    }
  });
});
