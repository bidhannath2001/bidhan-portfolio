const projects = [
    {
        title: "Prodify",
        category: "flutter",
        description:
            "Prodify is a cross-platform Flutter productivity application designed to help students and professionals manage their daily workflow efficiently. It combines task management, habit tracking, study planning, Pomodoro focus sessions, analytics, and smart reminders into a single application.",
        technologies: ["Flutter", "Dart", "Firebase"],
        liveDemo: "https://github.com/bidhannath2001/prodify/releases/tag/v1.0.0",
        github: "https://github.com/bidhannath2001/prodify",
        images: [
            "assets/images/prodify/1.jpeg",
            "assets/images/prodify/2.jpeg",
            "assets/images/prodify/3.jpeg",
            "assets/images/prodify/4.jpeg",
            "assets/images/prodify/5.jpeg",
            "assets/images/prodify/6.jpeg",
            "assets/images/prodify/7.jpeg",
            "assets/images/prodify/8.jpeg",
        ],
    },

    {
        title: "ClassCentral",
        category: "flutter",
        description:
            "Developed a cross-platform group study app with real-time chat, collaboration features, authentication, and backend integration, focusing on smooth UI and user experience.",
        technologies: ["Flutter", "Dart", "Firebase"],
        liveDemo: "",
        github: "https://github.com/bidhannath2001/MAD_Project/tree/master",
        images: [
            "assets/images/classcentral/1.jpeg",
            "assets/images/classcentral/2.jpeg",
            "assets/images/classcentral/3.jpeg",
            "assets/images/classcentral/4.jpeg",
            "assets/images/classcentral/5.jpeg",
            "assets/images/classcentral/6.jpeg",
            "assets/images/classcentral/7.jpeg",
            "assets/images/classcentral/8.jpeg",
        ]
    },

    {
        title: "CraftyBay",
        category: "flutter",
        description:
            "Developed a cross-platform e-commerce mobile app using Flutter with REST API integration for products, authentication, and order management. Implemented secure login/signup, cart, checkout features, and designed a responsive, user-friendly UI.",
        technologies: ["Flutter", "Dart", "Firebase", "REST API"],
        liveDemo: "",
        github: "https://github.com/bidhannath2001/crafty_bay"
    },

    {
        title: "AI ChatBot",
        category: "flutter",
        description:
            "Built an AI-powered chatbot application using Flutter and Provider for state management. Integrated LLM APIs to deliver real-time intelligent conversations with a clean, responsive, and scalable user interface.",
        technologies: ["Flutter", "Dart", "OpenRouter API", "Provider"],
        liveDemo: "",
        github: "https://github.com/bidhannath2001/OSTAD-Flutter/tree/main/chatbot"
    },

    {
        title: "E-Commerce (x10sion)",
        category: "web",
        description:
            "Built a modern e-commerce website with shopping cart functionality and an admin dashboard for product and order management. This was my first university project, focused on learning full-stack development and real-world web application structure.",
        technologies: ["HTML", "CSS", "JavaScript"],
        liveDemo: "https://bidhannath2001.github.io/IP_Final_Project/",
        github: "https://github.com/bidhannath2001/IP_Final_Project"
    },

    {
        title: "Payroll Management",
        category: "web",
        description:
            "Developed a full-stack Payroll Management System using Laravel 11 and MySQL to automate employee salary processing and management. Implemented employee records, salary calculation, attendance tracking, and role-based access control.",
        technologies: ["Laravel 11", "MySQL", "HTML", "Bootstrap", "JavaScript"],
        liveDemo: "",
        github: "https://github.com/bidhannath2001/payroll_system"
    },

    {
        title: "E-commerce",
        category: "web",
        description:
            "Developed a full-stack e-commerce web application using PHP and MySQL with secure authentication, role-based access, and a responsive UI. Implemented product management, shopping cart, order processing, and user reviews.",
        technologies: ["PHP", "MySQL", "HTML", "Bootstrap", "JavaScript"],
        images: [
            "assets/images/Ecommerce_web/home_page.JPG",
            "assets/images/Ecommerce_web/Admin Dashboard.JPG",
            "assets/images/Ecommerce_web/cart.JPG",
            "assets/images/Ecommerce_web/categories.JPG",
            "assets/images/Ecommerce_web/product add page.JPG",
            "assets/images/Ecommerce_web/product showcasing.JPG",
            "assets/images/Ecommerce_web/product with reviews.JPG",
            "assets/images/Ecommerce_web/sold.JPG",
            "assets/images/Ecommerce_web/profile.JPG",
            "assets/images/Ecommerce_web/footer.JPG",
            "assets/images/Ecommerce_web/login.JPG",
            "assets/images/Ecommerce_web/signUp.JPG",
        ],
        liveDemo: "",
        github: "https://github.com/bidhannath2001/Ecommerce_project"
    },

    {
        title: "HandWritten to Text",
        category: "ml",
        description:
            "Built a deep learning-based Handwritten Text Recognition system using Python and TensorFlow to convert handwritten text into digital format. Applied image preprocessing, trained and optimized the model to improve accuracy.",
        technologies: ["Python", "TensorFlow", "Google Colab"],
        liveDemo: "",
        github: "#"
    }
];


