import { ui, icon } from "../data/icons.js";

export const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
export const canHover = () => window.matchMedia("(hover: hover) and (pointer: fine)").matches;

export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

/** Escape text for safe insertion into innerHTML templates. */
export const esc = (value) =>
    String(value ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

export const hasLink = (url) => typeof url === "string" && url.trim() !== "" && url.trim() !== "#";

/** Replace <i data-ui="name"> / <i data-brand="key"> placeholders with inline SVG. */
export function hydrateIcons(root = document) {
    $$("[data-ui], [data-brand]", root).forEach((node) => {
        const size = Number(node.dataset.size) || 20;
        const html = node.dataset.ui ? ui(node.dataset.ui, { size }) : icon(node.dataset.brand, { size });
        if (!html) return;
        const tpl = document.createElement("template");
        tpl.innerHTML = html.trim();
        const svg = tpl.content.firstElementChild;
        node.classList.forEach((c) => svg.classList.add(c));
        if (node.hasAttribute("hidden")) svg.setAttribute("hidden", "");
        if (node.getAttribute("style")) svg.setAttribute("style", (svg.getAttribute("style") || "") + node.getAttribute("style"));
        node.replaceWith(svg);
    });
}

/** Focus trap for dialogs. Returns a release function. */
export function trapFocus(container) {
    const selector = 'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])';
    const onKey = (e) => {
        if (e.key !== "Tab") return;
        const nodes = $$(selector, container).filter((n) => !n.hidden && n.offsetParent !== null);
        if (!nodes.length) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    container.addEventListener("keydown", onKey);
    return () => container.removeEventListener("keydown", onKey);
}

/** Run fn at most once per animation frame. */
export function rafThrottle(fn) {
    let queued = false;
    return (...args) => {
        if (queued) return;
        queued = true;
        requestAnimationFrame(() => { queued = false; fn(...args); });
    };
}
