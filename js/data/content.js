/* =========================================================
   Single source of truth for portfolio content.
   Edit text, links and lists here — the sections render from it.
   Nothing in this file is placeholder data: every entry comes
   from the previous version of the portfolio.
   ========================================================= */

export const profile = {
    name: "Bidhan Nath",
    role: "Software Engineer | Flutter Developer | Competitive Programmer | AI/ML Enthusiast",
    email: "bidhannath2001@gmail.com",
    cv: "https://docs.google.com/document/d/13yf72BSa0m64S6oenVvWEj0s8l_DVTh5/edit?usp=sharing&ouid=110269787631834191469&rtpof=true&sd=true",
    startedDegree: "Nov 2022",
};

export const socials = [
    { key: "github",   label: "GitHub",    handle: "@bidhannath2001",           url: "https://github.com/bidhannath2001" },
    { key: "linkedin", label: "LinkedIn",  handle: "@bidhan-nath-399b43239",    url: "https://linkedin.com/in/bidhan-nath-399b43239" },
    { key: "facebook", label: "Facebook",  handle: "@bidhannath2001",           url: "https://facebook.com/bidhannath2001" },
];

/* ---------- Projects (all original data preserved) ---------- */
export const projects = [
  {
    "id": "prodify",
    "title": "Prodify",
    "category": "flutter",
    "device": "mobile",
    "accent": "#ff9f1c",
    "captions": ["Splash", "Dashboard", "Profile", "Tasks", "Saved AI notes", "Study planner", "Settings", "AI study assistant"],
    "description": "Prodify is a cross-platform Flutter productivity application designed to help students and professionals manage their daily workflow efficiently. It combines task management, habit tracking, study planning, Pomodoro focus sessions, analytics, and smart reminders into a single application.",
    "technologies": [
      "Flutter",
      "Dart",
      "Firebase"
    ],
    "github": "https://github.com/bidhannath2001/prodify",
    "liveDemo": "https://github.com/bidhannath2001/prodify/releases/tag/v1.0.0",
    "images": [
      "assets/images/Prodify/1.jpeg",
      "assets/images/Prodify/2.jpeg",
      "assets/images/Prodify/3.jpeg",
      "assets/images/Prodify/4.jpeg",
      "assets/images/Prodify/5.jpeg",
      "assets/images/Prodify/6.jpeg",
      "assets/images/Prodify/7.jpeg",
      "assets/images/Prodify/8.jpeg"
    ],
    "featured": true
  },
  {
    "id": "classcentral",
    "title": "ClassCentral",
    "category": "flutter",
    "device": "mobile",
    "accent": "#38a3f5",
    "captions": ["Sign in", "Home", "Drawer menu", "Group chat", "Create group", "Add member", "Group options", "Members"],
    "description": "Developed a cross-platform group study app with real-time chat, collaboration features, authentication, and backend integration, focusing on smooth UI and user experience.",
    "technologies": [
      "Flutter",
      "Dart",
      "Firebase"
    ],
    "github": "https://github.com/bidhannath2001/MAD_Project/tree/master",
    "liveDemo": "",
    "images": [
      "assets/images/ClassCentral/1.jpeg",
      "assets/images/ClassCentral/2.jpeg",
      "assets/images/ClassCentral/3.jpeg",
      "assets/images/ClassCentral/4.jpeg",
      "assets/images/ClassCentral/5.jpeg",
      "assets/images/ClassCentral/6.jpeg",
      "assets/images/ClassCentral/7.jpeg",
      "assets/images/ClassCentral/8.jpeg"
    ]
  },
  {
    "id": "craftybay",
    "title": "CraftyBay",
    "category": "flutter",
    "device": "mobile",
    "accent": "#34d399",
    "description": "Developed a cross-platform e-commerce mobile app using Flutter with REST API integration for products, authentication, and order management. Implemented secure login/signup, cart, checkout features, and designed a responsive, user-friendly UI.",
    "technologies": [
      "Flutter",
      "Dart",
      "Firebase",
      "REST API"
    ],
    "github": "https://github.com/bidhannath2001/crafty_bay",
    "liveDemo": ""
  },
  {
    "id": "ai-chatbot",
    "title": "AI ChatBot",
    "category": "flutter",
    "device": "mobile",
    "accent": "#c4a1ff",
    "description": "Built an AI-powered chatbot application using Flutter and Provider for state management. Integrated LLM APIs to deliver real-time intelligent conversations with a clean, responsive, and scalable user interface.",
    "technologies": [
      "Flutter",
      "Dart",
      "OpenRouter API",
      "Provider"
    ],
    "github": "https://github.com/bidhannath2001/OSTAD-Flutter/tree/main/chatbot",
    "liveDemo": ""
  },
  {
    "id": "e-commerce-x10sion",
    "title": "E-Commerce (x10sion)",
    "category": "web",
    "device": "web",
    "accent": "#ff7ab6",
    "description": "Built a modern e-commerce website with shopping cart functionality and an admin dashboard for product and order management. This was my first university project, focused on learning full-stack development and real-world web application structure.",
    "technologies": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "github": "https://github.com/bidhannath2001/IP_Final_Project",
    "liveDemo": "https://bidhannath2001.github.io/IP_Final_Project/"
  },
  {
    "id": "payroll-management",
    "title": "Payroll Management",
    "category": "web",
    "device": "web",
    "accent": "#ffd23f",
    "description": "Developed a full-stack Payroll Management System using Laravel 11 and MySQL to automate employee salary processing and management. Implemented employee records, salary calculation, attendance tracking, and role-based access control.",
    "technologies": [
      "Laravel 11",
      "MySQL",
      "HTML",
      "Bootstrap",
      "JavaScript"
    ],
    "github": "https://github.com/bidhannath2001/payroll_system",
    "liveDemo": ""
  },
  {
    "id": "e-commerce",
    "title": "E-commerce",
    "category": "web",
    "device": "web",
    "accent": "#8b9cff",
    "description": "Developed a full-stack e-commerce web application using PHP and MySQL with secure authentication, role-based access, and a responsive UI. Implemented product management, shopping cart, order processing, and user reviews.",
    "technologies": [
      "PHP",
      "MySQL",
      "HTML",
      "Bootstrap",
      "JavaScript"
    ],
    "github": "https://github.com/bidhannath2001/Ecommerce_project",
    "liveDemo": "",
    "images": [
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
      "assets/images/Ecommerce_web/signUp.JPG"
    ]
  },
  {
    "id": "handwritten-to-text",
    "title": "HandWritten to Text",
    "category": "ml",
    "device": "ml",
    "accent": "#ffb454",
    "description": "Built a deep learning-based Handwritten Text Recognition system using Python and TensorFlow to convert handwritten text into digital format. Applied image preprocessing, trained and optimized the model to improve accuracy.",
    "technologies": [
      "Python",
      "TensorFlow",
      "Google Colab"
    ],
    "github": "#",
    "liveDemo": ""
  }
];

