/* =========================================
        ACTIVE NAVIGATION ON SCROLL
========================================= */

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let currentSection = "";

    sections.forEach((section) => {

        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (window.scrollY >= sectionTop - 200) {
            currentSection = section.getAttribute("id");
        }

    });

    navLinks.forEach((link) => {

        link.classList.remove("active");

        if (link.getAttribute("href") === `#${currentSection}`) {
            link.classList.add("active");
        }

    });

});


/* =========================================
        ABOUT SCROLL REVEAL
========================================= */

const aboutCards = document.querySelectorAll(".about-card");

function revealAboutCards() {

    aboutCards.forEach((card) => {

        const cardPosition = card.getBoundingClientRect().top;
        const screenPosition = window.innerHeight - 100;

        if (cardPosition < screenPosition) {
            card.classList.add("show");
        }

    });

}

window.addEventListener("scroll", revealAboutCards);

revealAboutCards();


/* =========================================
        CONTACT FORM - FORMSPREE
========================================= */

const contactForm = document.querySelector(".contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const submitButton =
            contactForm.querySelector(".contact-submit");

        const originalText = submitButton.innerHTML;

        submitButton.innerHTML = "Sending...";

        submitButton.disabled = true;


        const formData = new FormData(contactForm);


        try {

            const response = await fetch(
                "https://formspree.io/f/mlgqaeqy",
                {

                    method: "POST",

                    body: formData,

                    headers: {
                        "Accept": "application/json"
                    }

                }
            );


            if (response.ok) {

                submitButton.innerHTML = "Message Sent ✓";

                contactForm.reset();

                setTimeout(() => {

                    submitButton.innerHTML = originalText;

                    submitButton.disabled = false;

                }, 3000);

            } else {

                submitButton.innerHTML =
                    "Something went wrong ❌";

                submitButton.disabled = false;

            }

        } catch (error) {

            console.error(error);

            submitButton.innerHTML =
                "Error. Try Again ❌";

            submitButton.disabled = false;

        }

    });

}


/* =========================================
        MOBILE MENU
========================================= */

const menuBtn = document.querySelector(".menu-btn");
const navLinksContainer = document.querySelector(".nav-links");

if (menuBtn) {

    menuBtn.addEventListener("click", () => {

        navLinksContainer.classList.toggle("show-menu");

    });

}


/* =========================================
        SMOOTH SCROLLING
========================================= */

document.querySelectorAll('a[href^="#"]').forEach((link) => {

    link.addEventListener("click", function (event) {

        const target = document.querySelector(
            this.getAttribute("href")
        );

        if (target) {

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});