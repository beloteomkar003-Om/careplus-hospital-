
// ======================================
// CAREPLUS HOSPITAL
// JAVASCRIPT
// ======================================


// 1. MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
const navLinks = document.querySelectorAll(".nav-link");

menuToggle.addEventListener("click", () => {

    navMenu.classList.toggle("active");

    const isOpen = navMenu.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

});


// Close mobile menu after clicking a navigation link

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute(
            "aria-label",
            "Open navigation menu"
        );

    });

});


// Close mobile menu when clicking outside

document.addEventListener("click", (event) => {

    if (
        !navMenu.contains(event.target) &&
        !menuToggle.contains(event.target)
    ) {

        navMenu.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute(
            "aria-label",
            "Open navigation menu"
        );

    }

});


// 2. AUTOMATIC COPYRIGHT YEAR

const currentYear = document.getElementById("currentYear");

currentYear.textContent = new Date().getFullYear();


// 3. PREVENT PAST APPOINTMENT DATES

const appointmentDate = document.getElementById("appointmentDate");

const today = new Date();

const localToday = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0")
].join("-");

appointmentDate.min = localToday;


// 4. APPOINTMENT FORM

const appointmentForm = document.getElementById("appointmentForm");

const formMessage = document.getElementById("formMessage");

appointmentForm.addEventListener("submit", (event) => {

    event.preventDefault();

    // Validate form fields

    if (!appointmentForm.checkValidity()) {

        appointmentForm.reportValidity();

        return;

    }

    // Get form values

    const patientName = document.getElementById("patientName").value.trim();

    const patientEmail = document.getElementById("patientEmail").value.trim();

    const patientPhone = document.getElementById("patientPhone").value.trim();

    const department = document.getElementById("department").value;

    const selectedDate = appointmentDate.value;


    // Basic validation

    if (
        !patientName ||
        !patientEmail ||
        !patientPhone ||
        !department ||
        !selectedDate
    ) {

        formMessage.textContent = "Please complete all required fields.";

        formMessage.style.color = "#d93025";

        return;

    }


    // Check phone number

    if (!/^[0-9]{10}$/.test(patientPhone)) {

        formMessage.textContent = "Please enter a valid 10-digit phone number.";

        formMessage.style.color = "#d93025";

        return;

    }


    // DEMO ONLY
    // No patient information is transmitted or stored.

    formMessage.textContent =
        "Demo successful! Your form is working correctly. No appointment has been booked.";

    formMessage.style.color = "#16834a";


    // Reset form

    appointmentForm.reset();

    // Restore minimum date after reset

    appointmentDate.min = localToday;

});


// 5. SMOOTH SCROLLING

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function (event) {

        const targetId = this.getAttribute("href");

        const target = document.querySelector(targetId);

        if (target) {

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });

});

// PROFESSIONAL ICONS

if (window.lucide) {
    lucide.createIcons();
}


// SCROLL REVEAL ANIMATIONS

const revealElements = document.querySelectorAll(
    ".section-heading, .department-card, .doctor-card, " +
    ".facility-item, .testimonial-card, .contact-card, .stat-card"
);

revealElements.forEach(element => {
    element.classList.add("reveal");
});

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

} else {

    revealElements.forEach(element => {
        element.classList.add("visible");
    });

}


// ======================================
// JAVASCRIPT COMPLETED
// ======================================

