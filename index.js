document.addEventListener("DOMContentLoaded", () => {

    /* =========================
       MOBILE MENU
    ========================= */

    const menuToggle = document.querySelector(".menu-toggle");
    const navMenu = document.querySelector(".nav-menu");

    if (menuToggle && navMenu) {
        menuToggle.addEventListener("click", () => {
            navMenu.classList.toggle("active");
            menuToggle.classList.toggle("active");
        });
    }


    /* =========================
       NAV DROPDOWN
    ========================= */

    const dropdowns = document.querySelectorAll(".nav-dropdown");

    dropdowns.forEach(dropdown => {

        const button = dropdown.querySelector(".dropdown-btn");

        if (button) {
            button.addEventListener("click", (e) => {

                e.preventDefault();

                dropdowns.forEach(item => {
                    if (item !== dropdown) {
                        item.classList.remove("active");
                    }
                });

                dropdown.classList.toggle("active");
            });
        }
    });


    /* =========================
       CLOSE DROPDOWN OUTSIDE
    ========================= */

    document.addEventListener("click", (e) => {

        if (!e.target.closest(".nav-dropdown")) {

            dropdowns.forEach(dropdown => {
                dropdown.classList.remove("active");
            });

        }
    });


    /* =========================
       DOMAIN SEARCH
    ========================= */

    const domainInput = document.querySelector("#domainInput");
    const domainSearchBtn = document.querySelector("#domainSearchBtn");

    if (domainSearchBtn && domainInput) {

        domainSearchBtn.addEventListener("click", () => {

            const domainName = domainInput.value.trim();

            if (domainName === "") {

                alert("Please enter a domain name.");

                domainInput.focus();

                return;
            }

            let domain = domainName;

            if (!domain.includes(".")) {
                domain = domain + ".com";
            }

            alert("Searching for: " + domain);

            /*
            Future PHP/API integration:

            window.location.href =
            "domain-search.php?domain=" +
            encodeURIComponent(domain);
            */

        });

    }


    /* =========================
       ENTER KEY DOMAIN SEARCH
    ========================= */

    if (domainInput) {

        domainInput.addEventListener("keypress", (e) => {

            if (e.key === "Enter") {

                e.preventDefault();

                if (domainSearchBtn) {
                    domainSearchBtn.click();
                }

            }

        });

    }


    /* =========================
       DOMAIN EXTENSION SELECTOR
    ========================= */

    const extensionSelect = document.querySelector("#domainExtension");

    if (extensionSelect && domainInput) {

        extensionSelect.addEventListener("change", () => {

            let value = domainInput.value.trim();

            if (value === "") return;

            value = value.replace(/\.[a-zA-Z0-9]+$/, "");

            domainInput.value =
                value + extensionSelect.value;

        });

    }


    /* =========================
       HOSTING PLAN BUTTONS
    ========================= */

    const planButtons = document.querySelectorAll(".choose-plan");

    planButtons.forEach(button => {

        button.addEventListener("click", () => {

            const planName =
                button.dataset.plan || "Hosting Plan";

            /*
            Future page:

            window.location.href =
            "checkout.php?plan=" +
            encodeURIComponent(planName);
            */

            alert("You selected: " + planName);

        });

    });


    /* =========================
       SCROLL TO HOSTING PLANS
    ========================= */

    const viewPlansBtn =
        document.querySelector("#viewPlansBtn");

    const hostingSection =
        document.querySelector("#hostingPlans");

    if (viewPlansBtn && hostingSection) {

        viewPlansBtn.addEventListener("click", (e) => {

            e.preventDefault();

            hostingSection.scrollIntoView({
                behavior: "smooth"
            });

        });

    }


    /* =========================
       HEADER SCROLL EFFECT
    ========================= */

    const header =
        document.querySelector(".main-header");

    window.addEventListener("scroll", () => {

        if (!header) return;

        if (window.scrollY > 50) {

            header.classList.add("scrolled");

        } else {

            header.classList.remove("scrolled");

        }

    });


    /* =========================
       ACTIVE NAV LINK
    ========================= */

    const navLinks =
        document.querySelectorAll(".nav-menu a");

    navLinks.forEach(link => {

        link.addEventListener("click", () => {

            navLinks.forEach(item => {
                item.classList.remove("active");
            });

            link.classList.add("active");

        });

    });


    /* =========================
       NEWSLETTER FORM
    ========================= */

    const newsletterForm =
        document.querySelector("#newsletterForm");

    const emailInput =
        document.querySelector("#newsletterEmail");

    if (newsletterForm && emailInput) {

        newsletterForm.addEventListener("submit", (e) => {

            e.preventDefault();

            const email =
                emailInput.value.trim();

            if (email === "") {

                alert("Please enter your email.");

                return;
            }

            if (!validateEmail(email)) {

                alert("Please enter a valid email.");

                return;
            }

            alert("Thank you for subscribing!");

            emailInput.value = "";

        });

    }


    /* =========================
       EMAIL VALIDATION
    ========================= */

    function validateEmail(email) {

        const pattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        return pattern.test(email);

    }


    /* =========================
       SCROLL REVEAL ANIMATION
    ========================= */

    const revealElements =
        document.querySelectorAll(".reveal");

    const revealObserver =
        new IntersectionObserver((entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                    revealObserver.unobserve(
                        entry.target
                    );

                }

            });

        }, {

            threshold: 0.15

        });


    revealElements.forEach(element => {

        revealObserver.observe(element);

    });


    /* =========================
       COUNTER ANIMATION
    ========================= */

    const counters =
        document.querySelectorAll(".counter");

    counters.forEach(counter => {

        const target =
            parseInt(counter.dataset.target);

        let current = 0;

        const speed = 30;

        const updateCounter = () => {

            const increment =
                Math.ceil(target / 100);

            current += increment;

            if (current < target) {

                counter.innerText =
                    current.toLocaleString();

                setTimeout(
                    updateCounter,
                    speed
                );

            } else {

                counter.innerText =
                    target.toLocaleString();

            }

        };

        const counterObserver =
            new IntersectionObserver((entries) => {

                if (entries[0].isIntersecting) {

                    updateCounter();

                    counterObserver.disconnect();

                }

            });

        counterObserver.observe(counter);

    });


    /* =========================
       BACK TO TOP BUTTON
    ========================= */

    const backToTop =
        document.querySelector("#backToTop");

    if (backToTop) {

        window.addEventListener("scroll", () => {

            if (window.scrollY > 500) {

                backToTop.classList.add("show");

            } else {

                backToTop.classList.remove("show");

            }

        });

        backToTop.addEventListener("click", () => {

            window.scrollTo({

                top: 0,

                behavior: "smooth"

            });

        });

    }


    /* =========================
       DARK NAVIGATION ACTIVE
    ========================= */

    console.log(
        "Hostivo Landing Page Loaded Successfully"
    );

});