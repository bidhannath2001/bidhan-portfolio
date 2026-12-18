import { $$, reducedMotion } from "../core/dom.js";

/** Counts numbers up when they scroll into view. Final value is always the real one. */
export function initCountUp() {
    const nodes = $$("[data-countup]");
    if (!nodes.length) return;
    const finish = (el) => { el.textContent = el.dataset.countup; };
    if (reducedMotion() || !("IntersectionObserver" in window)) { nodes.forEach(finish); return; }

    const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            io.unobserve(entry.target);
            const el = entry.target;
            const target = Number(el.dataset.countup) || 0;
            const t0 = performance.now();
            const dur = 900;
            const tick = (t) => {
                const p = Math.min(1, (t - t0) / dur);
                el.textContent = String(Math.round(target * (1 - Math.pow(1 - p, 3))));
                if (p < 1) requestAnimationFrame(tick); else finish(el);
            };
            el.textContent = "0";
            requestAnimationFrame(tick);
        });
    }, { threshold: 0.6 });
    nodes.forEach((n) => io.observe(n));
}