/* =========================================================
   Helpers
   ========================================================= */

// A link is only valid when it is a non-empty string and not a "#" placeholder
function hasLink(url) {
    return typeof url === "string" && url.trim() !== "" && url.trim() !== "#";
}


/* =========================================================
   Project card
   ========================================================= */

function createProjectCard(project, projectIndex) {
    const technologies = project.technologies
        .map(
            (tech) => `
                <span class="px-3 py-1 bg-slate-100 dark:bg-slate-800
                    text-slate-600 dark:text-slate-400 text-xs rounded-full">
                    ${tech}
                </span>
            `
        )
        .join("");

    const images = project.images || [];

    // -----------------------------
    // Project Preview / Image Slider
    // -----------------------------

    let preview;

    if (images.length > 0) {
        const imageSlides = images
            .map(
                (image, index) => `
                    <img
                        src="${image}"
                        alt="${project.title} screenshot ${index + 1}"
                        class="project-slide absolute inset-0 w-full h-full
                            object-cover transition-opacity duration-500
                            ${index === 0 ? "opacity-100" : "opacity-0"}"
                        data-slide="${index}"
                        loading="${index === 0 ? "eager" : "lazy"}"
                    >
                `
            )
            .join("");

        const dots =
            images.length > 1
                ? images
                    .map(
                        (_, index) => `
                            <button
                                type="button"
                                class="project-dot w-2.5 h-2.5 rounded-full
                                    transition-all duration-300
                                    ${index === 0
                                ? "bg-white scale-125"
                                : "bg-white/50"}"
                                data-slide="${index}"
                                aria-label="Show image ${index + 1}">
                            </button>
                        `
                    )
                    .join("")
                : "";

        const arrows =
            images.length > 1
                ? `
                    <button
                        type="button"
                        class="project-prev absolute left-3 top-1/2
                            -translate-y-1/2 w-9 h-9 rounded-full
                            bg-black/40 hover:bg-black/60
                            text-white flex items-center justify-center
                            transition-all duration-300 backdrop-blur-sm
                            z-10"
                        aria-label="Previous image">
                        <i class="fas fa-chevron-left text-sm"></i>
                    </button>

                    <button
                        type="button"
                        class="project-next absolute right-3 top-1/2
                            -translate-y-1/2 w-9 h-9 rounded-full
                            bg-black/40 hover:bg-black/60
                            text-white flex items-center justify-center
                            transition-all duration-300 backdrop-blur-sm
                            z-10"
                        aria-label="Next image">
                        <i class="fas fa-chevron-right text-sm"></i>
                    </button>
                `
                : "";

        preview = `
            <div
                class="project-gallery group relative h-52 overflow-hidden
                    bg-slate-100 dark:bg-slate-800 cursor-zoom-in"
                data-project-index="${projectIndex}"
                data-current-slide="0"
                role="button"
                tabindex="0"
                aria-label="Open ${project.title} image viewer">

                ${imageSlides}

                <!-- Expand hint -->
                <div
                    class="absolute top-3 right-3 z-10 flex items-center
                        gap-1.5 px-2.5 py-1 rounded-full bg-black/50
                        text-white text-xs backdrop-blur-sm
                        opacity-0 group-hover:opacity-100
                        transition-opacity duration-300 pointer-events-none">
                    <i class="fas fa-expand text-[10px]"></i>
                    <span>View</span>
                </div>

                ${arrows}

                ${images.length > 1
                ? `
                            <div
                                class="absolute bottom-3 left-1/2
                                    -translate-x-1/2 flex items-center
                                    gap-2 z-10">
                                ${dots}
                            </div>
                        `
                : ""
            }
            </div>
        `;
    } else {
        // Fallback when no image is available
        preview = `
            <div
                class="h-52 bg-gradient-to-br from-primary-500
                    to-primary-700 flex items-center justify-center">

                <div class="text-center text-white">
                    <i class="fas fa-code text-5xl mb-3 opacity-80"></i>

                    <p class="text-sm font-medium opacity-90">
                        Project Preview
                    </p>
                </div>
            </div>
        `;
    }

    // Buttons are rendered only when a real link exists
    const liveDemoButton = hasLink(project.liveDemo)
        ? `
            <a
                href="${project.liveDemo}"
                target="_blank"
                rel="noopener noreferrer"
                class="flex-1 flex items-center justify-center
                    gap-2 px-4 py-2.5
                    bg-primary-600 hover:bg-primary-700
                    dark:bg-primary-500 dark:hover:bg-primary-600
                    text-white text-sm font-medium rounded-lg
                    transition-colors">

                <i class="fas fa-external-link-alt"></i>
                Live Demo
            </a>
        `
        : "";

    const githubButton = hasLink(project.github)
        ? `
            <a
                href="${project.github}"
                target="_blank"
                rel="noopener noreferrer"
                class="flex-1 flex items-center justify-center
                    gap-2 px-4 py-2.5
                    border-2 border-slate-300
                    dark:border-slate-600
                    text-slate-700 dark:text-slate-300
                    text-sm font-medium rounded-lg
                    hover:bg-slate-50 dark:hover:bg-slate-800
                    transition-colors">

                <i class="fab fa-github"></i>
                GitHub
            </a>
        `
        : "";

    return `
        <div
            class="project-card reveal-up"
            data-category="${project.category}">

            <div
                class="h-full flex flex-col bg-white dark:bg-slate-900
                rounded-2xl overflow-hidden shadow-lg
                hover:shadow-2xl transition-all duration-300
                transform hover:-translate-y-2
                border border-slate-100 dark:border-slate-700">

                <!-- Project Gallery -->
                ${preview}

                <!-- Project Content -->
                <div class="p-6 flex flex-col flex-1">

                    <div
                        class="flex items-start justify-between
                            gap-4 mb-3">

                        <h3
                            class="text-xl font-display font-semibold
                                text-slate-900 dark:text-white">

                            ${project.title}

                        </h3>

                        <span
                            class="shrink-0 px-3 py-1 text-xs
                                font-medium rounded-full
                                bg-primary-100 dark:bg-primary-900/30
                                text-primary-600 dark:text-primary-400">

                            ${project.category.toUpperCase()}

                        </span>
                    </div>

                    <p class="text-justify text-slate-600 dark:text-slate-400
                        mb-5 text-sm leading-6 line-clamp-5">
                        ${project.description}
                    </p>

                    <div class="flex flex-wrap gap-2 mb-6">
                        ${technologies}
                    </div>

                    <div class="flex gap-3 mt-auto">
                        ${liveDemoButton}
                        ${githubButton}
                    </div>
                </div>
            </div>
        </div>
    `;
}


