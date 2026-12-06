// NOVAFLOW HOMEPAGE JAVASCRIPT

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");
        menuToggle.setAttribute("aria-expanded", navLinks.classList.contains("active"));
    });

    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });
}

// Homepage contact form
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", event => {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const service = document.getElementById("service").value;
        const message = document.getElementById("message").value.trim();
        const formNote = document.getElementById("formNote");

        if (!name || !email || !service || !message) {
            formNote.textContent = "Please complete all the fields.";
            return;
        }

        const subject = encodeURIComponent("New NovaFlow Project Inquiry");
        const body = encodeURIComponent(
            `Name: ${name}\n` +
            `Email: ${email}\n` +
            `Service: ${service}\n\n` +
            `Project details:\n${message}`
        );

        formNote.textContent = "Your email app should open. Please press Send to submit your inquiry.";
        window.location.href =
            `mailto:novaflow.services09@gmail.com?subject=${subject}&body=${body}`;
    });
}
