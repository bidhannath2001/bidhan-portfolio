import { $$, reducedMotion } from "../core/dom.js";

let observer;
const SELECTOR = ".reveal:not(.active), .reveal-up:not(.active), .reveal-left:not(.active), .reveal-right:not(.active)";

/** Adds `.active` to reveal elements as they enter the viewport (runs once per element). */
export function initScrollReveal(root = document) {
    const nodes = $$(SELECTOR, root);
    if (reducedMotion() || !("IntersectionObserver" in window)) {
        nodes.forEach((n) => n.classList.add("active"));
        return;
    }
    observer ??= new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("active");
            observer.unobserve(entry.target);
        });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    nodes.forEach((n) => observer.observe(n));
}
