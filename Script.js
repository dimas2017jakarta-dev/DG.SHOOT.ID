
document.addEventListener("DOMContentLoaded", () => {

    const filterButtons = document.querySelectorAll(".filter");
    const searchInput = document.getElementById("search");
    const photos = [...document.querySelectorAll(".photo")];

    const modal = document.getElementById("modal");
    const modalImage = document.getElementById("modalImg");
    const modalCaption = document.getElementById("modalCaption");
    const closeButton = document.getElementById("close");

    let activeCategory = "all";

    // FILTER DAN SEARCH GALLERY
    function applyFilters() {

        const keyword = searchInput.value.trim().toLowerCase();

        photos.forEach(photo => {

            const category =
                (photo.dataset.category || "").toLowerCase();

            const name =
                (photo.dataset.name || "").toLowerCase();

            const caption =
                photo.querySelector("h3")?.textContent.toLowerCase() || "";

            const categoryMatch =
                activeCategory === "all" ||
                category === activeCategory;

            const searchMatch =
                name.includes(keyword) ||
                caption.includes(keyword);

            photo.hidden = !(categoryMatch && searchMatch);

        });
    }

    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            filterButtons.forEach(btn =>
                btn.classList.remove("active")
            );

            button.classList.add("active");

            activeCategory = button.dataset.category || "all";

            applyFilters();

        });

    });

    searchInput.addEventListener("input", applyFilters);


    // IMAGE PREVIEW
    function openModal(photo) {

        const image = photo.querySelector("img");
        const title = photo.querySelector("h3");

        if (!image) return;

        modalImage.src = image.src;
        modalImage.alt = image.alt || "Preview foto";
        modalCaption.textContent = title?.textContent || "";

        modal.classList.add("open");
        document.body.classList.add("modal-open");

        closeButton.focus();

    }

    function closeModal() {

        modal.classList.remove("open");
        document.body.classList.remove("modal-open");

        modalImage.src = "";

    }

    photos.forEach(photo => {

        photo.setAttribute("tabindex", "0");
        photo.setAttribute("role", "button");

        photo.addEventListener("click", () => {
            openModal(photo);
        });

        photo.addEventListener("keydown", event => {

            if (event.key === "Enter" || event.key === " ") {

                event.preventDefault();
                openModal(photo);

            }

        });

    });

    closeButton.addEventListener("click", closeModal);

    modal.addEventListener("click", event => {

        if (event.target === modal) {
            closeModal();
        }

    });


    // TUTUP MODAL DENGAN ESC
    document.addEventListener("keydown", event => {

        if (
            event.key === "Escape" &&
            modal.classList.contains("open")
        ) {
            closeModal();
        }

    });


    // SMOOTH SCROLL
    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", event => {

            const target = document.querySelector(
                link.getAttribute("href")
            );

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        });

    });


    // SCROLL ANIMATION
    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(
            (entries, currentObserver) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("show");

                        currentObserver.unobserve(entry.target);

                    }

                });

            },
            { threshold: 0.12 }
        );

        document.querySelectorAll(
            ".profile, .pricing, .contact, .photo, .hero-content"
        ).forEach(element => {

            element.classList.add("reveal");
            observer.observe(element);

        });

    }


    // BACK TO TOP
    const backToTop = document.createElement("button");

    backToTop.type = "button";
    backToTop.id = "backToTop";
    backToTop.textContent = "↑";
    backToTop.setAttribute("aria-label", "Kembali ke atas");

    document.body.appendChild(backToTop);

    function updateBackToTop() {

        backToTop.classList.toggle(
            "visible",
            window.scrollY > 400
        );

    }

    window.addEventListener(
        "scroll",
        updateBackToTop,
        { passive: true }
    );

    backToTop.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });


    // DYNAMIC PHOTO COUNTER
    const photoCounter = document.getElementById("photoCount");

    if (photoCounter) {

        photoCounter.textContent =
            String(photos.length).padStart(2, "0");

    }


    // AUTOMATIC COPYRIGHT YEAR
    const year = document.getElementById("currentYear");

    if (year) {

        year.textContent = new Date().getFullYear();

    }


    // INITIALIZE
    applyFilters();
    updateBackToTop();

});
