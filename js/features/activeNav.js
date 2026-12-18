import { $, $$, rafThrottle } from "../core/dom.js";

/** Highlights the current section in the nav and slides the indicator under it. */
export function initActiveNavLink() {
    const sections = $$("main section[id]");
    const links = $$(".nav-link, .mobile-menu a");
    const bar = $(".nav-links");
    const indicator = $(".nav-indicator");
    if (!sections.length || !links.length) return;

    const moveIndicator = (link) => {
        if (!indicator || !bar || !link || !link.classList.contains("nav-link")) { indicator?.classList.remove("is-on"); return; }
        indicator.style.setProperty("--x", `${link.offsetLeft}px`);
        indicator.style.setProperty("--w", `${link.offsetWidth}px`);
        indicator.classList.add("is-on");
    };

    let currentId = "";
    const setActive = (id) => {
        currentId = id;
        let active = null;
        links.forEach((a) => {
            const on = a.getAttribute("href") === `#${id}`;
            a.classList.toggle("is-active", on);
            if (on) { a.setAttribute("aria-current", "true"); if (a.classList.contains("nav-link")) active = a; }
            else a.removeAttribute("aria-current");
        });
        moveIndicator(active);
    };

    const pick = rafThrottle(() => {
        const line = window.innerHeight * 0.4;
        let id = sections[0].id;
        for (const s of sections) { if (s.getBoundingClientRect().top <= line) id = s.id; }
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 6) id = sections[sections.length - 1].id;
        if (id !== currentId) setActive(id);
    });

    window.addEventListener("scroll", pick, { passive: true });
    window.addEventListener("resize", () => { const a = $(".nav-link.is-active"); moveIndicator(a); });
    document.fonts?.ready.then(() => moveIndicator($(".nav-link.is-active")));
    pick();
}