/* ---------- Skills — grouped, no percentage bars ---------- */
export const skillGroups = [
    { id: "languages", title: "Programming Languages", icon: "terminal", blurb: "Languages I use for apps, algorithms and the web.",
      items: [
        { name: "C", icon: "c" },{ name: "C++", icon: "cpp" }, { name: "Python", icon: "python" }, { name: "Dart", icon: "dart" },
        { name: "PHP", icon: "php" }, { name: "JavaScript", icon: "javascript" }, 
      ] },
    { id: "mobile", title: "Mobile Application Development", icon: "smartphone", blurb: "Cross-platform apps with clean architecture.",
      items: [
        { name: "Flutter", icon: "flutter" }, { name: "Dart", icon: "dart" }, { name: "Firebase", icon: "firebase" },
        { name: "Android Studio", icon: "androidstudio" }, { name: "Provider", icon: "code" },
      ] },
    { id: "backend", title: "Backend Development", icon: "server", blurb: "APIs, authentication and server-side logic.",
      items: [
        { name: "Laravel", icon: "laravel" }, { name: "PHP", icon: "php" }, { name: "REST API", icon: "code" }, { name: "Firebase", icon: "firebase" },
      ] },
    { id: "databases", title: "Databases", icon: "database", blurb: "Relational and cloud-hosted data stores.",
      items: [ { name: "MySQL", icon: "mysql" }, { name: "Firebase", icon: "firebase" } ] },
    { id: "ai", title: "AI / Machine Learning", icon: "brain-circuit", blurb: "Deep learning and LLM-powered applications.",
      items: [
        { name: "Python", icon: "python" }, { name: "TensorFlow", icon: "tensorflow" }, { name: "Google Colab", icon: "colab" }, { name: "LLM APIs", icon: "code" },
      ] },
    { id: "tools", title: "Development Tools", icon: "wrench", blurb: "My everyday workflow.",
      items: [
        { name: "Git", icon: "git" }, { name: "GitHub", icon: "github" }, { name: "VS Code", icon: "code" },
        { name: "Android Studio", icon: "androidstudio" }, { name: "Postman", icon: "postman" },
      ] },
    { id: "cs", title: "Core Computer Science", icon: "binary", blurb: "The foundations behind the code.",
      items: [
        { name: "Algorithms", ui: "binary" }, { name: "Problem Solving", ui: "target" },
        { name: "Software Design", ui: "layers" }, { name: "Clean Architecture", ui: "git-branch" },
      ] },
];

