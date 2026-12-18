import { loadIncludes } from "./core/includeLoader.js";
import { hydrateIcons } from "./core/dom.js";

import { renderAll } from "./features/renderSections.js";
import { initTheme } from "./features/theme.js";
import { initSmoothScroll, scrollToHash } from "./features/smoothScroll.js";
import { initNavbarScrollEffect } from "./features/navbar.js";
import { initMobileMenu } from "./features/mobileMenu.js";
import { initParallax } from "./features/parallax.js";
import { initParticles } from "./features/particles.js";
import { initProjects } from "./features/projects.js";
import { initScrollReveal } from "./features/scrollReveal.js";
import { initSpotlight } from "./features/spotlight.js";
import { initCountUp } from "./features/countUp.js";
import { initContact } from "./features/contact.js";
import { initBackToTopButton } from "./features/backToTop.js";
import { initActiveNavLink } from "./features/activeNav.js";
import { initConsoleMessage } from "./features/consoleMessage.js";
import { initAccessibilityEnhancements } from "./features/accessibility.js";
import { initPageLoad } from "./features/pageLoad.js";

async function boot() {
    // 1. Load partial HTML so every DOM node exists
    await loadIncludes();

    // 2. Content-driven sections (data lives in js/data/content.js), then inline icons
    renderAll();
    hydrateIcons(document);

    // 3. Behaviour
    initTheme();
    initSmoothScroll();
    initNavbarScrollEffect();
    initMobileMenu();
    initParallax();
    initParticles();
    initProjects();
    initScrollReveal();
    initSpotlight();
    initCountUp();
    initContact();
    initBackToTopButton();
    initActiveNavLink();
    initConsoleMessage();
    initAccessibilityEnhancements();
    initPageLoad();

    // 4. Deep links (#projects etc.) — partials load async, so the browser can't jump on its own
    if (location.hash) requestAnimationFrame(() => scrollToHash(location.hash, { push: false }));
}

document.addEventListener("DOMContentLoaded", boot);
