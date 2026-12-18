import { reducedMotion } from "../core/dom.js";
import { closeMobileMenu } from "./mobileMenu.js";

export function scrollToHash(hash, { push = true } = {}) {
    if (!hash || hash.length < 2) return false;
    let target;
    try { target = document.getElementById(decodeURIComponent(hash.slice(1))); } catch { return false; }
    if (!target) return false;
    target.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "start" });
    if (push) history.replaceState(null, "", hash);
    return true;
}

/** One delegated handler covers nav links, hero buttons, hero buttons and in-page links. */
export function initSmoothScroll() {
    document.addEventListener("click", (e) => {
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
        const link = e.target.closest('a[href^="#"]');
        if (!link) return;
        const hash = link.getAttribute("href");
        if (hash === "#") return;
        if (scrollToHash(hash)) {
            e.preventDefault();
            closeMobileMenu();
        }
    });
}
