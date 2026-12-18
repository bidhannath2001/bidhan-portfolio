/** Small a11y helpers: keyboard-vs-pointer focus mode and the skip-link target. */
export function initAccessibilityEnhancements() {
    const root = document.documentElement;
    window.addEventListener("keydown", (e) => { if (e.key === "Tab") root.classList.add("using-keyboard"); });
    window.addEventListener("pointerdown", () => root.classList.remove("using-keyboard"));

    const skip = document.querySelector(".skip-link");
    skip?.addEventListener("click", () => {
        const main = document.getElementById("main");
        if (!main) return;
        main.setAttribute("tabindex", "-1");
        main.focus({ preventScroll: false });
    });
}
