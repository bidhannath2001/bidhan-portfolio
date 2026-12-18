import { canHover, reducedMotion, rafThrottle } from "../core/dom.js";

/** Cursor-follow glow on glass cards (.spot / .pcard / .tile) via CSS variables. */
export function initSpotlight() {
    if (!canHover() || reducedMotion()) return;
    const move = rafThrottle((e) => {
        const card = e.target.closest?.(".spot, .pcard, .tile");
        if (!card) return;
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - r.left}px`);
        card.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
    document.addEventListener("pointermove", move, { passive: true });
}
