
document.addEventListener("DOMContentLoaded", function () {

    /* WEBSITE LOADING SCREEN */

function hidePreloader() {
    const preloader = document.getElementById("preloader");

    if (preloader) {
        preloader.classList.add("preloader-hidden");

        setTimeout(function () {
            preloader.remove();
        }, 700);
    }
}

// Display website after 2 seconds
window.addEventListener("load", function () {
    setTimeout(hidePreloader, 2000);
});

// Backup in case the page takes too long to load
setTimeout(hidePreloader, 5000);

    // =====================================
    // 2. MOBILE NAVIGATION MENU
    // =====================================

    const menuToggle = document.getElementById("menuToggle");
    const navbar = document.getElementById("navbar");

    if (menuToggle && navbar) {

        menuToggle.addEventListener("click", function () {

            navbar.classList.toggle("show");

            const isOpen = navbar.classList.contains("show");

            menuToggle.setAttribute("aria-expanded", isOpen);

            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation menu" : "Open navigation menu"
            );

            // Change Font Awesome menu icon
            const menuIcon = menuToggle.querySelector("i");

            if (menuIcon) {
                menuIcon.classList.toggle("fa-bars", !isOpen);
                menuIcon.classList.toggle("fa-times", isOpen);
            }

        });

        // Close menu when a navigation link is clicked
        const navLinks = navbar.querySelectorAll("a");

        navLinks.forEach(function (link) {

            link.addEventListener("click", function () {

                navbar.classList.remove("show");

                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute(
                    "aria-label",
                    "Open navigation menu"
                );

                const menuIcon = menuToggle.querySelector("i");

                if (menuIcon) {
                    menuIcon.classList.remove("fa-times");
                    menuIcon.classList.add("fa-bars");
                }

            });

        });

        // Close menu when clicking outside it
        document.addEventListener("click", function (event) {

            const clickedInsideMenu = navbar.contains(event.target);
            const clickedToggle = menuToggle.contains(event.target);

            if (!clickedInsideMenu && !clickedToggle) {

                navbar.classList.remove("show");

                menuToggle.setAttribute("aria-expanded", "false");

                const menuIcon = menuToggle.querySelector("i");

                if (menuIcon) {
                    menuIcon.classList.remove("fa-times");
                    menuIcon.classList.add("fa-bars");
                }

            }

        });

    }

    // =====================================
    // 3. SMOOTH SCROLLING
    // =====================================

    const anchorLinks = document.querySelectorAll('a[href^="#"]');

    anchorLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = this.getAttribute("href");

            if (!targetId || targetId === "#") {
                return;
            }

            const targetSection = document.querySelector(targetId);

            if (targetSection) {

                event.preventDefault();

                targetSection.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    });

    // =====================================
    // 4. ACTIVE NAVIGATION LINK
    // =====================================

    const pageSections = document.querySelectorAll("section[id]");
    const navigationLinks = document.querySelectorAll(".nav-link");

    function updateActiveLink() {

        let currentSection = "";

        pageSections.forEach(function (section) {

            const sectionTop = section.offsetTop - 100;
            const sectionBottom = sectionTop + section.offsetHeight;

            if (
                window.scrollY >= sectionTop &&
                window.scrollY < sectionBottom
            ) {
                currentSection = section.getAttribute("id");
            }

        });

        navigationLinks.forEach(function (link) {

            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + currentSection) {
                link.classList.add("active");
            }

        });

    }

    window.addEventListener("scroll", updateActiveLink);
    updateActiveLink();

    // =====================================
    // 5. SCROLL REVEAL ANIMATIONS
    // =====================================

    const revealElements = document.querySelectorAll(
        ".about-container, .service-card, .experience-item, " +
        ".skill, .portfolio-item, .contact-item, .contact-form"
    );

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("revealed");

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

            revealObserver.observe(element);

        });

    }

    // =====================================
    // 6. ANIMATED SKILL BARS
    // =====================================

    const skillBars = document.querySelectorAll(".skill-progress");

    if ("IntersectionObserver" in window) {

        const skillObserver = new IntersectionObserver(
            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        const skillBar = entry.target;
                        const finalWidth = skillBar.style.width;

                        skillBar.style.width = "0";

                        setTimeout(function () {
                            skillBar.style.width = finalWidth;
                        }, 150);

                        observer.unobserve(skillBar);

                    }

                });

            },
            {
                threshold: 0.5
            }
        );

        skillBars.forEach(function (bar) {
            skillObserver.observe(bar);
        });

    }

    // =====================================
    // 7. FOOTER AUTOMATIC YEAR
    // =====================================

    const yearElement = document.getElementById("year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    // =====================================
    // 8. CONTACT FORM
    // =====================================

    const contactForm = document.querySelector(".contact-form");

    if (contactForm) {

        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const name = contactForm.querySelector(
                'input[name="name"]'
            ).value.trim();

            const email = contactForm.querySelector(
                'input[name="email"]'
            ).value.trim();

            const message = contactForm.querySelector(
                'textarea[name="message"]'
            ).value.trim();

            if (!name || !email || !message) {
                alert("Please complete all the fields.");
                return;
            }

            const recipient = "tundeadedeji98@gmail.com";

            const subject = encodeURIComponent(
                "New Website Enquiry from " + name
            );

            const body = encodeURIComponent(
                "Hello Tunde Tech,\n\n" +
                "My name is: " + name + "\n" +
                "My email address: " + email + "\n\n" +
                "My message:\n" + message
            );

            const mailtoLink =
                "mailto:" + recipient +
                "?subject=" + subject +
                "&body=" + body;

            window.location.href = mailtoLink;

        });

    }

    // =====================================
    // 9. BACK TO TOP (IF ADDED LATER)
    // =====================================

    const backToTop = document.getElementById("backToTop");

    if (backToTop) {

        window.addEventListener("scroll", function () {

            if (window.scrollY > 500) {
                backToTop.style.display = "flex";
            } else {
                backToTop.style.display = "none";
            }

        });

        backToTop.addEventListener("click", function () {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }

});