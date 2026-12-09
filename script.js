// ========================================
// SMOOTH SCROLL NAVIGATION
// ========================================

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.onclick = e => {

        e.preventDefault();

        const target = document.querySelector(
            link.getAttribute("href")
        );

        if (target) {

            target.scrollIntoView({
                behavior: "smooth"
            });

        }

    };

});


// ========================================
// SCROLL REVEAL ANIMATION
// ========================================

const observer = new IntersectionObserver(

    entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

            }

        });

    },

    {
        threshold: 0.12
    }

);


document.querySelectorAll(

    ".about-grid, .edu, .skill-list > div, .project, .experience-item, .credential-card, .achievement"

).forEach(el => {

    el.classList.add("reveal");

    observer.observe(el);

});


// ========================================
// CONTACT FORM VALIDATION
// ========================================

const form = document.getElementById("contactForm");

const formMsg = document.getElementById("formMsg");


form.onsubmit = e => {

    e.preventDefault();


    // GET INPUT VALUES

    const name = document
        .getElementById("name")
        .value
        .trim();

    const email = document
        .getElementById("email")
        .value
        .trim();

    const message = document
        .getElementById("message")
        .value
        .trim();


    // CHECK IF ANY FIELD IS EMPTY

    if (!name || !email || !message) {

        formMsg.textContent =
            "Please fill in all fields.";

        return;

    }


    // CHECK EMAIL FORMAT

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    if (!emailPattern.test(email)) {

        formMsg.textContent =
            "Please enter a valid email.";

        return;

    }


    // SUCCESS MESSAGE

    formMsg.textContent =
        "Message validated successfully!";


    // CLEAR FORM

    form.reset();

};