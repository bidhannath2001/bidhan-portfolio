import { orbit, skillGroups, platforms, otherPlatforms, timeline, achievements, research, projects, socials, profile } from "../data/content.js";
import { icon, ui } from "../data/icons.js";
import { $, $$, esc, hasLink, canHover, reducedMotion, rafThrottle } from "../core/dom.js";

const stagger = (i, step = 60, cap = 6) => `style="--d:${Math.min(i, cap) * step}ms"`;
const external = 'target="_blank" rel="noopener noreferrer"';

/* ---------- Hero: social row ---------- */
export function renderHeroExtras() {
    const socialsEl = $("#hero-socials");
    if (socialsEl) {
        const items = [
            { key: "github", label: "GitHub", url: socials[0].url },
            { key: "linkedin", label: "LinkedIn", url: socials[1].url },
            { key: "facebook", label: "Facebook", url: socials[2].url },
            { key: "leetcode", label: "LeetCode", url: platforms[0].url },
            { key: "codeforces", label: "Codeforces", url: platforms[1].url },
        ];
        socialsEl.innerHTML =
            items.map((s) => `<li><a class="icon-btn" href="${s.url}" ${external} aria-label="${s.label} (opens in a new tab)" title="${s.label}">${icon(s.key)}</a></li>`).join("") +
            `<li><a class="icon-btn" href="mailto:${profile.email}" aria-label="Email" title="Email">${icon("mail")}</a></li>`;
    }

}

/* ---------- Hero orbit ---------- */
export function renderOrbit() {
    const root = $("#orbit-rings");
    if (!root) return;
    root.innerHTML = orbit.map((ring) => {
        const n = ring.items.length;
        const items = ring.items.map((it, i) => `
            <li class="orbit-item" style="--a:${((360 / n) * i + (ring.k * 40)).toFixed(1)}deg">
                <span class="orbit-chip" tabindex="0" data-name="${esc(it.name)}" aria-label="${esc(it.name)}">
                    <span>${icon(it.icon, { size: 24 })}</span>
                </span>
            </li>`).join("");
        return `<ul class="orbit-ring" style="--k:${ring.k};--dur:${ring.dur}s;${ring.reverse ? "--dir:reverse;--rdir:normal;" : ""}">${items}</ul>`;
    }).join("");
}

/* ---------- About: live counters derived from the data ---------- */
export function renderAboutStats() {
    const certCount = timeline.filter((t) => /certification/i.test(t.type)).length;
    const values = { projects: projects.length, certs: certCount, platforms: platforms.length };
    Object.entries(values).forEach(([key, value]) => {
        const el = $(`[data-stat="${key}"] [data-countup]`);
        if (el) { el.dataset.countup = String(value); el.textContent = String(value); }
    });
}

/* ---------- Skills (bento: glass · terminal · neobrutal tiles) ---------- */
const SKILL_LAYOUT = [   // order + look of each group. span = desktop columns, ts = tablet columns (of 6)
    { id: "mobile",    variant: "term",  span: 7, ts: 6, tone: "#38bdf8" },
    { id: "languages", variant: "term",   span: 5, ts: 3, tone: "#34d399" },
    { id: "backend",   variant: "glass",  span: 4, ts: 3, tone: "#ff7a59" },
    { id: "databases", variant: "glass", span: 4, ts: 3, tone: "#ffd23f" },
    { id: "ai",        variant: "glass",  span: 4, ts: 3, tone: "#ffb454" },
    { id: "tools",     variant: "term",   span: 7, ts: 6, tone: "#8b9cff" },
    { id: "cs",        variant: "term", span: 5, ts: 6, tone: "#b6f24a" },
];
const pad2 = (n) => String(n).padStart(2, "0");

