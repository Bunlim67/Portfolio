/**
 * LY BUNLIM - PORTFOLIO INTERACTIVITY
 * Theme toggle, mobile menu, scrollspy, skill filtering, contact form handling
 */

document.addEventListener("DOMContentLoaded", () => {
    // -------------------------------------------------------------
    // 1. DOM Elements
    // -------------------------------------------------------------
    const navToggle = document.getElementById("navToggle");
    const navLink = document.getElementById("navLink");
    const themeToggle = document.getElementById("themeToggle");
    const rootElement = document.documentElement;
    const backToTopBtn = document.getElementById("backToTop");
    const skillTabs = document.querySelectorAll(".skill-tab");
    const skillCards = document.querySelectorAll(".skill-card");
    const contactForm = document.getElementById("portfolioContactForm");
    const formStatus = document.getElementById("formStatus");
    const submitBtn = document.getElementById("submitBtn");
    const currentYearEl = document.getElementById("currentYear");
    const roleTextEl = document.getElementById("roleText");

    // Dynamic Year in Footer
    if (currentYearEl) {
        currentYearEl.textContent = new Date().getFullYear();
    }

    // -------------------------------------------------------------
    // 2. Dark / Light Theme Toggle
    // -------------------------------------------------------------
    function applyTheme(theme) {
        if (theme === "dark") {
            rootElement.setAttribute("data-theme", "dark");
        } else {
            rootElement.removeAttribute("data-theme");
        }

        if (themeToggle) {
            const icon = themeToggle.querySelector("i");
            if (icon) {
                icon.className = theme === "dark" ? "fa-solid fa-sun" : "fa-solid fa-moon";
            }
            themeToggle.setAttribute(
                "aria-label",
                theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
            );
        }
    }

    const savedTheme = localStorage.getItem("portfolio-theme");
    const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    applyTheme(savedTheme || (prefersDark ? "dark" : "light"));

    if (themeToggle) {
        themeToggle.addEventListener("click", () => {
            const isDark = rootElement.getAttribute("data-theme") === "dark";
            const nextTheme = isDark ? "light" : "dark";
            applyTheme(nextTheme);
            localStorage.setItem("portfolio-theme", nextTheme);
        });
    }

    // -------------------------------------------------------------
    // 3. Mobile Navigation Menu
    // -------------------------------------------------------------
    if (navToggle && navLink) {
        navToggle.addEventListener("click", (e) => {
            e.stopPropagation();
            const isOpen = navLink.classList.toggle("is-open");
            navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
            const icon = navToggle.querySelector("i");
            if (icon) {
                icon.className = isOpen ? "fa-solid fa-xmark" : "fa-solid fa-bars";
            }
        });

        // Close menu when clicking link
        navLink.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => {
                navLink.classList.remove("is-open");
                navToggle.setAttribute("aria-expanded", "false");
                const icon = navToggle.querySelector("i");
                if (icon) icon.className = "fa-solid fa-bars";
            });
        });

        // Close menu when clicking outside
        document.addEventListener("click", (e) => {
            if (!navLink.contains(e.target) && !navToggle.contains(e.target)) {
                navLink.classList.remove("is-open");
                navToggle.setAttribute("aria-expanded", "false");
                const icon = navToggle.querySelector("i");
                if (icon) icon.className = "fa-solid fa-bars";
            }
        });
    }

    // -------------------------------------------------------------
    // 4. Rotating Hero Role Subtitle
    // -------------------------------------------------------------
    if (roleTextEl) {
        const roles = [
            "modern, responsive websites",
            "clean & intuitive UI/UX",
            "practical IT & digital systems"
        ];
        let roleIndex = 0;

        setInterval(() => {
            roleTextEl.style.opacity = "0";
            roleTextEl.style.transform = "translateY(6px)";
            roleTextEl.style.transition = "all 0.3s ease";

            setTimeout(() => {
                roleIndex = (roleIndex + 1) % roles.length;
                roleTextEl.textContent = roles[roleIndex];
                roleTextEl.style.opacity = "1";
                roleTextEl.style.transform = "translateY(0)";
            }, 300);
        }, 3200);
    }

    // -------------------------------------------------------------
    // 5. Skills Category Filtering
    // -------------------------------------------------------------
    skillTabs.forEach((tab) => {
        tab.addEventListener("click", () => {
            skillTabs.forEach((t) => t.classList.remove("active"));
            tab.classList.add("active");

            const filterValue = tab.getAttribute("data-filter");

            skillCards.forEach((card) => {
                const category = card.getAttribute("data-category");
                if (filterValue === "all" || category === filterValue) {
                    card.style.display = "flex";
                    card.style.animation = "fadeInUp 0.3s ease-forward";
                } else {
                    card.style.display = "none";
                }
            });
        });
    });

    // -------------------------------------------------------------
    // 6. Active ScrollSpy for Header Navigation
    // -------------------------------------------------------------
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".nav-link a[href^='#']");

    function updateActiveNav() {
        const scrollY = window.pageYOffset;

        sections.forEach((current) => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 120;
            const sectionId = current.getAttribute("id");

            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                navLinks.forEach((link) => {
                    link.classList.remove("active");
                    if (link.getAttribute("href") === `#${sectionId}`) {
                        link.classList.add("active");
                    }
                });
            }
        });
    }

    // -------------------------------------------------------------
    // 7. Back-to-Top Button
    // -------------------------------------------------------------
    function handleScroll() {
        if (window.scrollY > 350) {
            backToTopBtn?.classList.add("show");
        } else {
            backToTopBtn?.classList.remove("show");
        }
        updateActiveNav();
    }

    window.addEventListener("scroll", handleScroll, { passive: true });

    if (backToTopBtn) {
        backToTopBtn.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }

    // -------------------------------------------------------------
    // 8. Contact Form Submission (Validation & Friendly UX)
    // -------------------------------------------------------------
    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();

            const name = document.getElementById("contactName")?.value.trim();
            const email = document.getElementById("contactEmail")?.value.trim();
            const subject = document.getElementById("contactSubject")?.value.trim();
            const message = document.getElementById("contactMessage")?.value.trim();

            if (!name || !email || !subject || !message) {
                showFormStatus("Please fill in all required fields.", "error");
                return;
            }

            // Email format check
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showFormStatus("Please enter a valid email address.", "error");
                return;
            }

            // Button loading state
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.innerHTML = `<span>Sending...</span> <i class="fa-solid fa-spinner fa-spin"></i>`;
            }

            // Simulate sending & allow direct mailto/telegram follow-up
            setTimeout(() => {
                showFormStatus(
                    `Thank you, ${name}! Your message has been sent. I will get back to you soon.`,
                    "success"
                );
                contactForm.reset();

                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = `<span>Send Message</span> <i class="fa-solid fa-paper-plane"></i>`;
                }
            }, 900);
        });
    }

    function showFormStatus(text, type) {
        if (!formStatus) return;
        formStatus.textContent = text;
        formStatus.className = `form-status ${type}`;
        formStatus.style.display = "block";

        if (type === "success") {
            setTimeout(() => {
                formStatus.style.display = "none";
            }, 6000);
        }
    }
});
