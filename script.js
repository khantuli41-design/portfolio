document.addEventListener("DOMContentLoaded", function () {
    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    /* =====================================
       1. MOBILE NAVIGATION
    ===================================== */

    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");
    const navItems = document.querySelectorAll(".nav-links a");

    function setMenuOpen(isOpen) {
        if (!menuToggle || !navLinks) return;
        navLinks.classList.toggle("active", isOpen);
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    }

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", function () {
            const isOpen = !navLinks.classList.contains("active");
            setMenuOpen(isOpen);
        });

        navItems.forEach(function (link) {
            link.addEventListener("click", function () {
                setMenuOpen(false);
            });
        });

        document.addEventListener("click", function (event) {
            if (
                navLinks.classList.contains("active") &&
                !menuToggle.contains(event.target) &&
                !navLinks.contains(event.target)
            ) {
                setMenuOpen(false);
            }
        });

        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape" && navLinks.classList.contains("active")) {
                setMenuOpen(false);
                menuToggle.focus();
            }
        });
    }


    /* =====================================
       2. SCROLL PROGRESS, NAVBAR, BACK TO TOP & ACTIVE NAV
    ===================================== */

    const scrollProgress = document.getElementById("scroll-progress");
    const navbar = document.querySelector(".navbar");
    const backToTop = document.getElementById("back-to-top");
    const sections = document.querySelectorAll("main section[id]");
    const navigationLinks = document.querySelectorAll(".nav-links a[href^='#']");

    function updateScrollProgress() {
        if (!scrollProgress) return;
        const scrollableHeight =
            document.documentElement.scrollHeight - window.innerHeight;
        const progress =
            scrollableHeight > 0
                ? (window.scrollY / scrollableHeight) * 100
                : 0;
        scrollProgress.style.width = Math.min(100, Math.max(0, progress)) + "%";
    }

    function updateNavbar() {
        if (!navbar) return;
        navbar.classList.toggle("scrolled", window.scrollY > 40);
    }

    function updateBackToTop() {
        if (!backToTop) return;
        backToTop.classList.toggle("visible", window.scrollY > 400);
    }

    function updateActiveNavigation() {
        if (!sections.length || !navigationLinks.length) return;

        let activeSection = sections[0].id;
        const scrollPosition = window.scrollY + 160;
        const atBottom =
            window.innerHeight + window.scrollY >=
            document.documentElement.scrollHeight - 20;

        if (atBottom) {
            activeSection = sections[sections.length - 1].id;
        } else {
            sections.forEach(function (section) {
                if (scrollPosition >= section.offsetTop) {
                    activeSection = section.id;
                }
            });
        }

        navigationLinks.forEach(function (link) {
            link.classList.toggle(
                "active",
                link.getAttribute("href") === "#" + activeSection
            );
        });
    }

    let scrollTicking = false;

    function handleScroll() {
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

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    if (backToTop) {
        backToTop.addEventListener("click", function () {
            window.scrollTo({
                top: 0,
                behavior: prefersReducedMotion ? "auto" : "smooth"
            });
        });
    }


    /* =====================================
       3. SMOOTH SCROLL & PREFILL TRIGGERS
    ===================================== */

    document.querySelectorAll("a[href^='#']").forEach(function (link) {
        link.addEventListener("click", function (event) {
            const targetId = link.getAttribute("href");
            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);
            if (!target) return;

            event.preventDefault();
            target.scrollIntoView({
                behavior: prefersReducedMotion ? "auto" : "smooth",
                block: "start"
            });

            const prefillSubject = link.getAttribute("data-prefill-subject");
            if (prefillSubject && contactForm) {
                const subjectInput = contactForm.elements["subject"];
                const nameInput = contactForm.elements["name"];
                if (subjectInput) subjectInput.value = prefillSubject;
                if (nameInput) nameInput.focus({ preventScroll: true });
            }
        });
    });


    /* =====================================
       4. SCROLL REVEAL ANIMATION
    ===================================== */

    const revealElements = document.querySelectorAll(
        ".section-heading, .about-container, .about-full, .about-stats, .capability-card, .project-card, .contact-container"
    );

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
                rootMargin: "0px 0px -30px 0px"
            }
        );

        revealElements.forEach(function (element) {
            element.classList.add("reveal");
            revealObserver.observe(element);
        });
    } else {
        revealElements.forEach(function (element) {
            element.classList.add("show");
        });
    }


    /* =====================================
       5. CASE STUDY MODAL CONTENT
       EDIT: Add, edit, or remove case studies here.
       Each key (e.g. "global-rollout") must match the
       data-case-study="..." attribute on the card/button in index.html.
    ===================================== */

    const caseStudies = {
        "global-rollout": {
            kicker: "01 / GLOBAL ROLLOUT · 38 MARKETS",
            title: "Multilingual Global Site Rollout",
            summary:
                "Managed end-to-end AEM authoring and Multi-Site Manager (MSM) rollouts for 38 regional markets, keeping global brand experiences aligned while supporting local market requirements.",
            responsibilities: [
                "Maintained master blueprint pages and executed Live Copy rollouts across 38 locales.",
                "Managed inheritance breaks, localized overrides, and translation integration workflows.",
                "Built and updated modular landing pages in AEM 6.4/6.5 using Core Components.",
                "Coordinated release schedules and publish queues across regional stakeholders."
            ],
            outcomes: [
                "Consistent brand and UX standards maintained across 38 international storefronts.",
                "Reduced manual page duplication through structured Live Copy & blueprint governance.",
                "Smooth, on-schedule delivery of regional launches and seasonal updates."
            ],
            tags: ["AEM 6.4 / 6.5", "MSM & Live Copies", "Localization", "Global Publishing"]
        },
        "dam-governance": {
            kicker: "02 / ASSET OPERATIONS · AEM DAM",
            title: "Digital Asset & Component Standardization",
            summary:
                "Established structured AEM DAM folder hierarchies, metadata conventions, and reusable Experience Fragments to streamline enterprise content authoring.",
            responsibilities: [
                "Audited, tagged, and organized global marketing assets within AEM Assets (DAM).",
                "Configured reusable Experience Fragments for shared banners, promos, and footers.",
                "Verified image renditions, alt-text metadata, and responsive media references.",
                "Partnered with content teams to enforce consistent naming and taxonomy rules."
            ],
            outcomes: [
                "Faster asset discovery and reuse across regional authoring teams.",
                "Eliminated broken asset references prior to production replication.",
                "Higher consistency across shared headers, promotional modules, and legal blocks."
            ],
            tags: ["AEM DAM", "Experience Fragments", "Metadata Taxonomy", "Governance"]
        },
        "launch-qa": {
            kicker: "03 / CAMPAIGN OPS · QUALITY ASSURANCE",
            title: "High-Volume Campaign & Release QA",
            summary:
                "Executed rapid authoring, pre-flight quality assurance, and release coordination for regional product launches and high-visibility marketing campaigns.",
            responsibilities: [
                "Authored campaign pages from design briefs under tight launch timelines.",
                "Performed cross-device responsive checks, link audits, and SEO/OG metadata verification.",
                "Tracked and resolved UAT defects directly with developers and regional reviewers.",
                "Executed pre-publish previews and verified live cache/dispatcher refreshes."
            ],
            outcomes: [
                "Zero-defect production launches across critical product release windows.",
                "Clean mobile and desktop rendering validated prior to go-live.",
                "Reliable stakeholder sign-off via structured QA checklists."
            ],
            tags: ["AEM Authoring", "UAT & Pre-flight QA", "SEO Metadata", "Release Ops"]
        }
    };

    const modalBackdrop = document.getElementById("case-study-modal");
    const modalClose = document.getElementById("modal-close");
    const modalKicker = document.getElementById("modal-kicker");
    const modalTitle = document.getElementById("modal-title");
    const modalSummary = document.getElementById("modal-summary");
    const modalResponsibilities = document.getElementById("modal-responsibilities");
    const modalOutcomes = document.getElementById("modal-outcomes");
    const modalTags = document.getElementById("modal-tags");
    const modalContactCta = document.getElementById("modal-contact-cta");
    let lastFocusedTrigger = null;

    function populateList(listEl, items) {
        listEl.textContent = "";
        items.forEach(function (item) {
            const li = document.createElement("li");
            li.textContent = item;
            listEl.appendChild(li);
        });
    }

    function openCaseStudy(id, triggerEl) {
        const data = caseStudies[id];
        if (!data || !modalBackdrop) return;

        lastFocusedTrigger = triggerEl || document.activeElement;
        modalKicker.textContent = data.kicker;
        modalTitle.textContent = data.title;
        modalSummary.textContent = data.summary;
        populateList(modalResponsibilities, data.responsibilities);
        populateList(modalOutcomes, data.outcomes);

        modalTags.textContent = "";
        data.tags.forEach(function (tag) {
            const span = document.createElement("span");
            span.textContent = tag;
            modalTags.appendChild(span);
        });

        if (modalContactCta) {
            modalContactCta.setAttribute(
                "data-prefill-subject",
                "Inquiry: " + data.title
            );
        }

        modalBackdrop.hidden = false;
        document.body.style.overflow = "hidden";
        if (modalClose) modalClose.focus();
    }

    function closeCaseStudy() {
        if (!modalBackdrop || modalBackdrop.hidden) return;
        modalBackdrop.hidden = true;
        document.body.style.overflow = "";
        if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === "function") {
            lastFocusedTrigger.focus();
        }
    }

    document.querySelectorAll(".case-study-btn").forEach(function (btn) {
        btn.addEventListener("click", function () {
            openCaseStudy(btn.getAttribute("data-case-study"), btn);
        });
    });

    if (modalClose) {
        modalClose.addEventListener("click", closeCaseStudy);
    }

    if (modalBackdrop) {
        modalBackdrop.addEventListener("click", function (event) {
            if (event.target === modalBackdrop) {
                closeCaseStudy();
            }
        });
    }

    if (modalContactCta) {
        modalContactCta.addEventListener("click", function () {
            closeCaseStudy();
        });
    }

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && modalBackdrop && !modalBackdrop.hidden) {
            closeCaseStudy();
        }
    });


    /* =====================================
       6. CONTACT FORM
       EDIT: Set CONTACT_EMAIL to your real email address for the
       mailto: fallback when data-endpoint="" is empty in index.html.
    ===================================== */

    const CONTACT_EMAIL = "khantuli41@gmail.com";
    const contactForm = document.querySelector("#contact-form");
    const formMessage = document.querySelector(".form-message");
    const submitBtn = document.querySelector("#submit-btn");

    function buildMailtoHref(name, email, subject, message) {
        return (
            "mailto:" +
            CONTACT_EMAIL +
            "?subject=" +
            encodeURIComponent(subject) +
            "&body=" +
            encodeURIComponent("From: " + name + " (" + email + ")\n\n" + message)
        );
    }

    function showFormMessage(text, isError, mailtoHref, copyText) {
        if (!formMessage) return;
        formMessage.textContent = "";
        formMessage.classList.toggle("is-error", Boolean(isError));
        formMessage.classList.toggle("is-success", !isError);

        const p = document.createElement("p");
        p.textContent = text;
        formMessage.appendChild(p);

        if (mailtoHref || copyText) {
            const actions = document.createElement("div");
            actions.className = "form-fallback-actions";

            if (mailtoHref) {
                const link = document.createElement("a");
                link.href = mailtoHref;
                link.className = "mailto-fallback";
                link.textContent = "Open email app again →";
                actions.appendChild(link);
            }

            if (copyText && navigator.clipboard && navigator.clipboard.writeText) {
                const copyBtn = document.createElement("button");
                copyBtn.type = "button";
                copyBtn.className = "copy-message-btn";
                copyBtn.textContent = "Copy email & message";
                copyBtn.addEventListener("click", async function () {
                    try {
                        await navigator.clipboard.writeText(copyText);
                        copyBtn.textContent = "Copied!";
                        setTimeout(function () {
                            copyBtn.textContent = "Copy email & message";
                        }, 2500);
                    } catch (err) {
                        copyBtn.textContent = "Copy failed — select manually";
                    }
                });
                actions.appendChild(copyBtn);
            }

            formMessage.appendChild(actions);
        }
    }

    if (contactForm) {
        const fields = ["name", "email", "subject", "message"];

        fields.forEach(function (fieldName) {
            const input = contactForm.elements[fieldName];
            if (input) {
                input.addEventListener("input", function () {
                    input.classList.remove("is-invalid");
                });
            }
        });

        contactForm.addEventListener("submit", async function (event) {
            event.preventDefault();

            const nameEl = contactForm.elements["name"];
            const emailEl = contactForm.elements["email"];
            const subjectEl = contactForm.elements["subject"];
            const messageEl = contactForm.elements["message"];

            const name = nameEl.value.trim();
            const email = emailEl.value.trim();
            const subject = subjectEl.value.trim();
            const message = messageEl.value.trim();
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            [nameEl, emailEl, subjectEl, messageEl].forEach(function (el) {
                el.classList.toggle("is-invalid", !el.value.trim());
            });

            if (!name || !email || !subject || !message) {
                showFormMessage("Please complete all required fields.", true);
                return;
            }

            if (!emailPattern.test(email)) {
                emailEl.classList.add("is-invalid");
                showFormMessage("Please enter a valid email address.", true);
                emailEl.focus();
                return;
            }

            const endpoint = (contactForm.getAttribute("data-endpoint") || "").trim();

            if (endpoint) {
                if (submitBtn) {
                    submitBtn.disabled = true;
                    submitBtn.textContent = "Sending...";
                }

                try {
                    const response = await fetch(endpoint, {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json",
                            Accept: "application/json"
                        },
                        body: JSON.stringify({ name, email, subject, message })
                    });

                    if (!response.ok) {
                        throw new Error("Request failed");
                    }

                    showFormMessage(
                        "Thank you, " + name + "! Your message has been sent.",
                        false
                    );
                    contactForm.reset();
                } catch (err) {
                    showFormMessage(
                        "Could not send directly right now. You can send it via your email app instead:",
                        true,
                        buildMailtoHref(name, email, subject, message)
                    );
                } finally {
                    if (submitBtn) {
                        submitBtn.disabled = false;
                        submitBtn.textContent = "Send Message ↗";
                    }
                }
            } else {
                const mailtoHref = buildMailtoHref(name, email, subject, message);
                const copyText =
                    "To: " +
                    CONTACT_EMAIL +
                    "\nSubject: " +
                    subject +
                    "\n\nFrom: " +
                    name +
                    " (" +
                    email +
                    ")\n\n" +
                    message;

                window.location.href = mailtoHref;

                showFormMessage(
                    "Opening your email app with your pre-filled message to " +
                        CONTACT_EMAIL +
                        ".",
                    false,
                    mailtoHref,
                    copyText
                );
            }
        });
    }


    /* =====================================
       7. AUTOMATIC FOOTER YEAR
    ===================================== */

    const currentYear = document.querySelector("#current-year");
    if (currentYear) {
        currentYear.textContent = String(new Date().getFullYear());
    }
});
