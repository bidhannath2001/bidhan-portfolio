import { $ } from "../core/dom.js";

export function closeMobileMenu({ restoreFocus = false } = {}) {
    const menu = $("#mobile-menu");
    const button = $("#mobile-menu-button");
    if (!menu || menu.hidden) return;
    menu.hidden = true;
    if (button) {
        button.setAttribute("aria-expanded", "false");
        button.setAttribute("aria-label", "Open menu");
        $(".i-open", button)?.removeAttribute("hidden");
        $(".i-close", button)?.setAttribute("hidden", "");
        if (restoreFocus) button.focus();
    }
}

export function initMobileMenu() {
    const menu = $("#mobile-menu");
    const button = $("#mobile-menu-button");
    if (!menu || !button) return;

    button.addEventListener("click", () => {
        const open = menu.hidden;
        if (!open) return closeMobileMenu();
        menu.hidden = false;
        button.setAttribute("aria-expanded", "true");
        button.setAttribute("aria-label", "Close menu");
        $(".i-open", button)?.setAttribute("hidden", "");
        $(".i-close", button)?.removeAttribute("hidden");
    });

    menu.addEventListener("click", (e) => { if (e.target.closest("a")) closeMobileMenu(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeMobileMenu({ restoreFocus: true }); });
    document.addEventListener("click", (e) => { if (!e.target.closest("#navbar")) closeMobileMenu(); });
    // Tabbing out of the open sheet closes it instead of trapping focus
    $("#navbar").addEventListener("focusout", (e) => {
        if (e.relatedTarget && !e.relatedTarget.closest("#navbar")) closeMobileMenu();
    });
    window.matchMedia("(min-width: 1081px)").addEventListener("change", (m) => { if (m.matches) closeMobileMenu(); });
}
