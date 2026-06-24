document.addEventListener("DOMContentLoaded", () => {

    /* ========================================================
       1. ACTIVE NAVIGATION
    ======================================================== */
    const navLinks = document.querySelectorAll(".nav a");
    const currentPage = window.location.pathname.split("/").pop();

    navLinks.forEach(link => {
        if (link.getAttribute("href") === currentPage) {
            link.classList.add("active");
        }
    });
      const form = document.querySelector("form");
       form.addEventListener("submit", (e) => {
       const email = document.getElementById("email").value;
       if (!email.includes("@")) {
        alert("Please enter a valid email address.");
        e.preventDefault();
         }
         });


    /* ==========================================================
       2. SERVICE FILTERING
    ===========================================================*/
    const filterButtons = document.querySelectorAll(".filter-btn");
    const serviceCards = document.querySelectorAll(".card");

    filterButtons.forEach(button => {
        button.addEventListener("click", () => {
            const filter = button.dataset.filter;

            serviceCards.forEach(card => {
                const type = card.dataset.type;

                if (filter === "all" || type === filter) {
                    card.style.display = "block";
                } else {
                    card.style.display = "none";
                }
            });
        });
    });


    /* ========================================================
       3. IMAGE LIGHTBOX 
    ======================================================== */
    const images = document.querySelectorAll(".card img");

    images.forEach(img => {
        img.addEventListener("click", () => {

            const lightbox = document.createElement("div");
            lightbox.classList.add("lightbox");

            const bigImage = document.createElement("img");
            bigImage.src = img.src;

            lightbox.appendChild(bigImage);
            document.body.appendChild(lightbox);

            lightbox.addEventListener("click", () => {
                lightbox.remove();
            });
        });
    });


    /* ========================================================
       4. BUTTON INTERACTIONS
    ======================================================== */
    const buttons = document.querySelectorAll(".btn");

    buttons.forEach(btn => {
        btn.addEventListener("click", (e) => {

            // Example: simple feedback effect
            btn.style.transform = "scale(0.95)";

            setTimeout(() => {
                btn.style.transform = "scale(1)";
            }, 150);
        });
    });


    /* ========================================================
       5. SCROLL ANIMATION 
    ======================================================== */
    const animatedElements = document.querySelectorAll(".card, .hero-card");

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
            }
        });
    }, {
        threshold: 0.2
    });

    animatedElements.forEach(el => {
        el.style.opacity = "0";
        el.style.transform = "translateY(20px)";
        el.style.transition = "0.6s ease";
        observer.observe(el);
    });

});