import { projects } from "../data/content.js";
import { icon, ui, BRAND } from "../data/icons.js";
import { $, $$, esc, hasLink, reducedMotion, canHover, rafThrottle, trapFocus } from "../core/dom.js";
import { initScrollReveal } from "./scrollReveal.js";

/* =========================================================
   Helpers
   ========================================================= */
const TECH_ICON = {
    Flutter: "flutter", Dart: "dart", Firebase: "firebase", "REST API": "code", "OpenRouter API": "code", Provider: "code",
    HTML: "html5", JavaScript: "javascript", PHP: "php", "Laravel 11": "laravel", MySQL: "mysql", Bootstrap: "bootstrap",
    Python: "python", TensorFlow: "tensorflow", "Google Colab": "colab",
};
const CATEGORY_LABEL = { flutter: "Flutter", web: "Web", ml: "ML" };
const DEVICE_LABEL = { mobile: "Mobile app", web: "Web app", ml: "ML experiment" };
const DEVICE_ICON = { mobile: "smartphone", web: "monitor", ml: "brain-circuit" };
const KIND_ORDER = { mobile: 0, web: 1, brutal: 2 };
const external = 'target="_blank" rel="noopener noreferrer"';
const pad = (n) => String(n).padStart(2, "0");

const markIcon = (p) => {
    const hit = p.technologies.map((t) => TECH_ICON[t]).find((k) => k && BRAND[k]);
    return hit || (p.category === "ml" ? "tensorflow" : "flutter");
};
const demoLabel = (url) => (/github\.com\/.+\/releases/.test(url) ? "Release" : "Live demo");

/* ---- screenshots -------------------------------------------------
   Originals stay in assets/images/<Project>/. Optimised copies live in
   <Project>/opt/*.webp (smaller + sharper than the old cropped previews). */
