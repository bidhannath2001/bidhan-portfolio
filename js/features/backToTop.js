import { $, rafThrottle, reducedMotion } from "../core/dom.js";
import { ui } from "../data/icons.js";

export function initBackToTopButton() {
    let btn = $("#back-to-top");
    if (!btn) {
        btn = document.createElement("button");
        btn.id = "back-to-top";
        btn.type = "button";
        btn.className = "icon-btn glass";
        btn.setAttribute("aria-label", "Back to top");
        btn.innerHTML = ui("arrow-up");
        document.body.appendChild(btn);
    }
    const update = rafThrottle(() => btn.classList.toggle("show", window.scrollY > 700));
    window.addEventListener("scroll", update, { passive: true });
    btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reducedMotion() ? "auto" : "smooth" }));
    update();
}
