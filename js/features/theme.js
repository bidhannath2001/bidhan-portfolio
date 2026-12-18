/* Dark is the default. The inline script in <head> applies the saved theme before first paint. */
const STORAGE_KEY = "theme";

const getTheme = () => {
    try { return localStorage.getItem(STORAGE_KEY) || "dark"; } catch { return "dark"; }
};

const applyTheme = (theme) => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    try { localStorage.setItem(STORAGE_KEY, theme); } catch { /* storage unavailable */ }
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#070b14" : "#f4f6fb");
    document.querySelectorAll("#theme-toggle, #theme-toggle-mobile").forEach((b) => b.setAttribute("aria-pressed", String(theme === "dark")));
};

export function initTheme() {
    applyTheme(getTheme());
    document.querySelectorAll("#theme-toggle, #theme-toggle-mobile").forEach((btn) => {
        btn.addEventListener("click", () => applyTheme(getTheme() === "dark" ? "light" : "dark"));
    });
}
