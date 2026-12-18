import { $, rafThrottle } from "../core/dom.js";

/** Switches the floating nav to its "scrolled" glass state. */
export function initNavbarScrollEffect() {
    const nav = $("#navbar");
    if (!nav) return;
    const update = rafThrottle(() => { nav.dataset.state = window.scrollY > 24 ? "scrolled" : "top"; });
    window.addEventListener("scroll", update, { passive: true });
    update();
}
