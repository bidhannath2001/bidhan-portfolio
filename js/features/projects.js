const projects = [
    {
        title: "Prodify",
        category: "flutter",
        description:
            "Prodify is a cross-platform Flutter productivity application designed to help students and professionals manage their daily workflow efficiently. It combines task management, habit tracking, study planning, Pomodoro focus sessions, analytics, and smart reminders into a single application.",
        technologies: ["Flutter", "Dart", "Firebase"],
        liveDemo: "",
        github: "https://github.com/bidhannath2001/prodify",
        images: [],
    },

    {
        title: "ClassCentral",
        category: "flutter",
        description:
            "Developed a cross-platform group study app with real-time chat, collaboration features, authentication, and backend integration, focusing on smooth UI and user experience.",
        technologies: ["Flutter", "Dart", "Firebase"],
        liveDemo: "",
        github: "https://github.com/bidhannath2001/MAD_Project/tree/master"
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


function createProjectCard(project) {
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
                class="project-gallery relative h-52 overflow-hidden
                    bg-slate-100 dark:bg-slate-800"
                data-current-slide="0">

                ${imageSlides}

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

                    </div>
                </div>
            </div>
        </div>
    `;
}

export function initProjects() {
    const projectsGrid = document.getElementById("projects-grid");

    if (!projectsGrid) return;

    projectsGrid.innerHTML = projects
        .map(createProjectCard)
        .join("");

    initProjectGalleries();
}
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