/* =========================================================
   Init
   ========================================================= */

export function initProjects() {
    const projectsGrid = document.getElementById("projects-grid");

    if (!projectsGrid) return;

    projectsGrid.innerHTML = projects
        .map((project, index) => createProjectCard(project, index))
        .join("");

    initProjectGalleries();
    initProjectModal(projectsGrid);
}


/* =========================================================
   Inline card slider
   ========================================================= */

function initProjectGalleries() {
    const galleries = document.querySelectorAll(".project-gallery");

    galleries.forEach((gallery) => {
        const slides = gallery.querySelectorAll(".project-slide");
        const dots = gallery.querySelectorAll(".project-dot");

        const prevButton = gallery.querySelector(".project-prev");
        const nextButton = gallery.querySelector(".project-next");

        if (slides.length <= 1) return;

        let currentSlide = 0;

        function showSlide(index) {
            currentSlide =
                (index + slides.length) % slides.length;

            // Keep the current slide in the DOM so the modal opens on it
            gallery.dataset.currentSlide = String(currentSlide);

            slides.forEach((slide, i) => {
                slide.classList.toggle(
                    "opacity-100",
                    i === currentSlide
                );

                slide.classList.toggle(
                    "opacity-0",
                    i !== currentSlide
                );
            });

            dots.forEach((dot, i) => {
                dot.classList.toggle(
                    "bg-white",
                    i === currentSlide
                );

                dot.classList.toggle(
                    "bg-white/50",
                    i !== currentSlide
                );

                dot.classList.toggle(
                    "scale-125",
                    i === currentSlide
                );
            });
        }

        // stopPropagation prevents these controls from opening the modal
        prevButton?.addEventListener("click", (event) => {
            event.stopPropagation();
            showSlide(currentSlide - 1);
        });

        nextButton?.addEventListener("click", (event) => {
            event.stopPropagation();
            showSlide(currentSlide + 1);
        });

        dots.forEach((dot, index) => {
            dot.addEventListener("click", (event) => {
                event.stopPropagation();
                showSlide(index);
            });
        });
    });
}


