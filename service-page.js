// NOVAFLOW INDIVIDUAL SERVICE PAGE CONTENT
const services = {
    "website-development.html": {
        category: "01 / DIGITAL PRESENCE",
        title: "Websites That Make Your Business Stand Out.",
        description: "We create modern, responsive and professional websites that help businesses establish their online presence and connect with customers.",
        icon: "✳",
        features: [
            ["◈", "Business Websites", "Professional websites that introduce your business and showcase your services."],
            ["⌘", "Landing Pages", "Focused pages designed to introduce an offer and encourage visitors to take action."],
            ["✧", "Responsive Design", "Websites that adapt to mobile phones, tablets and desktop screens."],
            ["▣", "Portfolio Websites", "Showcase your projects, work and achievements professionally."],
            ["↗", "Contact Forms", "Give potential customers an easy way to contact your business."],
            ["✳", "Website Redesign", "Improve the appearance and usability of your existing website."]
        ],
        options: ["Business Website", "Landing Page", "Portfolio Website", "Responsive Design", "Website Redesign", "Contact Form"],
        faqs: [
            ["How long does website development take?", "The timeline depends on the size and requirements of the project. We discuss the expected timeline before starting."],
            ["Will my website work on mobile?", "Yes. We aim to make websites responsive across phones, tablets and desktop devices."],
            ["Can you redesign my existing website?", "Yes. We can discuss improvements to your existing website's design, structure and usability."],
            ["Can I request custom features?", "Yes. Tell us what you have in mind and we can discuss the requirements."]
        ]
    },
    "social-media.html": {
        category: "02 / BRAND IDENTITY",
        title: "Build a Stronger Social Media Presence.",
        description: "We help businesses develop a consistent online identity through creative content, thoughtful planning and organised social media management.",
        icon: "◈",
        features: [
            ["✧", "Content Planning", "Organise your social media content with a consistent posting strategy."],
            ["▣", "Creative Designs", "Create visually engaging graphics for your business."],
            ["◈", "Page Management", "Keep your social media profiles organised and consistent."],
            ["✳", "Profile Optimisation", "Improve your profile presentation and business information."],
            ["↗", "Brand Identity", "Build a recognisable and consistent visual identity."],
            ["⌘", "Content Strategy", "Plan content around your business and audience."]
        ],
        options: ["Content Planning", "Post Designs", "Page Management", "Profile Optimisation", "Brand Identity", "Content Strategy"],
        faqs: [
            ["Which platforms can you work with?", "We can discuss platforms such as Instagram, Facebook and other relevant social networks."],
            ["Do you create social media posts?", "Yes. Creative post designs and content planning are among the services we offer."],
            ["Can you manage an existing business page?", "Yes. We can discuss your current page and the type of management you need."],
            ["Do I need an existing brand identity?", "No. We can discuss how to establish a consistent visual identity for your business."]
        ]
    },
    "ai-automation.html": {
        category: "03 / SMART SYSTEMS",
        title: "Work Smarter With Intelligent Automation.",
        description: "Simplify repetitive business tasks and explore intelligent digital systems that can make everyday workflows more efficient.",
        icon: "⌘",
        features: [
            ["⌘", "Workflow Automation", "Connect repetitive tasks into more organised workflows."],
            ["✧", "AI Chatbots", "Explore chatbots that can help respond to common customer questions."],
            ["◈", "Customer Inquiries", "Organise incoming customer inquiries and responses."],
            ["▣", "Task Automation", "Reduce repetitive manual work using suitable automation tools."],
            ["✳", "Business Integration", "Explore ways to connect the digital tools your business uses."],
            ["↗", "Process Improvement", "Identify opportunities to simplify existing workflows."]
        ],
        options: ["Workflow Automation", "AI Chatbot", "Customer Inquiry System", "Task Automation", "Business Integration", "Process Improvement"],
        faqs: [
            ["What is AI automation?", "It involves using AI and digital tools to simplify tasks and improve business workflows."],
            ["Can you build an AI chatbot?", "We can discuss chatbot integrations based on your business requirements and the available tools."],
            ["Can automation work with my existing systems?", "That depends on the systems and their integration capabilities. We can review your requirements."],
            ["Do I need technical knowledge?", "No. We can discuss your goals in straightforward terms and explain the proposed solution."]
        ]
    }
};

// Identify the service page reliably on both local hosting and GitHub Pages.
// Filtering empty path segments handles URLs with a trailing slash.
const pathSegments = window.location.pathname
    .split("/")
    .filter(segment => segment.length > 0);
