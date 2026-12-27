
// Get elements
const menuIcon = document.getElementById("menu-icon");
const navbar = document.getElementById("navbar");


// ================= MOBILE MENU =================

menuIcon.addEventListener("click", function () {

    navbar.classList.toggle("show");

    if (navbar.classList.contains("show")) {

        menuIcon.innerHTML = "&times;";

    } else {

        menuIcon.innerHTML = "☰";

    }

});


// ================= ACTIVE NAVIGATION =================

const navLinks = document.querySelectorAll(".navbar a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        // Remove active class
        navLinks.forEach(function (item) {
            item.classList.remove("active");
        });

        // Add active class
        link.classList.add("active");

        // Close mobile menu
        navbar.classList.remove("show");

        menuIcon.innerHTML = "☰";

    });

});


// ================= WINDOW RESIZE =================

window.addEventListener("resize", function () {

    if (window.innerWidth > 1200) {

        navbar.classList.remove("show");

        menuIcon.innerHTML = "☰";

    }

});

const revealElements = document.querySelectorAll(
    ".reveal-left, .reveal-right, .reveal-item"
);

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        } else {
            entry.target.classList.remove("show");
        }

    });

}, {
    threshold: 0.2
});

revealElements.forEach((element) => {
    observer.observe(element);
});


/* FOURTH PAGE SCROLL REVEAL */

const fourthElements = document.querySelectorAll('.reveal-fourth');

const fourthObserver = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        } else {
            entry.target.classList.remove('active');
        }

    });

}, {
    threshold: 0.15
});

fourthElements.forEach((element) => {
    fourthObserver.observe(element);
});


/* NUMBER COUNT UP ANIMATION */

const counters = document.querySelectorAll(".count-up");

const counterObserver = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            const counter = entry.target;
            const target = Number(counter.dataset.target);
            const suffix = counter.dataset.suffix || "";

            const duration = 2200;
            const startTime = performance.now();

            function updateCounter(currentTime) {

                const elapsed = currentTime - startTime;

                const progress = Math.min(elapsed / duration, 1);

                // Smooth ease-out effect
                const easedProgress = 1 - Math.pow(1 - progress, 4);

                const currentNumber = Math.floor(
                    easedProgress * target
                );

                counter.textContent =
                    currentNumber.toLocaleString("en-IN") + suffix;

                if (progress < 1) {
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent =
                        target.toLocaleString("en-IN") + suffix;
                }

            }

            requestAnimationFrame(updateCounter);

            counterObserver.unobserve(counter);

        }

    });

}, {
    threshold: 0.5
});

counters.forEach((counter) => {
    counterObserver.observe(counter);
});





/* =====================================
   EXPERTISE SECTION SCROLL ANIMATION
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    const expertiseSection = document.querySelector(
        ".expertise-section"
    );

    const counters = document.querySelectorAll(".counter");

    if (!expertiseSection) return;


    /* CHECK REDUCED MOTION */

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    /* STATISTICS COUNTER */

    function startCounters() {

        counters.forEach(counter => {

            const target = Number(counter.dataset.target);
            const suffix = counter.dataset.suffix || "";

            if (reduceMotion) {
                counter.textContent = target + suffix;
                return;
            }

            const duration = 1800;
            const startTime = performance.now();

            function updateCounter(currentTime) {

                const elapsed = currentTime - startTime;

                const progress = Math.min(
                    elapsed / duration,
                    1
                );

                const easedProgress = 1 - Math.pow(
                    1 - progress,
                    3
                );

                const currentValue = Math.floor(
                    easedProgress * target
                );

                counter.textContent = currentValue + suffix;

                if (progress < 1) {
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target + suffix;
                }

            }

            requestAnimationFrame(updateCounter);

        });

    }


    /* SCROLL OBSERVER */

    const expertiseObserver = new IntersectionObserver(
        function (entries, observer) {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    expertiseSection.classList.add("visible");

                    startCounters();

                    observer.unobserve(expertiseSection);

                }

            });

        },
        {
            threshold: 0.2
        }
    );


    expertiseObserver.observe(expertiseSection);


    /* FALLBACK */

    if (!("IntersectionObserver" in window)) {

        expertiseSection.classList.add("visible");

        startCounters();

    }

});






/* =========================================
   HORIZONTAL SCROLL ANIMATION
========================================= */

const reviewsSection = document.querySelector(".reviews-section");
const reviewTrack = document.querySelector(".reviews-track");

let ticking = false;

function updateReviewsAnimation() {

    if (!reviewsSection || !reviewTrack) return;

    const sectionRect = reviewsSection.getBoundingClientRect();

    let progress =
        (window.innerHeight - sectionRect.top) /
        (sectionRect.height + window.innerHeight);

    progress = Math.max(0, Math.min(1, progress));

    const maxMove = Math.max(
        0,
        reviewTrack.scrollWidth -
        reviewTrack.parentElement.clientWidth
    );

    const move = progress * maxMove;

    reviewTrack.style.transform =
        `translate3d(-${move}px, 0, 0)`;

    ticking = false;
}

function requestReviewsUpdate() {

    if (!ticking) {
        requestAnimationFrame(updateReviewsAnimation);
        ticking = true;
    }
}

window.addEventListener("scroll", requestReviewsUpdate, {
    passive: true
});

window.addEventListener("resize", updateReviewsAnimation);

window.addEventListener("load", updateReviewsAnimation);


function subscribeNewsletter(event) {
    event.preventDefault();

    alert("Thank you for subscribing to The Chennai Tuition!");

    event.target.reset();
}


/* =========================================
   INITIAL POSITION
========================================= */

updateReviewsAnimation();


/* ================= ON-PAGE CHAT (demo, nothing leaves the browser) ================= */

const chatBox = document.getElementById("chatBox");
const chatBody = document.getElementById("chatBody");
const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");

document.querySelectorAll("[data-chat]").forEach(button => {
    button.addEventListener("click", () => {
        chatBox.hidden = false;
        chatInput.value = button.dataset.chat;
        chatInput.focus();
    });
});

document.getElementById("chatClose").addEventListener("click", () => {
    chatBox.hidden = true;
});

function addMessage(text, who) {
    const message = document.createElement("p");
    message.className = "chat-msg " + who;
    message.textContent = text;
    chatBody.appendChild(message);
    chatBody.scrollTop = chatBody.scrollHeight;
}

chatForm.addEventListener("submit", event => {
    event.preventDefault();
    const text = chatInput.value.trim();
    if (!text) return;
    addMessage(text, "user");
    chatInput.value = "";
    setTimeout(() => addMessage(
        "This is a demo chat, so your message has not reached our team. Please email info@thechennaituition.com",
        "bot"
    ), 600);
});

/* ================= DEMO FORM (not connected to a server yet) ================= */

document.getElementById("journeyForm")?.addEventListener("submit", event => {
    event.preventDefault();
    document.getElementById("formStatus").textContent =
        "Your details were not sent. Online booking is not connected yet, so please email info@thechennaituition.com";
});
