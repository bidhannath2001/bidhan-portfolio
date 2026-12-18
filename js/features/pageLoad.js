/** Reveals the page once partials, fonts and the hero image are ready (never blocks longer than ~1.2s). */
export function initPageLoad() {
    const root = document.documentElement;
    const done = () => root.classList.remove("is-booting");
    const img = document.querySelector(".orbit-core img");
    const waits = [document.fonts?.ready ?? Promise.resolve()];
    if (img && !img.complete) waits.push(new Promise((r) => { img.addEventListener("load", r, { once: true }); img.addEventListener("error", r, { once: true }); }));
    Promise.race([Promise.all(waits), new Promise((r) => setTimeout(r, 1200))]).then(() => requestAnimationFrame(done));
}