export function renderSkills() {
    const root = $("#skills-grid");
    if (!root) return;
    const known = SKILL_LAYOUT.map((l) => ({ l, g: skillGroups.find((x) => x.id === l.id) })).filter((x) => x.g);
    const extra = skillGroups.filter((g) => !SKILL_LAYOUT.some((l) => l.id === g.id))
        .map((g) => ({ g, l: { variant: "glass", span: 4, ts: 3, tone: "#38bdf8" } }));   // new groups still render

    root.innerHTML = [...known, ...extra].map(({ g, l }, i) => {
        const items = g.items.map((t, k) =>
            `<li class="sk-tech"><span class="ln" aria-hidden="true">${pad2(k + 1)}</span>${t.ui ? ui(t.ui) : icon(t.icon)}<span class="nm">${esc(t.name)}</span></li>`).join("");
        const head = `
            <header class="sk-head">
                <span class="sk-ico">${ui(g.icon)}</span>
                <div><h3>${esc(g.title)}</h3><p class="blurb">${esc(g.blurb)}</p></div>
                <span class="sk-count mono" aria-hidden="true">${pad2(g.items.length)}</span>
            </header>`;
        let inner;
        if (l.variant === "term") {
            inner = `
                <div class="term-bar mono">
                    <span class="dots" aria-hidden="true"><i></i><i></i><i></i></span>
                    <span class="term-tab">${esc(g.id)}.json</span>
                    <span class="term-cnt">${pad2(g.items.length)} items</span>
                </div>
                <div class="term-body">
                    <p class="term-cmd mono"><span class="prompt">$</span> ls ./${esc(g.id)}<span class="caret" aria-hidden="true"></span></p>
                    ${head}
                    <ul class="sk-items">${items}</ul>
                </div>`;
        } else if (l.variant === "glass") {
            const mark = g.items[0]?.icon ? icon(g.items[0].icon, { size: 200 }) : ui(g.icon, { size: 200 });
            inner = `
                <div class="sk-bg" aria-hidden="true"><i class="orb a"></i><i class="orb b"></i><span class="sk-mark">${mark}</span></div>
                ${head}
                <ul class="sk-items">${items}</ul>`;
        } else {
            inner = `${head}<ul class="sk-items">${items}</ul>`;
        }
        return `
            <div class="sk-item reveal" style="--span:${l.span};--ts:${l.ts};--tone:${l.tone};--d:${Math.min(i, 6) * 60}ms">
                <article class="sk sk-${l.variant} ${l.variant === "glass" ? "spot" : ""}" aria-label="${esc(g.title)}">${inner}</article>
            </div>`;
    }).join("");

    /* spatial tilt + parallax: glass and terminal tiles lean toward the pointer */
    if (canHover() && !reducedMotion()) {
        $$(".sk-item", root).forEach((item) => {
            const tile = $(".sk", item);
            const tilts = !tile.classList.contains("sk-brutal");
            const move = rafThrottle((e) => {
                const r = item.getBoundingClientRect();
                const x = (e.clientX - r.left) / r.width - 0.5;
                const y = (e.clientY - r.top) / r.height - 0.5;
                tile.style.setProperty("--px", x.toFixed(3));
                tile.style.setProperty("--py", y.toFixed(3));
                if (tilts) { tile.style.setProperty("--rx", `${(-y * 5).toFixed(2)}deg`); tile.style.setProperty("--ry", `${(x * 7).toFixed(2)}deg`); }
            });
            item.addEventListener("pointermove", move);
            item.addEventListener("pointerleave", () => ["--px", "--py", "--rx", "--ry"].forEach((v) => tile.style.removeProperty(v)));
        });
    }
}

/* ---------- Competitive programming ---------- */
export function renderCompetitive() {
    const root = $("#cp-grid");
    if (!root) return;
    const cards = platforms.map((p, i) => `
        <a class="card spot cp-card is-link reveal" href="${p.url}" ${external} ${stagger(i)} aria-label="${esc(p.name)} profile (opens in a new tab)">
            <div class="cp-top">
                <span class="cp-logo">${icon(p.key, { size: 26 })}</span>
                ${p.badge ? `<span class="chip chip-accent mono">${ui("award", { size: 14 })}${esc(p.badge)}</span>` : ""}
            </div>
            <div>
                <div class="cp-stat">${esc(p.stat)}</div>
                <div class="cp-statlabel">${esc(p.statLabel)}</div>
            </div>
            <div class="cp-name">${esc(p.name)}</div>
            <span class="card-more">View profile ${ui("arrow-up-right", { size: 16 })}</span>
        </a>`);

    const others = `
        <article class="card spot cp-card cp-others reveal" ${stagger(platforms.length)}>
            <div class="cp-top"><span class="cp-logo">${ui("layers", { size: 24 })}</span></div>
            <div>
                <div class="cp-name">Other platforms</div>
                <p style="margin-top:8px">Practice and contests across more judges.</p>
            </div>
            <ul class="chips">${otherPlatforms.map((n) => `<li class="chip">${icon(n.toLowerCase())}${esc(n)}</li>`).join("")}</ul>
        </article>`;
    root.innerHTML = cards.join("") + others;
}