const currentPage = decodeURIComponent(pathSegments[pathSegments.length - 1] || "index.html")
    .toLowerCase();
const currentPageFile = currentPage.endsWith(".html") ? currentPage : `${currentPage}.html`;
const service = services[currentPageFile];

if (!service) {
    document.querySelector("main").innerHTML = `
        <section class="section">
            <h1>Service not found.</h1>
            <a href="index.html" class="btn-primary">Return Home</a>
        </section>`;
} else {
    document.title = `${service.category} | NovaFlow`;
    document.getElementById("serviceCategory").textContent = service.category;
    document.getElementById("serviceTitle").textContent = service.title;
    document.getElementById("serviceDescription").textContent = service.description;
    document.getElementById("serviceIcon").textContent = service.icon;

    // Render service feature cards safely using textContent.
    const offeringGrid = document.getElementById("offeringGrid");
    service.features.forEach(feature => {
        const card = document.createElement("article");
        card.className = "offering-card";

        const icon = document.createElement("div");
        icon.className = "offering-icon";
        icon.textContent = feature[0];

        const heading = document.createElement("h3");
        heading.textContent = feature[1];

        const description = document.createElement("p");
        description.textContent = feature[2];

        card.append(icon, heading, description);
        offeringGrid.appendChild(card);
    });

    // Render accessible FAQ accordion.
    const faqList = document.getElementById("faqList");
    service.faqs.forEach((faq, index) => {
        const item = document.createElement("div");
        item.className = "faq-item";

        const question = document.createElement("button");
        question.className = "faq-question";
        question.type = "button";
        question.setAttribute("aria-expanded", "false");

        const questionText = document.createElement("span");
        questionText.textContent = faq[0];

        const symbol = document.createElement("span");
        symbol.textContent = "+";
        symbol.setAttribute("aria-hidden", "true");

        question.append(questionText, symbol);

        const answer = document.createElement("div");
        answer.className = "faq-answer";
        answer.id = `faq-answer-${index}`;
        answer.textContent = faq[1];
        answer.hidden = true;
        question.setAttribute("aria-controls", answer.id);

        question.addEventListener("click", () => {
            const wasOpen = !answer.hidden;

            faqList.querySelectorAll(".faq-answer").forEach(el => el.hidden = true);
            faqList.querySelectorAll(".faq-question").forEach(btn => {
                btn.setAttribute("aria-expanded", "false");
                btn.querySelector("span:last-child").textContent = "+";
            });

            if (!wasOpen) {
                answer.hidden = false;
                question.setAttribute("aria-expanded", "true");
                symbol.textContent = "−";
            }
        });

        item.append(question, answer);
        faqList.appendChild(item);
    });

    // Render selectable project-planner options.
    const plannerOptions = document.getElementById("plannerOptions");
    service.options.forEach((option, index) => {
        const label = document.createElement("label");
        label.className = "planner-option";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.name = "features";
        checkbox.value = option;
        checkbox.id = `feature-${index}`;

        const text = document.createElement("span");
        text.textContent = option;

        label.append(checkbox, text);
        plannerOptions.appendChild(label);
    });

    // Mobile navigation.
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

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

    // Project planner: opens a prefilled email draft.
    const plannerForm = document.getElementById("plannerForm");
    const plannerNote = document.getElementById("plannerNote");

    plannerForm.addEventListener("submit", event => {
        event.preventDefault();

        const name = document.getElementById("plannerName").value.trim();
        const email = document.getElementById("plannerEmail").value.trim();
        const message = document.getElementById("plannerMessage").value.trim();

        const selectedFeatures = [...plannerForm.querySelectorAll('input[name="features"]:checked')]
            .map(input => input.value);

        if (selectedFeatures.length === 0) {
            plannerNote.textContent = "Please select at least one feature.";
            return;
        }

        const subject = encodeURIComponent(`NovaFlow - ${service.category} Inquiry`);
        const body = encodeURIComponent(
            `Name: ${name}\n` +
            `Email: ${email}\n` +
            `Service: ${service.category}\n\n` +
            `Selected features:\n${selectedFeatures.join(", ")}\n\n` +
            `Project details:\n${message}`
        );

        plannerNote.textContent = "Your email app should open. Please press Send to submit your inquiry.";
        window.location.href = `mailto:novaflow.services09@gmail.com?subject=${subject}&body=${body}`;
    });
}
