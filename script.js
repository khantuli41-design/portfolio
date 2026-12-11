
document.addEventListener("DOMContentLoaded", function () {

    /* =====================================
       1. MOBILE NAVIGATION
    ===================================== */

    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");
    const navItems = document.querySelectorAll(".nav-links a");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", function () {

            const isOpen = navLinks.classList.toggle("active");

            menuToggle.setAttribute("aria-expanded", String(isOpen));
            menuToggle.innerHTML = isOpen ? "&times;" : "☰";

        });

        // Close menu after selecting a section

        navItems.forEach(function (link) {

            link.addEventListener("click", function () {

                navLinks.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.innerHTML = "☰";

            });

        });

        // Close menu when clicking outside

        document.addEventListener("click", function (event) {

            if (
                !menuToggle.contains(event.target) &&
                !navLinks.contains(event.target)
            ) {

                navLinks.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.innerHTML = "☰";

            }

        });

    }


    /* =====================================
       2. NAVBAR SCROLL EFFECT
    ===================================== */

    const navbar = document.querySelector(".navbar");

    function updateNavbar() {

        if (!navbar) return;

        if (window.scrollY > 40) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }

    }

    window.addEventListener("scroll", updateNavbar, { passive: true });

    updateNavbar();


    /* =====================================
       3. ACTIVE NAVIGATION LINK
    ===================================== */

    const sections = document.querySelectorAll("main section[id]");

    function updateActiveNavigation() {

        let currentSection = "home";

        sections.forEach(function (section) {

            const sectionTop = section.getBoundingClientRect().top;

            if (sectionTop <= 160) {
                currentSection = section.id;
            }

        });

        navItems.forEach(function (link) {

            const isActive =
                link.getAttribute("href") === "#" + currentSection;

            link.classList.toggle("active", isActive);

        });

    }

    window.addEventListener(
        "scroll",
        updateActiveNavigation,
        { passive: true }
    );

    updateActiveNavigation();


    /* =====================================
       4. SCROLL REVEAL ANIMATION
    ===================================== */

    const revealElements = document.querySelectorAll(
        ".section-heading, .about-container, .about-stats, .project-card, .contact-container"
    );

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(
            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("show");
                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12
            }
        );

        revealElements.forEach(function (element) {

            element.classList.add("reveal");
            observer.observe(element);

        });

    }


    /* =====================================
       5. CONTACT FORM
    ===================================== */

    const contactForm = document.querySelector("#contact-form");
    const formMessage = document.querySelector(".form-message");

    if (contactForm) {

        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const name = contactForm.elements["name"].value.trim();
            const email = contactForm.elements["email"].value.trim();
            const subject = contactForm.elements["subject"].value.trim();
            const message = contactForm.elements["message"].value.trim();

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!name || !email || !subject || !message) {

                formMessage.textContent = "Please complete all fields.";
                return;

            }

            if (!emailPattern.test(email)) {

                formMessage.textContent =
                    "Please enter a valid email address.";

                return;

            }

            formMessage.textContent =
                "Thank you, " + name +
                "! Your form has been validated successfully.";

            contactForm.reset();

        });

    }


    /* =====================================
       6. AUTOMATIC FOOTER YEAR
    ===================================== */

    const currentYear = document.querySelector("#current-year");

    if (currentYear) {

        currentYear.textContent = new Date().getFullYear();

    }


    /* =====================================
       7. CONSOLE MESSAGE
    ===================================== */

    console.log("Alex Morgan portfolio loaded successfully.");

/* =====================================
   ADVANCED SCROLL FUNCTIONALITY
===================================== */

// 1. SCROLL PROGRESS BAR

const scrollProgress = document.getElementById("scroll-progress");

function updateScrollProgress() {

    if (!scrollProgress) return;

    const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;

    const progress =
        scrollableHeight > 0
            ? (window.scrollY / scrollableHeight) * 100
            : 0;

    scrollProgress.style.width = progress + "%";
}


// 2. NAVBAR SCROLL EFFECT

const navbar = document.querySelector(".navbar");

function updateNavbar() {

    if (!navbar) return;

    navbar.classList.toggle("scrolled", window.scrollY > 50);

}


// 3. BACK TO TOP BUTTON

const backToTop = document.getElementById("back-to-top");

function updateBackToTop() {

    if (!backToTop) return;

    backToTop.classList.toggle("visible", window.scrollY > 400);

}

if (backToTop) {

    backToTop.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


// 4. ACTIVE NAVIGATION BASED ON SECTION

const pageSections = document.querySelectorAll(
    "section[id]"
);

const navigationLinks = document.querySelectorAll(
    ".nav-links a[href^='#']"
);

function updateActiveNavigation() {

    let activeSection = "";

    const scrollPosition = window.scrollY + 160;

    pageSections.forEach(function (section) {

        const sectionTop = section.offsetTop;
        const sectionBottom = sectionTop + section.offsetHeight;

        if (
            scrollPosition >= sectionTop &&
            scrollPosition < sectionBottom
        ) {
            activeSection = section.id;
        }

    });

    navigationLinks.forEach(function (link) {

        link.classList.toggle(
            "active",
            link.getAttribute("href") === "#" + activeSection
        );

    });

}


// 5. SCROLL REVEAL ANIMATIONS

const revealTargets = document.querySelectorAll(
    ".section-heading, .about-content, .about-stats, .project-card, .contact-content"
);

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

if (!prefersReducedMotion && "IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        function (entries, observer) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -40px 0px"
        }
    );

    revealTargets.forEach(function (element) {

        element.classList.add("reveal");

        revealObserver.observe(element);

    });

} else {

    revealTargets.forEach(function (element) {

        element.classList.add("show");

    });

}


// 6. COMBINED SCROLL EVENT

let scrollTicking = false;

function handleAdvancedScroll() {

    if (scrollTicking) return;

    scrollTicking = true;

    window.requestAnimationFrame(function () {

        updateScrollProgress();
        updateNavbar();
        updateBackToTop();
        updateActiveNavigation();

        scrollTicking = false;

    });

}

window.addEventListener(
    "scroll",
    handleAdvancedScroll,
    { passive: true }
);


// INITIAL UPDATE

handleAdvancedScroll();


// 7. SMOOTH SCROLL FOR NAVIGATION LINKS

navigationLinks.forEach(function (link) {

    link.addEventListener("click", function (event) {

        const targetId = link.getAttribute("href");

        const target = document.querySelector(targetId);

        if (!target) return;

        event.preventDefault();

        target.scrollIntoView({
            behavior: prefersReducedMotion ? "auto" : "smooth",
            block: "start"
        });

    });

});


});