const shots = (p) => p.images || [];
const opt = (path) => {
    const i = path.lastIndexOf("/");
    return encodeURI(`${path.slice(0, i)}/opt/${path.slice(i + 1).replace(/\.[^.]+$/, ".webp")}`);
};
const fileName = (path) => decodeURI(path.split("/").pop());
const extOf = (path) => (fileName(path).match(/\.([^.]+)$/)?.[1] || "png").toLowerCase();
const humanize = (s) => { const t = s.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").trim(); return t.charAt(0).toUpperCase() + t.slice(1); };
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");

/** mobile = portrait phone shots, web = landscape browser shots, brutal = no screenshots (case-study tile) */
const kindOf = (p) => (shots(p).length ? (p.device === "web" ? "web" : "mobile") : "brutal");
const captionOf = (p, i) => p.captions?.[i] || (p.device === "web" ? humanize(fileName(p.images[i])) : `Screen ${i + 1}`);
const explorerName = (p, i) => (p.device === "web" ? fileName(p.images[i]) : `${pad(i + 1)}_${slug(captionOf(p, i))}.${extOf(p.images[i])}`);

/* =========================================================
   Gallery — one component, two device presentations
   mobile → 3D phone coverflow (spatial)   web → browser window + terminal line
   ========================================================= */
function galleryMarkup(p, { size = "tile", start = 0 } = {}) {
    const imgs = shots(p);
    const n = imgs.length;
    const device = p.device === "web" ? "web" : "mobile";
    const arrows = n > 1
        ? `<button type="button" class="gal-nav prev" data-prev aria-label="Previous screenshot">${ui("chevron-left", { size: 18 })}</button>
           <button type="button" class="gal-nav next" data-next aria-label="Next screenshot">${ui("chevron-right", { size: 18 })}</button>`
        : "";

    let body;
    if (device === "mobile") {
        const phones = imgs.map((im, i) => `
            <button type="button" class="phone" data-i="${i}" aria-label="${esc(captionOf(p, i))}">
                <img src="${opt(im)}" alt="${esc(`${p.title} — ${captionOf(p, i)}`)}" loading="lazy" decoding="async" draggable="false">
            </button>`).join("");
        body = `
            <div class="gal-stage" tabindex="0" role="group" aria-roledescription="carousel" aria-label="${esc(p.title)} screenshots">
                <div class="rig">${phones}</div>
                ${arrows}
            </div>
            <div class="gal-foot mono"><span class="gal-cap" aria-live="polite"></span><span class="gal-cnt"></span></div>`;
    } else {
        const slides = imgs.map((im, i) => `
            <div class="b-slide" data-i="${i}">
                <img class="bgimg" src="${opt(im)}" alt="" aria-hidden="true" loading="lazy" decoding="async">
                <img class="fgimg" src="${opt(im)}" alt="${esc(`${p.title} — ${captionOf(p, i)}`)}" loading="lazy" decoding="async">
            </div>`).join("");
        body = `
            <div class="browser">
                <div class="b-bar mono">
                    <span class="dots" aria-hidden="true"><i></i><i></i><i></i></span>
                    <span class="b-url"><span class="b-lock">${ui("terminal", { size: 11 })}</span>localhost/<b class="gal-url"></b></span>
                </div>
                <div class="b-view gal-stage" tabindex="0" role="group" aria-roledescription="carousel" aria-label="${esc(p.title)} screenshots">
                    ${slides}
                    ${arrows}
                </div>
                <div class="b-term mono"><span class="prompt">$</span><span>open</span><span class="gal-cap" aria-live="polite"></span><span class="gal-cnt"></span></div>
            </div>`;
    }

    const thumbs = size === "modal" && n > 1
        ? `<div class="gal-thumbs" role="group" aria-label="Choose screenshot">${imgs.map((im, i) =>
            `<button type="button" data-thumb="${i}" aria-label="Show ${esc(captionOf(p, i))}"><img src="${opt(im)}" alt="" decoding="async"></button>`).join("")}</div>`
        : "";

    return `<div class="gal gal-${device} gal-${size}" data-device="${device}" data-count="${n}" data-current="${start}" style="--tone:${esc(p.accent || "#38bdf8")}">${body}${thumbs}</div>`;
}

function mountGallery(root, { p, onOpen, onChange, keys = true } = {}) {
    const n = Number(root.dataset.count);
    const device = root.dataset.device;
    let cur = Math.min(Math.max(Number(root.dataset.current) || 0, 0), n - 1);
    let lastSwipe = 0;

    const stage = $(".gal-stage", root);
    const phones = $$(".phone", root);
    const slides = $$(".b-slide", root);
    const thumbs = $$("[data-thumb]", root);
    const cap = $(".gal-cap", root);
    const cnt = $(".gal-cnt", root);
    const url = $(".gal-url", root);

    function render() {
        root.dataset.current = String(cur);
        if (device === "mobile") {
            phones.forEach((el, i) => {
                let d = i - cur;
                if (d > n / 2) d -= n; else if (d < -n / 2) d += n;
                el.style.setProperty("--p", String(Math.max(-2, Math.min(2, d))));
                el.style.setProperty("--ap", String(Math.min(Math.abs(d), 2)));
                el.dataset.pos = d === 0 ? "c" : d === -1 ? "l" : d === 1 ? "r" : "far";
                el.tabIndex = -1;
                el.setAttribute("aria-hidden", Math.abs(d) > 1 ? "true" : "false");
                el.setAttribute("aria-current", d === 0 ? "true" : "false");
            });
        } else {
            slides.forEach((s, i) => { s.classList.toggle("on", i === cur); s.setAttribute("aria-hidden", String(i !== cur)); });
            if (url) url.textContent = slug(captionOf(p, cur));
        }
        if (cap) cap.textContent = device === "web" ? `"${captionOf(p, cur)}"` : captionOf(p, cur);
        if (cnt) cnt.textContent = `${pad(cur + 1)}/${pad(n)}`;
        thumbs.forEach((b, k) => {
            const on = k === cur;
            b.classList.toggle("on", on);
            b.setAttribute("aria-current", String(on));
            if (on) {
                const box = b.parentElement;
                box.scrollTo({ left: b.offsetLeft - (box.clientWidth - b.clientWidth) / 2, behavior: reducedMotion() ? "auto" : "smooth" });
            }
        });
        onChange?.(cur);
    }
    const go = (i) => { cur = ((i % n) + n) % n; render(); };

    root.addEventListener("click", (e) => {
        if (performance.now() - lastSwipe < 350) return;               // ignore the click that ends a swipe
        if (e.target.closest("[data-prev]")) return go(cur - 1);
        if (e.target.closest("[data-next]")) return go(cur + 1);
        const th = e.target.closest("[data-thumb]");
        if (th) return go(Number(th.dataset.thumb));
        const ph = e.target.closest(".phone");
        if (ph) { const i = Number(ph.dataset.i); return i === cur ? onOpen?.(cur) : go(i); }
        if (e.target.closest(".b-slide")) onOpen?.(cur);
    });

    if (n > 1 && stage) {
        /* touch swipe */
        let x0 = null;
        stage.addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse") x0 = e.clientX; });
        stage.addEventListener("pointerup", (e) => {
            if (x0 === null) return;
            const dx = e.clientX - x0; x0 = null;
            if (Math.abs(dx) > 45) { lastSwipe = performance.now(); go(cur + (dx < 0 ? 1 : -1)); }
        });
        stage.addEventListener("pointercancel", () => { x0 = null; });
        if (keys) stage.addEventListener("keydown", (e) => {
            if (e.key === "ArrowLeft") { e.preventDefault(); go(cur - 1); }
            else if (e.key === "ArrowRight") { e.preventDefault(); go(cur + 1); }
            else if (e.key === "Enter") { e.preventDefault(); onOpen?.(cur); }
        });
    }

    /* spatial tilt: the whole phone rig leans toward the pointer */
    if (device === "mobile" && canHover() && !reducedMotion()) {
        const rig = $(".rig", root);
        const move = rafThrottle((e) => {
            const r = stage.getBoundingClientRect();
            const x = (e.clientX - r.left) / r.width - 0.5;
            const y = (e.clientY - r.top) / r.height - 0.5;
            rig.style.setProperty("--ry", `${(x * 16).toFixed(2)}deg`);
            rig.style.setProperty("--rx", `${(-y * 9).toFixed(2)}deg`);
        });
        stage.addEventListener("pointermove", move);
        stage.addEventListener("pointerleave", () => { rig.style.setProperty("--ry", "0deg"); rig.style.setProperty("--rx", "0deg"); });
    }

    render();
    return { go, get index() { return cur; } };
}

/* =========================================================
   Tiles (bento)
   ========================================================= */
const techChips = (p) => p.technologies.map((t) => `<li class="chip">${TECH_ICON[t] ? icon(TECH_ICON[t]) : ""}${esc(t)}</li>`).join("");

function actionsMarkup(p, index) {
    const github = hasLink(p.github)
        ? `<a class="nb-icon" href="${p.github}" ${external} aria-label="${esc(p.title)} on GitHub (opens in a new tab)" title="GitHub repository">${icon("github")}</a>` : "";
    const demo = hasLink(p.liveDemo)
        ? `<a class="nb-icon" href="${p.liveDemo}" ${external} aria-label="${esc(p.title)} — ${demoLabel(p.liveDemo)} (opens in a new tab)" title="${demoLabel(p.liveDemo)}">${ui("external-link", { size: 18 })}</a>` : "";
    return `
        <div class="t-actions">
            <button type="button" class="nb-btn nb-primary" data-open="${index}" data-tab="overview">Details ${ui("arrow-right", { size: 15, cls: "ui-go" })}</button>
            ${github}${demo}
        </div>`;
}

/* Mobile + web projects: glass tile that hosts a device gallery */
function galleryTile(p, index, kind) {
    const n = shots(p).length;
    return `
        <article class="tile tile-${kind} ${p.featured ? "is-featured" : ""}" aria-label="${esc(p.title)}">
            <div class="t-bg" aria-hidden="true"><i class="orb a"></i><i class="orb b"></i></div>
            <header class="t-top mono">
                <span class="t-path">~/projects/${esc(p.id)}</span>
                <span class="t-type">${ui(DEVICE_ICON[kind], { size: 13 })}${DEVICE_LABEL[kind]}</span>
            </header>
            <div class="t-media">${galleryMarkup(p, { size: "tile" })}</div>
            <div class="t-info">
                <div class="pmeta mono"><span>${pad(index + 1)} / ${pad(projects.length)}</span><span>${n} screenshots</span></div>
                <h3 class="ptitle">${esc(p.title)}</h3>
                <p class="pdesc">${esc(p.description)}</p>
                <ul class="ptech" aria-label="Technologies">${techChips(p)}</ul>
                ${actionsMarkup(p, index)}
            </div>
        </article>`;
}

/* Projects without screenshots: neobrutalist case-study tile */
function brutalTile(p, index) {
    const type = p.device === "ml" ? "ml" : p.device === "web" ? "web" : "mobile";
    return `
        <article class="tile tile-brutal" aria-label="${esc(p.title)}">
            
            <div class="nb-main">
                <h3 class="ptitle">${esc(p.title)}</h3>
                <p class="pdesc">${esc(p.description)}</p>
            </div>
            <div class="nb-foot">
                <ul class="ptech" aria-label="Technologies">${techChips(p)}</ul>
                ${actionsMarkup(p, index)}
            </div>
        </article>`;
}

function itemMarkup(p, index, order) {
    const kind = kindOf(p);
    return `
        <div class="bitem reveal ${p.featured ? "is-featured" : ""}" data-kind="${kind}" data-index="${index}" data-category="${esc(p.category)}" data-id="${esc(p.id)}"
             style="--tone:${esc(p.accent || "#38bdf8")};--d:${Math.min(order, 5) * 70}ms">
            ${kind === "brutal" ? brutalTile(p, index) : galleryTile(p, index, kind)}
        </div>`;
}

/* =========================================================
   Filter + bento reflow
   ========================================================= */
/** The small case-study tiles always fill their rows (3 per row desktop, 2 per row tablet). */
function layoutBrutal(visible) {
    const tiles = visible.filter((i) => i.dataset.kind === "brutal");
    const n = tiles.length;
    tiles.forEach((t, k) => {
        const fromEnd = n - k;
        const rem3 = n % 3;
        t.dataset.span = rem3 === 1 && fromEnd === 1 ? "12" : rem3 === 2 && fromEnd <= 2 ? "6" : "4";
        t.dataset.tspan = n % 2 === 1 && fromEnd === 1 ? "6" : "3";
    });
}

function initFilters(grid) {
    const buttons = $$(".filter-btn");
    const items = $$(".bitem", grid);
    const count = $("#projects-count");
    const apply = (filter) => {
        const match = (item) => filter === "all" || item.dataset.category === filter;
        const visible = items.filter(match);
        layoutBrutal(visible);
        items.forEach((item) => {
            clearTimeout(item._t);
            if (match(item)) {
                item.hidden = false;
                item.classList.add("active");
                requestAnimationFrame(() => item.classList.remove("is-out"));
            } else {
                item.classList.add("is-out");
                item._t = setTimeout(() => { item.hidden = true; }, reducedMotion() ? 0 : 280);
            }
        });
        if (count) count.innerHTML = `<span class="prompt">$</span> ls projects/ --type=${esc(filter)} <span class="arrow">→</span> ${visible.length} ${visible.length === 1 ? "item" : "items"}<span class="caret" aria-hidden="true"></span>`;
    };
    buttons.forEach((btn) => btn.addEventListener("click", () => {
        buttons.forEach((b) => { const on = b === btn; b.classList.toggle("active", on); b.setAttribute("aria-pressed", String(on)); });
        apply(btn.dataset.filter);
    }));
    apply("all");
}

/* =========================================================
   IDE-style project window
   ========================================================= */
function buildIde() {
    document.getElementById("project-modal")?.remove();
    const root = document.createElement("div");
    root.id = "project-modal";
    root.className = "ide-backdrop";
    root.hidden = true;
    root.setAttribute("role", "dialog");
    root.setAttribute("aria-modal", "true");
    root.setAttribute("aria-labelledby", "ide-title");
    root.innerHTML = `
        <div class="ide" tabindex="-1">
            <div class="ide-titlebar">
                <span class="ide-dots" aria-hidden="true"><i></i><i></i><i></i></span>
                <span class="ide-title" id="ide-title"></span>
                <button type="button" class="ide-close" aria-label="Close project window">${ui("x", { size: 18 })}</button>
            </div>
            <div class="ide-body">
                <aside class="ide-explorer" aria-label="Project files">
                    <p class="ide-label">EXPLORER</p>
                    <div class="ide-files"></div>
                </aside>
                <div class="ide-main">
                    <div class="ide-tabs" role="tablist" aria-label="Project views"></div>
                    <div class="ide-panes"></div>
                </div>
            </div>
            <div class="ide-status"></div>
        </div>`;
    document.body.appendChild(root);
    return root;
}

function codeLines(lines) {
    return `<div class="code">${lines.map((l, i) => `<div class="cl"><span class="n" aria-hidden="true">${i + 1}</span><span class="c">${l || "&nbsp;"}</span></div>`).join("")}</div>`;
}

function initProjectWindow() {
    const modal = buildIde();
    const ide = $(".ide", modal);
    const titleEl = $("#ide-title", modal);
    const filesEl = $(".ide-files", modal);
    const tabsEl = $(".ide-tabs", modal);
    const panesEl = $(".ide-panes", modal);
    const statusEl = $(".ide-status", modal);
    let project = null, tab = "overview", gal = null, lastFocus = null, releaseTrap = null;

    const sentences = (text) => text.match(/[^.!?]+[.!?]+(\s|$)|[^.!?]+$/g)?.map((s) => s.trim()) || [text];

    const paneOverview = () => {
        const lines = [
            `<span class="h"># ${esc(project.title)}</span>`,
            `<span class="m">&gt; ${esc(project.technologies.join(" · "))}</span>`,
            "",
            ...sentences(project.description).map((s) => `<span class="t">${esc(s)}</span>`),
            "",
            `<span class="h">## Links</span>`,
            hasLink(project.github) ? `<span class="m">- source:</span> <a class="str" href="${project.github}" ${external}>${esc(project.github.replace(/^https?:\/\//, ""))}</a>` : `<span class="m">- source: not public</span>`,
            hasLink(project.liveDemo) ? `<span class="m">- ${demoLabel(project.liveDemo).toLowerCase()}:</span> <a class="str" href="${project.liveDemo}" ${external}>${esc(project.liveDemo.replace(/^https?:\/\//, ""))}</a>` : "",
        ].filter((l, i, a) => !(l === "" && a[i - 1] === ""));
        return codeLines(lines);
    };
    const paneStack = () => codeLines([
        `<span class="key">project</span>: <span class="str">${esc(project.title)}</span>`,
        `<span class="key">category</span>: <span class="str">${esc(project.category)}</span>`,
        `<span class="key">device</span>: <span class="str">${esc(project.device || "—")}</span>`,
        `<span class="key">technologies</span>:`,
        ...project.technologies.map((t) => `  <span class="dash">-</span> <span class="str">${esc(t)}</span>`),
        `<span class="key">screenshots</span>: <span class="str">${shots(project).length}</span>`,
    ]);

    const syncExplorer = (i) => $$("[data-shot-file]", filesEl).forEach((b, k) => {
        const on = k === i;
        b.classList.toggle("on", on);
        if (on && tab === "screenshots") b.scrollIntoView({ block: "nearest" });
    });

    function setTab(name) {
        tab = name;
        $$(".ide-tab", tabsEl).forEach((t) => { const on = t.dataset.tab === name; t.classList.toggle("on", on); t.setAttribute("aria-selected", String(on)); t.tabIndex = on ? 0 : -1; });
        $$(".ide-file[data-tab]", filesEl).forEach((f) => f.classList.toggle("on", f.dataset.tab === name));
        $$(".ide-pane", panesEl).forEach((p) => { p.hidden = p.dataset.pane !== name; });
        if (!(name === "screenshots")) $$("[data-shot-file]", filesEl).forEach((b) => b.classList.remove("on"));
        else if (gal) syncExplorer(gal.index);
    }

    function open(index, startTab = "overview", startShot = 0) {
        project = projects[index];
        if (!project) return;
        const hasShots = shots(project).length > 0;
        tab = hasShots || startTab !== "screenshots" ? startTab : "overview";
        lastFocus = document.activeElement;

        titleEl.textContent = `${project.id} — Portfolio IDE`;
        const files = [
            { tab: "overview", name: "README.md", ico: "file-text" },
            { tab: "stack", name: "stack.yml", ico: "layers" },
            ...(hasShots ? [{ tab: "screenshots", name: `screenshots/`, ico: "folder" }] : []),
        ];
        /* explorer: README, stack, and the screenshots folder with every file listed beneath it */
        filesEl.innerHTML = files.map((f) => {
            const row = `<button type="button" class="ide-file" data-tab="${f.tab}">${ui(f.ico, { size: 15 })}<span>${f.name}</span></button>`;
            if (f.tab !== "screenshots") return row;
            return row + shots(project).map((_, i) =>
                `<button type="button" class="ide-file sub" data-shot-file="${i}">${ui("image", { size: 13 })}<span>${esc(explorerName(project, i))}</span></button>`).join("");
        }).join("");
        tabsEl.innerHTML = files.map((f) => `<button type="button" class="ide-tab" role="tab" id="ide-tab-${f.tab}" aria-controls="ide-pane-${f.tab}" data-tab="${f.tab}">${ui(f.tab === "screenshots" ? "image" : f.ico, { size: 14 })}${f.tab === "screenshots" ? "screenshots" : f.name}</button>`).join("");
        panesEl.innerHTML = files.map((f) => {
            const body = f.tab === "overview" ? paneOverview() : f.tab === "stack" ? paneStack() : galleryMarkup(project, { size: "modal", start: startShot });
            return `<div class="ide-pane" role="tabpanel" id="ide-pane-${f.tab}" aria-labelledby="ide-tab-${f.tab}" data-pane="${f.tab}" hidden>${body}</div>`;
        }).join("");
        const galRoot = $(".gal", panesEl);
        gal = galRoot ? mountGallery(galRoot, { p: project, keys: false, onChange: (i) => syncExplorer(i) }) : null;

        statusEl.innerHTML = `
            <span>${ui("folder", { size: 14 })}~/projects/${esc(project.id)}</span>
            <span>${esc(CATEGORY_LABEL[project.category] || project.category)}</span>
            <span class="sp"></span>
            ${hasLink(project.github) ? `<a href="${project.github}" ${external}>${icon("github", { size: 14 })}GitHub</a>` : ""}
            ${hasLink(project.liveDemo) ? `<a href="${project.liveDemo}" ${external}>${ui("external-link", { size: 14 })}${demoLabel(project.liveDemo)}</a>` : ""}`;

        modal.hidden = false;
        const sbw = window.innerWidth - document.documentElement.clientWidth;
        document.body.style.paddingRight = sbw ? `${sbw}px` : "";
        document.body.classList.add("modal-open");
        setTab(tab);
        requestAnimationFrame(() => modal.classList.add("open"));
        releaseTrap?.();
        releaseTrap = trapFocus(ide);
        $(".ide-close", modal).focus();
    }

    function close() {
        if (modal.hidden) return;
        modal.classList.remove("open");
        const finish = () => {
            modal.hidden = true;
            document.body.classList.remove("modal-open");
            document.body.style.paddingRight = "";
            releaseTrap?.(); releaseTrap = null;
            project = null; gal = null;
            lastFocus?.focus?.();
        };
        reducedMotion() ? finish() : setTimeout(finish, 320);
    }

    $(".ide-close", modal).addEventListener("click", close);
    modal.addEventListener("click", (e) => {
        if (e.target === modal) return close();
        const shotFile = e.target.closest("[data-shot-file]");
        if (shotFile && gal) { setTab("screenshots"); gal.go(Number(shotFile.dataset.shotFile)); return; }
        const t = e.target.closest("[data-tab]");
        if (t && modal.contains(t)) setTab(t.dataset.tab);
    });
    document.addEventListener("keydown", (e) => {
        if (modal.hidden || !project) return;
        if (e.key === "Escape") { e.preventDefault(); close(); }
        else if (tab === "screenshots" && gal && e.key === "ArrowLeft") gal.go(gal.index - 1);
        else if (tab === "screenshots" && gal && e.key === "ArrowRight") gal.go(gal.index + 1);
    });

    return { open };
}

/* =========================================================
   Init
   ========================================================= */
export function initProjects() {
    const grid = $("#projects-grid");
    if (!grid) return;

    const order = projects.map((p, index) => ({ p, index })).sort((a, b) => KIND_ORDER[kindOf(a.p)] - KIND_ORDER[kindOf(b.p)] || a.index - b.index);
    grid.innerHTML = order.map(({ p, index }, k) => itemMarkup(p, index, k)).join("");

    const win = initProjectWindow();

    $$(".gal", grid).forEach((root) => {
        const index = Number(root.closest(".bitem").dataset.index);
        mountGallery(root, { p: projects[index], onOpen: (shot) => win.open(index, "screenshots", shot) });
    });
    grid.addEventListener("click", (e) => {
        const trigger = e.target.closest("[data-open]");
        if (trigger) win.open(Number(trigger.dataset.open), trigger.dataset.tab || "overview");
    });

    initFilters(grid);
    initScrollReveal(grid);
}
