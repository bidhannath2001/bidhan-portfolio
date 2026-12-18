import { $$, reducedMotion, rafThrottle } from "../core/dom.js";

/** Gentle scroll parallax for the ambient glows. */
export function initParallax() {
    if (reducedMotion()) return;
    const items = $$("[data-parallax]");
    if (!items.length) return;
    const update = rafThrottle(() => {
        const y = window.scrollY;
        if (y > window.innerHeight * 1.5) return;
        items.forEach((el) => { el.style.transform = `translate3d(0, ${(y * Number(el.dataset.parallax)).toFixed(1)}px, 0)`; });
    });
    window.addEventListener("scroll", update, { passive: true });
}
