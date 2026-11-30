
// ==========================================
// PORTFOLIO - SABRINE GHANDRI
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    const sections = document.querySelectorAll("main section[id]");
    const navLinks = document.querySelectorAll(".nav-links a");

    // NAVIGATION ACTIVE AU DEFILEMENT

    function updateNavigation() {
        let current = "";

        sections.forEach(section => {
            const sectionTop = section.offsetTop;

            if (window.scrollY >= sectionTop - 180) {
                current = section.id;
            }
        });

        navLinks.forEach(link => {
            const active = link.getAttribute("href") === "#" + current;
            link.classList.toggle("active", active);

            if (active) {
                link.setAttribute("aria-current", "location");
            } else {
                link.removeAttribute("aria-current");
            }
        });
    }

    window.addEventListener("scroll", updateNavigation, {
        passive: true
    });

    updateNavigation();

    // ANIMATIONS AU DEFILEMENT

    const elements = document.querySelectorAll(
        ".section-title, .about-card, .stage-card, " +
        ".timeline-item, .skill-card, .project-card, " +
        ".referentiel, .contact-grid"
    );

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if ("IntersectionObserver" in window && !reducedMotion) {

        const observer = new IntersectionObserver(entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }

            });

        }, {
            threshold: 0.05
        });

        elements.forEach(element => {
            element.classList.add("reveal");
            observer.observe(element);
        });

    }

    // BOUTON RETOUR EN HAUT

    const backToTop = document.createElement("button");

    backToTop.id = "back-to-top";
    backToTop.type = "button";
    backToTop.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';
    backToTop.setAttribute("aria-label", "Retour en haut");

    document.body.appendChild(backToTop);

    function updateBackToTop() {
        backToTop.classList.toggle(
            "show",
            window.scrollY > 400
        );
    }

    window.addEventListener("scroll", updateBackToTop, {
        passive: true
    });

    updateBackToTop();

    backToTop.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: reducedMotion ? "auto" : "smooth"
        });
    });

    // REFERENTIEL : UN SEUL MENU OUVERT A LA FOIS

    const details = document.querySelectorAll(".referentiel details");

    details.forEach(item => {

        item.addEventListener("toggle", () => {

            if (item.open) {

                details.forEach(other => {

                    if (other !== item) {
                        other.open = false;
                    }

                });

            }

        });

    });

});
