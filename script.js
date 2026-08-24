/* =========================================================
   INTELLECT
   Interactive Website Script
========================================================= */


/* =========================================================
   LOADER
========================================================= */

document.body.classList.add("loading");

const loader = document.querySelector(".loader");
const loaderNumber = document.querySelector(".loader-number");

let loadProgress = 0;

const loaderInterval = setInterval(() => {

    loadProgress += Math.floor(Math.random() * 8) + 2;

    if (loadProgress >= 100) {
        loadProgress = 100;
        clearInterval(loaderInterval);

        setTimeout(() => {
            loader.classList.add("loaded");
            document.body.classList.remove("loading");
        }, 400);
    }

    loaderNumber.textContent =
        String(loadProgress).padStart(2, "0");

}, 80);


/* =========================================================
   CUSTOM CURSOR
========================================================= */

const cursor = document.querySelector(".cursor");
const cursorRing = document.querySelector(".cursor-ring");

let mouseX = 0;
let mouseY = 0;

let ringX = 0;
let ringY = 0;

window.addEventListener("mousemove", (e) => {

    mouseX = e.clientX;
    mouseY = e.clientY;

    cursor.style.left = `${mouseX}px`;
    cursor.style.top = `${mouseY}px`;

});

function animateCursor() {

    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;

    cursorRing.style.left = `${ringX}px`;
    cursorRing.style.top = `${ringY}px`;

    requestAnimationFrame(animateCursor);
}

animateCursor();


/* =========================================================
   CURSOR HOVER
========================================================= */

const hoverTargets = document.querySelectorAll(
    "a, button, .work-item, .feature-card"
);

hoverTargets.forEach((element) => {

    element.addEventListener("mouseenter", () => {
        document.body.classList.add("cursor-hover");
    });

    element.addEventListener("mouseleave", () => {
        document.body.classList.remove("cursor-hover");
    });

});


/* =========================================================
   MAGNETIC BUTTON
========================================================= */

const magneticElements =
    document.querySelectorAll(".magnetic");

magneticElements.forEach((element) => {

    element.addEventListener("mousemove", (e) => {

        const rect = element.getBoundingClientRect();

        const x =
            e.clientX -
            rect.left -
            rect.width / 2;

        const y =
            e.clientY -
            rect.top -
            rect.height / 2;

        element.style.transform =
            `translate(${x * 0.18}px, ${y * 0.18}px)`;

    });

    element.addEventListener("mouseleave", () => {

        element.style.transform =
            "translate(0, 0)";

    });

});


/* =========================================================
   SCROLL REVEAL
========================================================= */

const revealElements =
    document.querySelectorAll(".reveal");

const revealObserver =
    new IntersectionObserver(
        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    revealObserver.unobserve(
                        entry.target
                    );

                }

            });

        },
        {
            threshold: 0.15,
            rootMargin: "0px 0px -50px 0px"
        }
    );

revealElements.forEach((element) => {
    revealObserver.observe(element);
});


/* =========================================================
   STAGGER REVEAL
========================================================= */

const revealGroups = [
    ".feature-card",
    ".work-item",
    ".news-item"
];

revealGroups.forEach((selector) => {

    const elements =
        document.querySelectorAll(selector);

    elements.forEach((element, index) => {

        element.style.transitionDelay =
            `${index * 0.08}s`;

    });

});


/* =========================================================
   HERO PARALLAX
========================================================= */

const network =
    document.querySelector(".network");

const heroGrid =
    document.querySelector(".hero-grid");

window.addEventListener("mousemove", (e) => {

    const x =
        (e.clientX / window.innerWidth - 0.5);

    const y =
        (e.clientY / window.innerHeight - 0.5);

    if (network) {

        network.style.marginLeft =
            `${x * 30}px`;

        network.style.marginTop =
            `${y * 30}px`;

    }

    if (heroGrid) {

        heroGrid.style.transform =
            `translate(${x * 10}px, ${y * 10}px)`;

    }

});


/* =========================================================
   WORK IMAGE MOUSE LIGHT
========================================================= */

const workImages =
    document.querySelectorAll(".work-image");

workImages.forEach((image) => {

    image.addEventListener("mousemove", (e) => {

        const rect =
            image.getBoundingClientRect();

        const x =
            ((e.clientX - rect.left) / rect.width) * 100;

        const y =
            ((e.clientY - rect.top) / rect.height) * 100;

        image.style.setProperty(
            "--mouse-x",
            `${x}%`
        );

        image.style.setProperty(
            "--mouse-y",
            `${y}%`
        );

    });

});


/* =========================================================
   WORK FILTER
========================================================= */

const filterButtons =
    document.querySelectorAll(".work-filter button");

const workItems =
    document.querySelectorAll(".work-item");

filterButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const filter =
            button.dataset.filter;

        filterButtons.forEach((btn) => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        workItems.forEach((item) => {

            const category =
                item.dataset.category;

            if (
                filter === "all" ||
                category === filter
            ) {

                item.classList.remove("hidden");

                requestAnimationFrame(() => {

                    item.style.opacity = "0";

                    setTimeout(() => {
                        item.style.opacity = "1";
                    }, 50);

                });

            } else {

                item.classList.add("hidden");

            }

        });

    });

});


/* =========================================================
   SCROLL PROGRESS
========================================================= */

const progressNumber =
    document.querySelector(".current-section");

const sections =
    document.querySelectorAll("main > section");

function updateSectionNumber() {

    const scrollPosition =
        window.scrollY + window.innerHeight * 0.5;

    let current = 1;

    sections.forEach((section, index) => {

        const top = section.offsetTop;
        const bottom =
            top + section.offsetHeight;

        if (
            scrollPosition >= top &&
            scrollPosition < bottom
        ) {
            current = index + 1;
        }

    });

    progressNumber.textContent =
        String(Math.min(current, 6))
        .padStart(2, "0");

}

window.addEventListener(
    "scroll",
    updateSectionNumber,
    { passive: true }
);

updateSectionNumber();


/* =========================================================
   ABOUT PARALLAX
========================================================= */

const aboutImage =
    document.querySelector(".about-image");

const aboutCard =
    document.querySelector(".about-card");

window.addEventListener("scroll", () => {

    if (!aboutImage) return;

    const rect =
        aboutImage.getBoundingClientRect();

    const viewportHeight =
        window.innerHeight;

    const progress =
        (viewportHeight - rect.top) /
        (viewportHeight + rect.height);

    if (progress >= 0 && progress <= 1) {

        const movement =
            (progress - 0.5) * 80;

        aboutCard.style.transform =
            `translateY(calc(-50% + ${movement}px))`;

    }

}, { passive: true });


/* =========================================================
   SMOOTH ANCHOR SCROLL
========================================================= */

document.querySelectorAll(
    'a[href^="#"]'
).forEach((link) => {

    link.addEventListener("click", (e) => {

        const targetId =
            link.getAttribute("href");

        if (
            !targetId ||
            targetId === "#"
        ) return;

        const target =
            document.querySelector(targetId);

        if (!target) return;

        e.preventDefault();

        const headerOffset = 70;

        const targetPosition =
            target.getBoundingClientRect().top +
            window.scrollY -
            headerOffset;

        window.scrollTo({
            top: targetPosition,
            behavior: "smooth"
        });

    });

});


/* =========================================================
   BACK TO TOP
========================================================= */

const backTop =
    document.querySelector(".back-top");

backTop.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


/* =========================================================
   CONTACT CIRCLE MOUSE INTERACTION
========================================================= */

const contact =
    document.querySelector(".contact");

const contactCircles =
    document.querySelectorAll(".contact-circle");

contact.addEventListener("mousemove", (e) => {

    const rect =
        contact.getBoundingClientRect();

    const x =
        (e.clientX - rect.left) -
        rect.width / 2;

    const y =
        (e.clientY - rect.top) -
        rect.height / 2;

    contactCircles.forEach((circle, index) => {

        const strength =
            (index + 1) * 0.015;

        circle.style.marginLeft =
            `${x * strength}px`;

        circle.style.marginTop =
            `${y * strength}px`;

    });

});


/* =========================================================
   HERO NETWORK RANDOM MOVEMENT
========================================================= */

const nodes =
    document.querySelectorAll(".node");

nodes.forEach((node, index) => {

    const duration =
        2 + Math.random() * 3;

    const delay =
        Math.random() * 2;

    node.style.animationDuration =
        `${duration}s`;

    node.style.animationDelay =
        `${delay}s`;

});


/* =========================================================
   MENU BUTTON
========================================================= */

const menuButton =
    document.querySelector(".menu-button");

let menuOpen = false;

menuButton.addEventListener("click", () => {

    menuOpen = !menuOpen;

    document.body.classList.toggle(
        "menu-open",
        menuOpen
    );

});


/* =========================================================
   KEYBOARD
========================================================= */

document.addEventListener("keydown", (e) => {

    if (e.key === "Escape") {

        document.body.classList.remove(
            "menu-open"
        );

        menuOpen = false;

    }

});


/* =========================================================
   REDUCE MOTION
========================================================= */

const prefersReducedMotion =
    window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

if (prefersReducedMotion.matches) {

    document.documentElement.style.scrollBehavior =
        "auto";

    revealElements.forEach((element) => {

        element.style.transition =
            "none";

        element.classList.add("visible");

    });

}