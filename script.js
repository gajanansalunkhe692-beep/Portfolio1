document.addEventListener("DOMContentLoaded", function () {

    /* ================================
       SMOOTH SCROLL
    ================================= */

    const navLinks = document.querySelectorAll("nav a");

    navLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = this.getAttribute("href");

            if (targetId.startsWith("#")) {

                const section = document.querySelector(targetId);

                if (section) {
                    event.preventDefault();

                    section.scrollIntoView({
                        behavior: "smooth"
                    });
                }
            }
        });
    });


    /* ================================
       ACTIVE NAVIGATION
    ================================= */

    const sections = document.querySelectorAll("main section");

    window.addEventListener("scroll", function () {

        let current = "";

        sections.forEach(function (section) {

            const sectionTop = section.offsetTop - 150;

            if (window.scrollY >= sectionTop) {
                current = section.getAttribute("id");
            }
        });

        navLinks.forEach(function (link) {

            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + current) {
                link.classList.add("active");
            }

        });
    });


    /* ================================
       SCROLL ANIMATION
    ================================= */

    const elements = document.querySelectorAll(
        "section article, #about p"
    );

    const observer = new IntersectionObserver(
        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                    observer.unobserve(entry.target);
                }

            });

        },
        {
            threshold: 0.15
        }
    );

    elements.forEach(function (element) {

        element.classList.add("hidden");

        observer.observe(element);

    });


    /* ================================
       BACK TO TOP BUTTON
    ================================= */

    const button = document.createElement("button");

    button.id = "backToTop";
    button.innerHTML = "↑";
    button.title = "Back to Top";

    document.body.appendChild(button);


    window.addEventListener("scroll", function () {

        if (window.scrollY > 400) {
            button.classList.add("show");
        } else {
            button.classList.remove("show");
        }

    });


    button.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });


    /* ================================
       DYNAMIC FOOTER YEAR
    ================================= */

    const footer = document.querySelector("footer p");

    if (footer) {

        footer.innerHTML =
            `&copy; ${new Date().getFullYear()} Gajanan Salunkhe. All Rights Reserved.`;

    }

});