/* ---------- Research lab ---------- */
export function renderResearch() {
    const root = $("#research-root");
    if (!root) return;

    const interests = research.interests.map((r, i) => `
        <article class="card spot interest reveal" ${stagger(i)}>
            <span class="ico-wrap">${ui(r.icon)}</span>
            <div><h3>${esc(r.title)}</h3><p>${esc(r.text)}</p></div>
        </article>`).join("");

    const pipeline = research.pipeline.map((s) => `
        <li class="pipe-step"><span class="pipe-num">${esc(s.step)}</span><div><b>${esc(s.name)}</b><span>${esc(s.note)}</span></div></li>`).join("");

    const linked = research.projectIds.map((id) => projects.find((p) => p.id === id)).filter(Boolean);
    const logLines = linked.map((p) => {
        const href = hasLink(p.github) ? p.github : null;
        const name = href ? `<a href="${href}" ${external}>${esc(p.title)}</a>` : esc(p.title);
        return `<div><span class="ok">✓</span> <span class="k">project</span> <span class="s">${name}</span> <span class="c">// ${esc(p.technologies.join(", "))}</span></div>`;
    }).join("");

    const pubs = research.publications || [];
    const pubLines = pubs.length
        ? pubs.map((p) => `<div><span class="ok">✓</span> <span class="k">paper</span> <span class="s">${hasLink(p.url) ? `<a href="${p.url}" ${external}>${esc(p.title)}</a>` : esc(p.title)}</span> <span class="c">// ${esc(p.venue || "")} ${esc(p.year || "")}</span></div>`).join("")
        : `<div><span class="c">// publications: none yet — on the roadmap</span></div>`;
    const thesisLine = research.thesis
        ? `<div><span class="k">thesis</span> <span class="s">${esc(research.thesis.title)}</span> <span class="c">// ${esc(research.thesis.status || "")}</span></div>` : "";

    root.innerHTML = `
        <div class="interest-list">${interests}</div>
        <div class="lab-panel">
            <article class="card spot reveal" style="--d:100ms">
                <p class="panel-label">Applied ML pipeline · Handwritten text recognition</p>
                <ol class="pipeline">${pipeline}</ol>
            </article>
            <div class="research-log reveal" style="--d:160ms" role="group" aria-label="Research log">
                <div class="log-bar">${ui("terminal", { size: 14 })} research.log</div>
                <div class="log-body">
                    ${logLines}${thesisLine}${pubLines}
                    <div><span class="k">goals</span> = [${research.goals.map((g) => `<span class="s">"${esc(g)}"</span>`).join(", ")}] <span class="caret" aria-hidden="true"></span></div>
                </div>
            </div>
        </div>`;
}

/* ---------- Journey: timeline + achievements ---------- */
export function renderJourney() {
    const tl = $("#timeline");
    if (tl) {
        tl.innerHTML = timeline.map((t, i) => `
            <li class="card spot tl-item ${t.image ? "" : "no-img"} reveal" ${stagger(i, 90)}>
                <div>
                    <p class="tl-type">${esc(t.type)}</p>
                    <h4>${esc(t.title)}</h4>
                    <p class="tl-org">${esc(t.org)}</p>
                    <div class="tl-meta">
                        <span class="chip chip-accent mono">${ui("calendar-days", { size: 14 })}${esc(t.date)}</span>
                        ${t.url ? `<a class="text-link" href="${t.url}" ${external}>${esc(t.cta || "View")} ${ui("arrow-up-right", { size: 15 })}</a>` : ""}
                    </div>
                    ${t.note ? `<p style="margin-top:10px;font-size:.88rem">${esc(t.note)}</p>` : ""}
                </div>
                ${t.image ? `<a class="tl-thumb" href="${t.url}" ${external} aria-label="${esc(t.cta || "View")} — ${esc(t.title)}"><img src="${t.image}" alt="${esc(t.imageAlt || t.title)}" loading="lazy" width="900" height="637"></a>` : ""}
            </li>`).join("");
    }

    const ach = $("#achievements-grid");
    if (ach) {
        ach.innerHTML = achievements.map((a, i) => `
            <article class="card spot ach reveal" ${stagger(i)}>
                <span class="ico-wrap">${ui(a.icon)}</span>
                <div><b>${esc(a.title)}</b><p>${esc(a.text)}</p></div>
            </article>`).join("");
    }
}

/* ---------- Contact ---------- */
export function renderContact() {
    const root = $("#contact-links");
    if (!root) return;
    const rows = [
        { key: "github", label: "GitHub", handle: socials[0].handle, url: socials[0].url },
        { key: "linkedin", label: "LinkedIn", handle: socials[1].handle, url: socials[1].url },
        { key: "facebook", label: "Facebook", handle: socials[2].handle, url: socials[2].url },
        { key: "leetcode", label: "LeetCode", handle: "Bidhan_KN", url: platforms[0].url },
        { key: "codeforces", label: "Codeforces", handle: "-Bidhan-", url: platforms[1].url },
    ];
    root.innerHTML = rows.map((r) => `
        <li><a class="contact-link" href="${r.url}" ${external}>
            <span class="ico-wrap">${icon(r.key)}</span>
            <span><small>${esc(r.label)}</small><b>${esc(r.handle)}</b></span>
            ${ui("arrow-up-right", { size: 18 })}
        </a></li>`).join("");

    const year = document.querySelector("[data-year]");
    if (year) year.textContent = String(new Date().getFullYear());
}

export function renderAll() {
    renderHeroExtras();
    renderOrbit();
    renderAboutStats();
    renderSkills();
    renderCompetitive();
    renderResearch();
    renderJourney();
    renderContact();
}
