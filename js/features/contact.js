import { $ } from "../core/dom.js";

/** "Copy email" button — real clipboard write with an accessible status message. */
export function initContact() {
    const btn = $("#copy-email");
    if (!btn) return;
    const label = $("span", btn);
    const status = $("#copy-status");
    btn.addEventListener("click", async () => {
        const email = btn.dataset.email;
        try {
            await navigator.clipboard.writeText(email);
            label.textContent = "Copied!";
            if (status) status.textContent = "Email address copied to clipboard";
        } catch {
            label.textContent = "Press Ctrl+C";
            const range = document.createRange();
            const mail = $("#contact-mail");
            range.selectNodeContents(mail);
            const sel = window.getSelection();
            sel.removeAllRanges(); sel.addRange(range);
            if (status) status.textContent = "Copy failed — the address is selected, press Ctrl+C";
        }
        setTimeout(() => { label.textContent = "Copy email"; }, 2200);
    });
}