/* =========================================================
   Image modal
   ========================================================= */

function initProjectModal(projectsGrid) {
    // Avoid creating duplicate modals if initProjects() runs twice
    document.getElementById("project-modal")?.remove();

    const modal = document.createElement("div");
    modal.id = "project-modal";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-labelledby", "project-modal-title");
    modal.className = `
        hidden fixed inset-0 z-[100] items-center justify-center
        p-4 sm:p-6 bg-slate-950/80 backdrop-blur-sm
        opacity-0 transition-opacity duration-300
    `;

    modal.innerHTML = `
        <div
            class="project-modal-panel w-full max-w-5xl max-h-[92vh]
                flex flex-col bg-white dark:bg-slate-900
                rounded-2xl shadow-2xl overflow-hidden
                border border-slate-200 dark:border-slate-700
                scale-95 transition-transform duration-300">

            <!-- Header -->
            <div
                class="flex items-center justify-between gap-4
                    px-5 py-4 border-b border-slate-200
                    dark:border-slate-700">

                <div class="min-w-0">
                    <h3
                        id="project-modal-title"
                        class="text-lg font-display font-semibold truncate
                            text-slate-900 dark:text-white">
                    </h3>
                    <p
                        id="project-modal-counter"
                        class="text-xs text-slate-500 dark:text-slate-400">
                    </p>
                </div>

                <button
                    type="button"
                    id="project-modal-close"
                    class="shrink-0 w-9 h-9 rounded-full flex items-center
                        justify-center text-slate-600 dark:text-slate-300
                        hover:bg-slate-100 dark:hover:bg-slate-800
                        transition-colors"
                    aria-label="Close image viewer">
                    <i class="fas fa-times"></i>
                </button>
            </div>

            <!-- Main image -->
            <div
                class="relative flex-1 min-h-0 flex items-center
                    justify-center bg-slate-100 dark:bg-slate-950">

                <img
                    id="project-modal-image"
                    src=""
                    alt=""
                    class="max-w-full max-h-[62vh] object-contain
                        select-none transition-opacity duration-200">

                <button
                    type="button"
                    id="project-modal-prev"
                    class="absolute left-3 top-1/2 -translate-y-1/2
                        w-11 h-11 rounded-full bg-black/45
                        hover:bg-black/70 text-white flex items-center
                        justify-center backdrop-blur-sm transition-colors"
                    aria-label="Previous image">
                    <i class="fas fa-chevron-left"></i>
                </button>

                <button
                    type="button"
                    id="project-modal-next"
                    class="absolute right-3 top-1/2 -translate-y-1/2
                        w-11 h-11 rounded-full bg-black/45
                        hover:bg-black/70 text-white flex items-center
                        justify-center backdrop-blur-sm transition-colors"
                    aria-label="Next image">
                    <i class="fas fa-chevron-right"></i>
                </button>
            </div>

            <!-- Thumbnails -->
            <div
                id="project-modal-thumbs"
                class="flex gap-2 px-4 py-3 overflow-x-auto
                    border-t border-slate-200 dark:border-slate-700">
            </div>
        </div>
    `;

    document.body.appendChild(modal);

    const panel = modal.querySelector(".project-modal-panel");
    const titleEl = modal.querySelector("#project-modal-title");
    const counterEl = modal.querySelector("#project-modal-counter");
    const imageEl = modal.querySelector("#project-modal-image");
    const thumbsEl = modal.querySelector("#project-modal-thumbs");
    const closeButton = modal.querySelector("#project-modal-close");
    const prevButton = modal.querySelector("#project-modal-prev");
    const nextButton = modal.querySelector("#project-modal-next");

    let activeProject = null;
    let activeIndex = 0;
    let lastFocusedElement = null;

    function renderThumbs() {
        const images = activeProject.images;

        thumbsEl.innerHTML = images
            .map(
                (image, index) => `
                    <button
                        type="button"
                        class="project-modal-thumb shrink-0 w-20 h-14
                            rounded-lg overflow-hidden border-2
                            transition-all duration-200"
                        data-index="${index}"
                        aria-label="Show image ${index + 1}">
                        <img
                            src="${image}"
                            alt=""
                            loading="lazy"
                            class="w-full h-full object-cover">
                    </button>
                `
            )
            .join("");
    }

    function updateThumbs() {
        thumbsEl
            .querySelectorAll(".project-modal-thumb")
            .forEach((thumb, i) => {
                const isActive = i === activeIndex;

                thumb.classList.toggle("border-primary-500", isActive);
                thumb.classList.toggle("opacity-100", isActive);
                thumb.classList.toggle("border-transparent", !isActive);
                thumb.classList.toggle("opacity-60", !isActive);

                if (isActive) {
                    thumb.scrollIntoView({
                        block: "nearest",
                        inline: "center",
                        behavior: "smooth",
                    });
                }
            });
    }

    function showImage(index) {
        const images = activeProject.images;

        activeIndex = (index + images.length) % images.length;

        imageEl.style.opacity = "0";

        // Swap the source after the quick fade-out for a smoother change
        setTimeout(() => {
            imageEl.src = images[activeIndex];
            imageEl.alt = `${activeProject.title} screenshot ${activeIndex + 1}`;
            imageEl.style.opacity = "1";
        }, 120);

        counterEl.textContent = `Image ${activeIndex + 1} of ${images.length}`;

        const multiple = images.length > 1;
        prevButton.classList.toggle("hidden", !multiple);
        nextButton.classList.toggle("hidden", !multiple);

        updateThumbs();
    }

    function openModal(projectIndex, startIndex = 0) {
        const project = projects[projectIndex];

        if (!project || !project.images || project.images.length === 0) return;

        activeProject = project;
        lastFocusedElement = document.activeElement;

        titleEl.textContent = project.title;
        renderThumbs();

        // Show the first image immediately (no fade delay on open)
        activeIndex = startIndex;
        imageEl.src = project.images[activeIndex];
        imageEl.alt = `${project.title} screenshot ${activeIndex + 1}`;
        imageEl.style.opacity = "1";
        counterEl.textContent = `Image ${activeIndex + 1} of ${project.images.length}`;

        const multiple = project.images.length > 1;
        prevButton.classList.toggle("hidden", !multiple);
        nextButton.classList.toggle("hidden", !multiple);
        thumbsEl.classList.toggle("hidden", !multiple);

        updateThumbs();

        modal.classList.remove("hidden");
        modal.classList.add("flex");
        document.body.style.overflow = "hidden";

        // Next frame so the transitions run
        requestAnimationFrame(() => {
            modal.classList.remove("opacity-0");
            modal.classList.add("opacity-100");
            panel.classList.remove("scale-95");
            panel.classList.add("scale-100");
        });

        closeButton.focus();
    }

    function closeModal() {
        if (modal.classList.contains("hidden")) return;

        modal.classList.remove("opacity-100");
        modal.classList.add("opacity-0");
        panel.classList.remove("scale-100");
        panel.classList.add("scale-95");

        setTimeout(() => {
            modal.classList.add("hidden");
            modal.classList.remove("flex");
            imageEl.src = "";
            document.body.style.overflow = "";
            activeProject = null;

            lastFocusedElement?.focus?.();
        }, 300);
    }

    // Open: click (or Enter / Space) on a card's image area
    function openFromGallery(gallery) {
        const projectIndex = Number(gallery.dataset.projectIndex);
        const startIndex = Number(gallery.dataset.currentSlide) || 0;

        openModal(projectIndex, startIndex);
    }

    projectsGrid.addEventListener("click", (event) => {
        const gallery = event.target.closest(".project-gallery");

        if (gallery) openFromGallery(gallery);
    });

    projectsGrid.addEventListener("keydown", (event) => {
        const gallery = event.target.closest(".project-gallery");

        // Ignore keys pressed on the inner arrow/dot buttons
        if (!gallery || event.target !== gallery) return;

        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openFromGallery(gallery);
        }
    });

    // Modal controls
    closeButton.addEventListener("click", closeModal);

    prevButton.addEventListener("click", () => showImage(activeIndex - 1));
    nextButton.addEventListener("click", () => showImage(activeIndex + 1));

    thumbsEl.addEventListener("click", (event) => {
        const thumb = event.target.closest(".project-modal-thumb");

        if (thumb) showImage(Number(thumb.dataset.index));
    });

    // Close when clicking the dark backdrop (outside the panel)
    modal.addEventListener("click", (event) => {
        if (event.target === modal) closeModal();
    });

    // Keyboard: Esc closes, arrows navigate, Tab stays inside the dialog
    document.addEventListener("keydown", (event) => {
        if (modal.classList.contains("hidden") || !activeProject) return;

        switch (event.key) {
            case "Escape":
                closeModal();
                break;

            case "ArrowLeft":
                showImage(activeIndex - 1);
                break;

            case "ArrowRight":
                showImage(activeIndex + 1);
                break;

            case "Tab": {
                const focusable = modal.querySelectorAll(
                    "button:not(.hidden)"
                );
                const first = focusable[0];
                const last = focusable[focusable.length - 1];

                if (event.shiftKey && document.activeElement === first) {
                    event.preventDefault();
                    last.focus();
                } else if (!event.shiftKey && document.activeElement === last) {
                    event.preventDefault();
                    first.focus();
                }
                break;
            }
        }
    });
}