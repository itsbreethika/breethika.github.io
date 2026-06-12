/* ==========================================
   BREETHIKA B K PORTFOLIO
   PREMIUM APPLE STYLE SCRIPT
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ==================================
       PAGE FADE IN
    ================================== */

    document.body.style.opacity = "0";

    setTimeout(() => {
        document.body.style.transition = "opacity 0.8s ease";
        document.body.style.opacity = "1";
    }, 100);

    /* ==================================
       SCROLL REVEAL ANIMATION
    ================================== */

    const fadeElements = document.querySelectorAll(".fade");

    const revealObserver = new IntersectionObserver(
        (entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                }

            });

        },
        {
            threshold: 0.15
        }
    );

    fadeElements.forEach(element => {
        revealObserver.observe(element);
    });

    /* ==================================
       ACTIVE NAVIGATION LINK
    ================================== */

    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(".nav-links a");

    window.addEventListener("scroll", () => {

        let current = "";

        sections.forEach(section => {

            const sectionTop = section.offsetTop - 150;
            const sectionHeight = section.clientHeight;

            if (window.scrollY >= sectionTop) {

                current = section.getAttribute("id");

            }

        });

        navLinks.forEach(link => {

            link.classList.remove("active");

            if (link.getAttribute("href") === `#${current}`) {

                link.classList.add("active");

            }

        });

    });

    /* ==================================
       NAVBAR EFFECT
    ================================== */

    const navbar = document.querySelector(".navbar");

    window.addEventListener("scroll", () => {

        if (window.scrollY > 30) {

            navbar.style.background =
                "rgba(255,255,255,0.95)";

            navbar.style.boxShadow =
                "0 10px 30px rgba(0,0,0,0.05)";

        } else {

            navbar.style.background =
                "rgba(255,255,255,0.82)";

            navbar.style.boxShadow = "none";

        }

    });

    /* ==================================
       SMOOTH SCROLL
    ================================== */

    document
        .querySelectorAll('a[href^="#"]')
        .forEach(anchor => {

            anchor.addEventListener("click", function (e) {

                e.preventDefault();

                const target =
                    document.querySelector(
                        this.getAttribute("href")
                    );

                if (target) {

                    window.scrollTo({
                        top: target.offsetTop - 70,
                        behavior: "smooth"
                    });

                }

            });

        });

    /* ==================================
       COUNTER ANIMATION
    ================================== */

    const counters = document.querySelectorAll(".stat-card h3");

    const counterObserver = new IntersectionObserver(

        (entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    const counter = entry.target;

                    const text = counter.innerText;

                    let target;

                    if (text.includes("%")) {

                        target = parseInt(text);

                    } else if (text.includes("+")) {

                        target = parseInt(text);

                    } else {

                        target = parseInt(text);

                    }

                    let current = 0;

                    const increment = target / 60;

                    const updateCounter = () => {

                        if (current < target) {

                            current += increment;

                            if (text.includes("%")) {

                                counter.innerText =
                                    Math.ceil(current) + "%";

                            } else if (text.includes("+")) {

                                counter.innerText =
                                    Math.ceil(current) + "+";

                            } else {

                                counter.innerText =
                                    Math.ceil(current);

                            }

                            requestAnimationFrame(updateCounter);

                        } else {

                            counter.innerText = text;

                        }

                    };

                    updateCounter();

                    counterObserver.unobserve(counter);

                }

            });

        },
        {
            threshold: 0.5
        }

    );

    counters.forEach(counter => {
        counterObserver.observe(counter);
    });

    /* ==================================
       HERO ANIMATION
    ================================== */

    const heroTitle = document.querySelector(".hero h1");
    const heroText = document.querySelector(".hero p");
    const heroButtons = document.querySelector(".hero-buttons");

    if (heroTitle) {

        heroTitle.style.opacity = "0";
        heroTitle.style.transform = "translateY(40px)";

        setTimeout(() => {

            heroTitle.style.transition =
                "all 1s ease";

            heroTitle.style.opacity = "1";

            heroTitle.style.transform =
                "translateY(0)";

        }, 300);

    }

    if (heroText) {

        heroText.style.opacity = "0";

        setTimeout(() => {

            heroText.style.transition =
                "all 1s ease";

            heroText.style.opacity = "1";

        }, 700);

    }

    if (heroButtons) {

        heroButtons.style.opacity = "0";

        setTimeout(() => {

            heroButtons.style.transition =
                "all 1s ease";

            heroButtons.style.opacity = "1";

        }, 1000);

    }

    /* ==================================
       PROJECT CARD HOVER
    ================================== */

    const projectCards =
        document.querySelectorAll(".project-card");

    projectCards.forEach(card => {

        card.addEventListener("mouseenter", () => {

            card.style.transition =
                "all .35s ease";

        });

        card.addEventListener("mousemove", (e) => {

            const rect =
                card.getBoundingClientRect();

            const x =
                e.clientX - rect.left;

            const y =
                e.clientY - rect.top;

            const rotateX =
                ((y / rect.height) - 0.5) * -8;

            const rotateY =
                ((x / rect.width) - 0.5) * 8;

            card.style.transform =
                `perspective(1000px)
                 rotateX(${rotateX}deg)
                 rotateY(${rotateY}deg)
                 translateY(-10px)`;

        });

        card.addEventListener("mouseleave", () => {

            card.style.transform =
                "perspective(1000px) rotateX(0) rotateY(0) translateY(0)";

        });

    });

    /* ==================================
       BUTTON RIPPLE EFFECT
    ================================== */

    const buttons =
        document.querySelectorAll(
            ".btn-primary, .btn-secondary"
        );

    buttons.forEach(button => {

        button.addEventListener("click", function (e) {

            const ripple =
                document.createElement("span");

            const rect =
                this.getBoundingClientRect();

            const size =
                Math.max(rect.width, rect.height);

            ripple.style.width = size + "px";
            ripple.style.height = size + "px";

            ripple.style.position = "absolute";
            ripple.style.borderRadius = "50%";

            ripple.style.background =
                "rgba(255,255,255,0.4)";

            ripple.style.left =
                e.clientX - rect.left - size / 2 + "px";

            ripple.style.top =
                e.clientY - rect.top - size / 2 + "px";

            ripple.style.transform =
                "scale(0)";

            ripple.style.transition =
                "transform .6s ease, opacity .6s ease";

            ripple.style.pointerEvents = "none";

            this.style.position = "relative";
            this.style.overflow = "hidden";

            this.appendChild(ripple);

            requestAnimationFrame(() => {

                ripple.style.transform =
                    "scale(4)";

                ripple.style.opacity = "0";

            });

            setTimeout(() => {

                ripple.remove();

            }, 600);

        });

    });

    /* ==================================
       CONSOLE MESSAGE
    ================================== */

    console.log(
        "%cBreethika B K",
        "font-size:24px;font-weight:bold;color:#111;"
    );

    console.log(
        "%cDigital Marketing Specialist",
        "font-size:14px;color:#666;"
    );

});