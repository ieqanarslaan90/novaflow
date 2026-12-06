
// MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
    menuToggle.setAttribute(
        "aria-expanded",
        navLinks.classList.contains("active")
    );
});

// CLOSE MOBILE MENU AFTER CLICKING A LINK
document.querySelectorAll("#navLinks a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

// EXPAND AND COLLAPSE SERVICE DETAILS
const serviceButtons = document.querySelectorAll(".learn-btn");

serviceButtons.forEach(button => {
    button.addEventListener("click", () => {
        const serviceId = button.dataset.service;
        const details = document.getElementById(serviceId);
        const isCurrentlyOpen = !details.hidden;

        // Close all service descriptions first
        document.querySelectorAll(".service-details").forEach(item => {
            item.hidden = true;
        });

        document.querySelectorAll(".learn-btn").forEach(item => {
            item.textContent = "Explore service ↗";
            item.setAttribute("aria-expanded", "false");
        });

        // Open the selected one if it was previously closed
        if (!isCurrentlyOpen) {
            details.hidden = false;
            button.textContent = "Show less ↑";
            button.setAttribute("aria-expanded", "true");
        }
    });
});

// PREFILL CONTACT FORM WHEN A SERVICE IS SELECTED
document.querySelectorAll("[data-interest]").forEach(link => {
    link.addEventListener("click", () => {
        const serviceSelect = document.getElementById("service");
        serviceSelect.value = link.dataset.interest;
    });
});

// CONTACT FORM
const contactForm = document.getElementById("contactForm");
const formNote = document.getElementById("formNote");

contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const service = document.getElementById("service").value;
    const message = document.getElementById("message").value.trim();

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

    const mailtoLink =
        `mailto:novaflow.services09@gmail.com?subject=${subject}&body=${body}`;

    formNote.textContent =
        "Your email app should open. Please press Send to submit your inquiry.";

    window.location.href = mailtoLink;
});