/* ---------- Competitive programming (only existing profiles & numbers) ---------- */
export const platforms = [
    { key: "leetcode",  name: "LeetCode",   stat: "120+", statLabel: "problems solved", url: "https://leetcode.com/Bidhan_KN" },
    { key: "codeforces",name: "Codeforces", stat: "520+", statLabel: "problems solved", badge: "Pupil", url: "https://codeforces.com/profile/-Bidhan-" },
    { key: "beecrowd",  name: "Beecrowd",   stat: "130+", statLabel: "problems solved", url: "https://judge.beecrowd.com/en/profile/776064" },
];
export const otherPlatforms = ["HackerRank", "AtCoder", "CodeChef"];

/* ---------- Education, experience & certifications (newest first) ---------- */
export const timeline = [
    { type: "Experience & Certification", title: "Industrial Attachment Program at Tori IT", org: "Tori IT", date: "3rd October 2026",
      image: "assets/images/cert-tori.webp", imageAlt: "Tori IT industrial attachment certificate",
      url: "https://drive.google.com/file/d/11wlJDwcZ7B8O6pYh283SjVVV4cbddMX9/view?usp=sharing", cta: "View certificate" },
    { type: "Certification", title: "App Development with Flutter", org: "OSTAD", date: "10th May 2026",
      image: "assets/images/cert-flutter.webp", imageAlt: "OSTAD App Development with Flutter certificate",
      url: "https://ostad.app/share/certificate/c44362-bidhan-nath", cta: "Verify certificate" },
    { type: "Education", title: "BSc in Computer Science & Engineering", org: "Premier University Chittagong", date: "Nov 2022 – Present",
      note: "Currently in the 4th year." },
];

export const achievements = [
    { icon: "trophy", title: "Codeforces Pupil", text: "Reached the Pupil rank on Codeforces." },
    { icon: "badge-check", title: "Certified in Flutter", text: "App Development with Flutter — OSTAD." },
    { icon: "briefcase-business", title: "Industry exposure", text: "Industrial Attachment Program at Tori IT." },
    { icon: "music", title: "Beyond the keyboard", text: "Football to stay active, flute to stay creative." },
];

/* ---------- Research & AI/ML ----------
   Only what the portfolio already supports. Add real papers / a thesis
   below and they will appear automatically. */
export const research = {
    interests: [
        { title: "Deep learning for vision", text: "Handwritten text recognition with TensorFlow — preprocessing, training and optimising the model for accuracy.", icon: "brain-circuit" },
        { title: "LLM-powered applications", text: "A Flutter chatbot that talks to LLM APIs for real-time conversations, built with Provider state management.", icon: "sparkles" },
        { title: "Applied AI on mobile", text: "Bringing ML ideas into polished, production-minded apps with clean architecture.", icon: "smartphone" },
    ],
    pipeline: [
        { step: "01", name: "Image preprocessing", note: "Clean & normalise inputs" },
        { step: "02", name: "Model training", note: "TensorFlow on Google Colab" },
        { step: "03", name: "Optimisation", note: "Tune to improve accuracy" },
        { step: "04", name: "Digital text", note: "Handwriting → text output" },
    ],
    projectIds: ["handwritten-to-text", "ai-chatbot"],
    goals: ["Grow in AI & ML", "Publish research papers"],
    thesis: null,        // e.g. { title: "...", supervisor: "...", status: "..." }
    publications: [],    // e.g. [{ title: "...", venue: "...", year: 2027, url: "https://..." }]
};

/* ---------- Hero orbit: icons revolving around the portrait (inner → outer) ---------- */
export const orbit = [
    { k: 0.66, dur: 30, reverse: false, items: [
        { icon: "flutter", name: "Flutter" }, { icon: "dart", name: "Dart" },
        { icon: "firebase", name: "Firebase" }, { icon: "androidstudio", name: "Android Studio" } ] },
    { k: 0.84, dur: 44, reverse: true, items: [
        { icon: "python", name: "Python" }, { icon: "cpp", name: "C++" }, { icon: "tensorflow", name: "TensorFlow" },
        { icon: "laravel", name: "Laravel" }, { icon: "mysql", name: "MySQL" } ] },
    { k: 1.0, dur: 62, reverse: false, items: [
        { icon: "git", name: "Git" }, { icon: "github", name: "GitHub" }, { icon: "postman", name: "Postman" },
        { icon: "php", name: "PHP" }, { icon: "colab", name: "Google Colab" }, { icon: "javascript", name: "JavaScript" } ] },
];
