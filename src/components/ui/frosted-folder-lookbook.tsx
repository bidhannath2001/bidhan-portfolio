import * as React from "react"

export type FolderSheet = {
  /** Portrait photo or screenshot. */
  image: string
  alt?: string
  /** Small caps label, e.g. "Screen 01". */
  code?: string
  title: string
  detail?: string
}

export type FrostedFolderLookbookProps = {
  /** Cover title, set in spaced capitals. */
  title?: string
  subtitle?: string
  /** Third cover line, e.g. a platform and year. */
  line?: string
  /** Small line at the bottom-left of the cover. */
  footer?: string
  /** Liquid chrome wordmark at the bottom-right of the cover. Keep it short. */
  wordmark?: string
  /** The sheets inside; the first four are used. */
  sheets?: FolderSheet[]
  openLabel?: string
  closeLabel?: string
  /** Plastic colour matching the project brand. */
  tint?: string
  /** Deep base shadow colour mixed with tint. */
  baseColor?: string
  /** Sheet paper colour. */
  paper?: string
  /** Image frame background colour behind contained screenshots. */
  photoBg?: string
  /** Object fit mode for sheet images ("cover" for artwork, "contain" for mobile UI screenshots). */
  imageFit?: "cover" | "contain"
  /** Stage background colour. */
  background?: string
  /** Controlled open state. */
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  height?: string
  className?: string
}

const ASPECT = 0.75
const SPINE = 0.07
const HINT_H = 26
const PRINT_RATIO = 1.36
const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v)

/* Blank cream pages tucked neatly inside the hardcover boards (never protruding past cover edges). */
const PAPER = [
  { dx: 0.034, dy: 0.0, w: 0.9, h: 0.944, r: 0 },
  { dx: 0.04, dy: 0.002, w: 0.905, h: 0.94, r: 0.12 },
  { dx: 0.03, dy: 0.0, w: 0.89, h: 0.936, r: -0.08 },
]

/* The prints on top of them: sideways offset (of the folder width) and angle of each in the stack. */
const STACK = [
  { dx: -0.02, r: -2.2 },
  { dx: 0.025, r: 1.4 },
  { dx: -0.01, r: -0.8 },
  { dx: 0.015, r: 0.6 },
]

const SPREAD_R = [-2.6, 1.5, -1.3, 2.4]

function layoutFor(W: number, H: number, n: number) {
  const compact = W < 700
  const g = compact ? 16 : W < 1100 ? 32 : 44
  const vp = compact ? 18 : 24
  const cy = (H - vp - HINT_H) / 2
  const areaH = cy * 2 - vp * 2
  const fh = Math.max(
    120,
    Math.round(
      compact
        ? Math.min(areaH / 1.14, (W - g * 2) / 1.1 / ASPECT)
        : Math.min(areaH / 1.12, H * 0.76, (W / 2 - g) / 1.23 / ASPECT),
    ),
  )
  const fw = Math.round(fh * ASPECT)
  const closed = { x: W / 2 - fw / 2, y: cy - fh / 2 }
  const cols = compact ? 2 : Math.max(1, n)
  const rows = Math.ceil(Math.max(1, n) / cols)
  const gap = Math.max(12, Math.round(fw * 0.07))
  const turn = Math.sin(((compact ? 1.5 : 2.6) * Math.PI) / 180) * (PRINT_RATIO / 2)
  const pw = Math.floor(
    Math.min(
      (W - g * 2 - gap * (cols - 1)) / (cols + turn * 2),
      compact ? fw * 0.68 : fw * 0.78,
      compact ? (fh * 1.1 - gap * (rows - 1)) / rows / PRINT_RATIO : (areaH / PRINT_RATIO) * 0.94,
    ),
  )
  const ph = Math.round(pw * PRINT_RATIO)
  const cards = []
  for (let i = 0; i < n; i++) {
    const c = i % cols
    const r = Math.floor(i / cols)
    const inRow = Math.min(cols, n - r * cols)
    cards.push({
      x: W / 2 + (c - (inRow - 1) / 2) * (pw + gap),
      y: cy + (r - (rows - 1) / 2) * (ph + gap),
      r: compact ? SPREAD_R[i % 4] * 0.5 : SPREAD_R[i % 4],
    })
  }
  const bcW = fw * (compact ? 0.24 : 0.27)
  const jaw = { x: closed.x + fw - (bcW * 8) / 120, y: closed.y + fh * 0.415 }
  const hintTop = H - vp - HINT_H
  const rest = compact
    ? { x: W / 2 + fw * 0.3, y: closed.y + fh + (hintTop - closed.y - fh) * 0.52, r: -16 }
    : { x: jaw.x + fw * 0.43 + bcW * 0.92, y: closed.y + fh * 0.95, r: 18 }
  const via = compact
    ? { x: jaw.x + bcW * 0.55, y: jaw.y + (rest.y - jaw.y) * 0.35 }
    : { x: jaw.x + (rest.x - jaw.x) * 0.85, y: jaw.y }
  return { W, H, compact, g, vp, cy, fw, fh, closed, pw, ph, gap, cards, n, bcW, jaw, rest, via }
}

type Layout = ReturnType<typeof layoutFor>
type Motion = { cover: number; vc: number; clip: number; vk: number; prints: number[]; vp: number[] }

function restState(n: number, open: boolean): Motion {
  const v = open ? 1 : 0
  return {
    cover: v,
    vc: 0,
    clip: v,
    vk: 0,
    prints: Array.from({ length: n }, () => v),
    vp: Array.from({ length: n }, () => 0),
  }
}

function step(S: Motion, open: boolean, ms: number) {
  const n = S.prints.length
  let left = Math.min(ms, 100) / 1000
  while (left > 1e-6) {
    const dt = Math.min(left, 0.008)
    left -= dt
    const clipTo = open || S.cover > 0.02 ? 1 : 0
    S.vk += ((clipTo - S.clip) * 140 - S.vk * 23) * dt
    S.clip += S.vk * dt
    let home = true
    for (let i = 0; i < n; i++) if (S.prints[i] > 0.05) home = false
    const coverTo = open ? 1.0 : home ? 0.0 : 1.0
    S.vc += ((coverTo - S.cover) * 28 - S.vc * 8.6) * dt
    S.cover += S.vc * dt
    if (S.cover > 1) {
      S.cover = 1
      S.vc = 0
    } else if (S.cover < 0) {
      S.cover = 0
      S.vc = 0
    }
    for (let i = 0; i < n; i++) {
      const p = S.prints[i]
      const to = open
        ? (S.cover > 0.48 && (i === n - 1 || S.prints[i + 1] > 0.16)) || p > 0.02
          ? 1
          : 0
        : i === 0 || S.prints[i - 1] < 0.85 || p < 0.98
          ? 0
          : 1
      S.vp[i] += ((to - p) * 105 - S.vp[i] * 18.5) * dt
      S.prints[i] = p + S.vp[i] * dt
    }
  }
  const goal = open ? 1 : 0
  let still =
    Math.abs(S.clip - goal) < 0.002 &&
    Math.abs(S.vk) < 0.02 &&
    Math.abs(S.cover - goal) < 0.002 &&
    Math.abs(S.vc) < 0.015
  for (let i = 0; i < n; i++) {
    if (Math.abs(S.prints[i] - goal) > 0.002 || Math.abs(S.vp[i]) > 0.02) still = false
  }
  if (still) {
    S.clip = goal
    S.vk = 0
    S.cover = goal
    S.vc = 0
    for (let i = 0; i < n; i++) {
      S.prints[i] = goal
      S.vp[i] = 0
    }
  }
  return still
}

function pose(L: Layout, S: Motion, lift: number) {
  const angle = clamp01(S.cover) * 180
  const cos = Math.cos((angle * Math.PI) / 180)
  const leftEdge = L.compact ? 0 : Math.min(0, SPINE * L.fw + (1 - SPINE) * L.fw * cos)
  const bx = L.W / 2 - (leftEdge + L.fw) / 2
  const by = L.closed.y
  const prints = []
  for (let i = 0; i < L.n; i++) {
    const k = STACK[i % 4]
    const p = S.prints[i]
    const pc = clamp01(p)
    const hx = bx + L.fw * (0.535 + k.dx)
    const hy =
      by +
      L.fh * (0.04 + i * 0.012) +
      L.ph / 2 -
      lift * (1 - clamp01(S.cover * 6)) * (0.06 + 0.012 * i) * L.fh
    const c = L.cards[i]
    const swing = Math.max(-5, Math.min(5, S.vp[i] * 1.5)) * (c.x < hx ? 1 : -1)
    prints.push({
      x: hx + (c.x - hx) * p,
      y: hy + (c.y - hy) * p,
      r: k.r + (c.r - k.r) * p + swing * Math.sin(pc * Math.PI),
      p,
    })
  }
  const u = Math.max(0, Math.min(1.02, S.clip))
  const jx = (1 - u) * (1 - u) * L.jaw.x + 2 * (1 - u) * u * L.via.x + u * u * L.rest.x
  const jy = (1 - u) * (1 - u) * L.jaw.y + 2 * (1 - u) * u * L.via.y + u * u * L.rest.y
  return {
    bx,
    by,
    angle,
    front: angle < 90,
    flash: Math.sin((angle * Math.PI) / 180) * 0.2,
    clip: { x: jx, y: jy, r: L.rest.r * u },
    prints,
  }
}

const NOISE =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .55 0'/></filter><rect width='160' height='160' filter='url(%23n)'/></svg>\")"

const CSS =
  ".ffl-root{position:relative;overflow:hidden;width:100%;background:var(--ffl-bg);color:#f3ede6;font-family:ui-sans-serif,system-ui,-apple-system,'Helvetica Neue',Arial,sans-serif;-webkit-font-smoothing:antialiased;isolation:isolate;transition:height .48s cubic-bezier(.22,1,.36,1)}" +
  ".ffl-root.ffl-open{cursor:pointer}" +
  ".ffl-root img{max-width:none}" +
  ".ffl-glow{position:absolute;inset:0;pointer-events:none;background:radial-gradient(50% 42% at 50% 50%,color-mix(in srgb,var(--ffl-tint) 16%,transparent),transparent 72%),radial-gradient(46% 18% at 50% 86%,rgba(0,0,0,.55),transparent 76%)}" +
  ".ffl-rig{position:absolute;inset:0;perspective:2100px}" +
  ".ffl-shell{position:absolute;left:0;top:0;perspective:2600px;cursor:pointer;-webkit-tap-highlight-color:transparent}" +
  /* Hardcover back board + thick layered cream page block on right & bottom */
  ".ffl-back{position:absolute;inset:0;z-index:1;border-radius:3px 7px 7px 3px;" +
  "background:" +
  "repeating-linear-gradient(0deg,rgba(255,255,255,.018) 0 1px,transparent 1px 3px)," +
  "linear-gradient(165deg,color-mix(in srgb,var(--ffl-tint) 22%,#1d1814) 0%,color-mix(in srgb,var(--ffl-tint) 12%,#14100d) 65%,#0e0b09 100%);" +
  "box-shadow:" +
  "inset 0 1px 0 rgba(255,248,236,.16)," +
  "inset 0 0 0 1px rgba(0,0,0,.5)," +
  "2px 0 0 0 #d5cbba," +
  "4px 0.5px 0 0 #f4eee4," +
  "6px 1px 0 0 #cec2b0," +
  "8px 1.5px 0 0 #f1eae0," +
  "10px 2px 0 0 #c7bba7," +
  "0 3px 0 -1px #d9cfc0," +
  "2px 5px 0 -2px #efe8dc," +
  "6px 34px 60px -18px rgba(0,0,0,.88)," +
  "0 16px 26px -12px rgba(0,0,0,.65)}" +
  /* Ribbon bookmark peeking out of the bottom page block */
  ".ffl-ribbon{position:absolute;z-index:0;left:70%;top:calc(100% - 2px);width:12px;height:26px;pointer-events:none;" +
  "background:linear-gradient(90deg,color-mix(in srgb,var(--ffl-tint) 65%,#000) 0%,var(--ffl-tint) 42%,color-mix(in srgb,var(--ffl-tint) 82%,#fff) 54%,color-mix(in srgb,var(--ffl-tint) 68%,#000) 100%);" +
  "clip-path:polygon(0 0,100% 0,100% 100%,50% 76%,0 100%);" +
  "filter:drop-shadow(0 6px 6px rgba(0,0,0,.55));transition:opacity .35s ease}" +
  ".ffl-open .ffl-ribbon{opacity:.35}" +
  ".ffl-paper{position:absolute;z-index:1;border-radius:1px;background:linear-gradient(90deg,#ddd4c6 0%,#f8f4ed 8%,#fcfaf6 94%,#e6ddd0 100%);box-shadow:0 0 0 1px rgba(20,16,12,.12),1px 2px 10px -4px rgba(0,0,0,.38)}" +
  ".ffl-ruled:after{content:'';position:absolute;inset:9% 11% 12%;background:repeating-linear-gradient(180deg,transparent 0 3.2%,rgba(42,33,26,.09) 3.2% 3.5%)}" +
  ".ffl-sheet{position:absolute;left:0;top:0;z-index:2;cursor:pointer}" +
  ".ffl-in{position:absolute;inset:0;display:flex;flex-direction:column;padding:var(--ffl-m);background:linear-gradient(165deg,#fdfaf5 0%,#f2ece2 100%);border-radius:3px;box-shadow:inset 0 1px 0 #fff,0 0 0 1px rgba(20,16,12,.18),0 18px 34px -12px rgba(0,0,0,.7);transition:transform .4s cubic-bezier(.22,1,.36,1),box-shadow .4s cubic-bezier(.22,1,.36,1)}" +
  ".ffl-photo{position:relative;flex:1 1 0;min-height:0;overflow:hidden;border-radius:2px;background:var(--ffl-photo-bg);box-shadow:inset 0 0 0 1px rgba(20,16,12,.08)}" +
  ".ffl-photo img{position:absolute;inset:0;width:100%;height:100%;object-fit:var(--ffl-fit);display:block}" +
  ".ffl-cap{flex:none;display:grid;grid-template-columns:1fr auto;column-gap:8px;row-gap:3px;align-items:baseline;padding-top:var(--ffl-m);color:#17130f;font-size:var(--ffl-c);line-height:1.25}" +
  ".ffl-name{font-weight:600;letter-spacing:-.005em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}" +
  ".ffl-code{font-size:.76em;letter-spacing:.14em;text-transform:uppercase;color:#665c52;white-space:nowrap}" +
  ".ffl-det{grid-column:1 / -1;font-size:.84em;color:#665c52;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}" +
  ".ffl-open .ffl-sheet:hover .ffl-in{transform:translateY(-10px) scale(1.03);box-shadow:inset 0 1px 0 #fff,0 0 0 1px rgba(20,16,12,.16),0 30px 52px -14px rgba(0,0,0,.78)}" +
  /* Realistic matte cloth/buckram hardcover front board — zero plastic blur */
  ".ffl-cover{position:absolute;z-index:3;top:0;bottom:0;right:0;border-radius:2px 7px 7px 2px;" +
  "background:" +
  "repeating-linear-gradient(0deg,rgba(255,250,242,.024) 0 1px,transparent 1px 3px)," +
  "repeating-linear-gradient(90deg,rgba(0,0,0,.09) 0 1px,transparent 1px 3px)," +
  "linear-gradient(90deg,rgba(0,0,0,.48) 0%,rgba(255,250,242,.12) 2.5%,rgba(0,0,0,.38) 5.5%,rgba(255,250,242,.06) 8%,transparent 13%,transparent 94%,rgba(255,250,242,.08) 98.5%,rgba(0,0,0,.32) 100%)," +
  "linear-gradient(155deg,#241c17 0%,#1c1612 46%,#15100d 100%);" +
  "box-shadow:inset 0 1px 0 rgba(255,248,236,.18),inset 0 -1px 0 rgba(0,0,0,.62),inset -1px 0 0 rgba(255,248,236,.14),inset 0 0 42px color-mix(in srgb,var(--ffl-tint) 16%,transparent)}" +
  ".ffl-cover:before{content:'';position:absolute;inset:0;border-radius:inherit;background-image:NOISE_URL;opacity:.22;mix-blend-mode:overlay;pointer-events:none}" +
  /* Subtle gold/brand-foil embossed double-rule border frame */
  ".ffl-cover:after{content:'';position:absolute;left:11%;right:9%;top:7.5%;bottom:7.5%;border-radius:2px;" +
  "border:1px solid color-mix(in srgb,var(--ffl-tint) 58%,#d6c6af);" +
  "box-shadow:inset 0 0 0 3px transparent,inset 0 0 0 4px rgba(214,198,175,.18);opacity:.62;pointer-events:none}" +
  ".ffl-sheen{position:absolute;inset:0;border-radius:inherit;pointer-events:none;background:linear-gradient(108deg,transparent 18%,rgba(255,250,242,calc(var(--ffl-fl) + .05)) 48%,rgba(255,250,242,.01) 60%,transparent 78%),radial-gradient(64% 50% at var(--ffl-lx) var(--ffl-ly),rgba(255,248,236,.09),rgba(255,250,242,.02) 48%,transparent 72%)}" +
  ".ffl-face{position:absolute;inset:0}" +
  /* Horizontal foil divider rule beneath title & tools */
  ".ffl-face:after{content:'';position:absolute;left:22%;right:20%;bottom:24%;height:1px;background:linear-gradient(90deg,transparent,color-mix(in srgb,var(--ffl-tint) 65%,#d6c6af),transparent);opacity:.65;pointer-events:none}" +
  ".ffl-band{position:absolute;top:14%;left:42%;width:20%;height:3px;border-radius:999px;background:linear-gradient(90deg,transparent,color-mix(in srgb,var(--ffl-tint) 75%,#d6c6af),transparent);opacity:.85}" +
  ".ffl-head{position:absolute;left:18%;right:16%;top:32%;display:grid;row-gap:1em;text-align:center;text-transform:uppercase;font-size:var(--ffl-s);letter-spacing:.15em;line-height:1.45;color:rgba(232,221,204,.84)}" +
  ".ffl-title{margin:0;font-family:Georgia,'Times New Roman',serif;font-size:var(--ffl-t);font-weight:700;letter-spacing:.08em;line-height:1.25;color:#f5ede0;text-shadow:0 1px 0 rgba(0,0,0,.78),0 -1px 0 rgba(255,248,236,.08);overflow-wrap:break-word}" +
  ".ffl-head p{margin:0;text-shadow:0 1px 2px rgba(0,0,0,.55);overflow-wrap:break-word;font-size:.94em}" +
  /* Authentic sewn cloth spine with 3 raised binding bands */
  ".ffl-spine{position:absolute;z-index:4;left:0;top:0;bottom:0;border-radius:4px 0 0 4px;pointer-events:none;" +
  "background:" +
  "linear-gradient(180deg,transparent 14%,rgba(214,198,175,.34) 14.8%,rgba(0,0,0,.45) 16%,transparent 16.8%,transparent 48%,rgba(214,198,175,.34) 48.8%,rgba(0,0,0,.45) 50%,transparent 50.8%,transparent 82%,rgba(214,198,175,.34) 82.8%,rgba(0,0,0,.45) 84%,transparent 84.8%)," +
  "linear-gradient(90deg,color-mix(in srgb,var(--ffl-tint) 30%,#14100d) 0%,color-mix(in srgb,var(--ffl-tint) 48%,#221b16) 28%,color-mix(in srgb,var(--ffl-tint) 26%,#110d0a) 68%,#090705 100%);" +
  "box-shadow:inset 1px 0 0 rgba(255,248,236,.28),inset -2px 0 4px rgba(0,0,0,.62),-8px 0 22px -10px rgba(0,0,0,.72)}" +
  ".ffl-hint{position:absolute;left:0;right:0;margin:0 auto;width:max-content;display:flex;align-items:center;gap:.8em;padding:0 14px;border:0;background:none;cursor:pointer;color:rgba(240,233,221,.82);font:inherit;font-size:10px;line-height:1;letter-spacing:.26em;text-transform:uppercase;border-radius:999px;transition:color .25s ease,transform .25s ease}" +
  ".ffl-hint:hover{color:#fffdf9;transform:translateY(-1px)}" +
  ".ffl-hint:focus-visible{outline:1px solid color-mix(in srgb,var(--ffl-tint) 80%,#fff);outline-offset:2px}" +
  ".ffl-hint i{display:block;width:6px;height:6px;border-radius:50%;background:var(--ffl-tint);box-shadow:0 0 10px var(--ffl-tint)}" +
  "@media (prefers-reduced-motion:reduce){.ffl-in,.ffl-hint,.ffl-root,.ffl-ribbon{transition:none}.ffl-open .ffl-sheet:hover .ffl-in{transform:none}}"

const STYLE = CSS.replace("NOISE_URL", NOISE)

export function FrostedFolderLookbook({
  title = "Project",
  subtitle = "",
  line = "",
  sheets = [],
  openLabel = "Open book",
  closeLabel = "Close book",
  tint = "#f97316",
  baseColor = "#14100d",
  paper = "#f5f1ea",
  photoBg = "#1b1612",
  imageFit = "cover",
  background = "transparent",
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  height = "460px",
  className,
}: FrostedFolderLookbookProps) {
  const list = React.useMemo(() => sheets.slice(0, 4), [sheets])
  const n = list.length
  const initialOpen = controlledOpen ?? defaultOpen
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(defaultOpen)
  const open = controlledOpen ?? uncontrolledOpen
  const [L, setL] = React.useState<Layout | null>(null)

  const rootRef = React.useRef<HTMLDivElement | null>(null)
  const shellRef = React.useRef<HTMLDivElement | null>(null)
  const coverRef = React.useRef<HTMLDivElement | null>(null)
  const faceRef = React.useRef<HTMLDivElement | null>(null)
  const sheetRefs = React.useRef<(HTMLDivElement | null)[]>([])
  const m = React.useRef({
    L: null as Layout | null,
    S: restState(n, initialOpen),
    open: initialOpen,
    raf: 0,
    last: 0,
    reduced: false,
    mx: 0,
    my: 0,
    tx: 0,
    ty: 0,
    vx: 0,
    vy: 0,
    hover: 0,
    lift: 0,
    vl: 0,
  })

  const paint = React.useCallback(() => {
    const s = m.current
    const lay = s.L
    const shell = shellRef.current
    const cover = coverRef.current
    if (!lay || !shell || !cover) return
    const P = pose(lay, s.S, s.lift)
    const amp = 10 - 7.5 * (P.angle / 180)
    shell.style.transformOrigin =
      (lay.W / 2 - P.bx).toFixed(1) + "px " + (lay.cy - P.by).toFixed(1) + "px"
    shell.style.transform =
      "translate3d(" +
      P.bx.toFixed(2) +
      "px," +
      P.by.toFixed(2) +
      "px,0) rotateX(" +
      (-s.ty * amp).toFixed(3) +
      "deg) rotateY(" +
      (s.tx * amp).toFixed(3) +
      "deg)"
    shell.style.setProperty("--ffl-lx", (50 + s.tx * 40).toFixed(1) + "%")
    shell.style.setProperty("--ffl-ly", (38 + s.ty * 34).toFixed(1) + "%")
    shell.style.setProperty("--ffl-fl", P.flash.toFixed(3))
    cover.style.transform = "rotateY(" + (-P.angle).toFixed(2) + "deg)"
    if (faceRef.current) faceRef.current.style.opacity = P.front ? "1" : "0"
    for (let i = 0; i < P.prints.length; i++) {
      const el = sheetRefs.current[i]
      if (!el) continue
      const q = P.prints[i]
      const deep = (1 - Math.max(0, Math.min(1, q.p))) * lay.fw * 0.007 * (1 + i * 0.2)
      el.style.transform =
        "translate3d(" +
        (q.x - lay.pw / 2 - P.bx - s.tx * deep).toFixed(2) +
        "px," +
        (q.y - lay.ph / 2 - P.by - s.ty * deep).toFixed(2) +
        "px,0) rotate(" +
        q.r.toFixed(3) +
        "deg)"
      el.style.zIndex = P.front ? "2" : "6"
      el.style.opacity = P.angle < 4 ? "0" : "1"
    }
  }, [])

  const kick = React.useCallback(() => {
    const s = m.current
    if (s.raf) return
    s.last = 0
    const tick = () => {
      const now = performance.now()
      const dt = s.last ? Math.min(100, now - s.last) : 16
      s.last = now
      let still = true
      if (s.reduced) {
        s.S = restState(s.S.prints.length, s.open)
        s.tx = s.ty = s.vx = s.vy = s.lift = s.vl = 0
      } else {
        still = step(s.S, s.open, dt)
        let left = dt / 1000
        while (left > 1e-6) {
          const h = Math.min(left, 0.008)
          left -= h
          s.vx += ((s.mx - s.tx) * 70 - s.vx * 11.5) * h
          s.tx += s.vx * h
          s.vy += ((s.my - s.ty) * 70 - s.vy * 11.5) * h
          s.ty += s.vy * h
          s.vl += ((s.hover - s.lift) * 150 - s.vl * 14) * h
          s.lift += s.vl * h
        }
        if (
          Math.abs(s.mx - s.tx) > 0.002 ||
          Math.abs(s.my - s.ty) > 0.002 ||
          Math.abs(s.vx) > 0.01 ||
          Math.abs(s.vy) > 0.01
        ) {
          still = false
        }
        if (Math.abs(s.hover - s.lift) > 0.003 || Math.abs(s.vl) > 0.01) still = false
      }
      paint()
      s.raf = still ? 0 : requestAnimationFrame(tick)
    }
    s.raf = requestAnimationFrame(tick)
  }, [paint])

  React.useEffect(() => {
    if (controlledOpen === undefined) return
    if (m.current.open !== controlledOpen) {
      m.current.open = controlledOpen
      if (controlledOpen) m.current.hover = 0
      kick()
    }
  }, [controlledOpen, kick])

  React.useEffect(() => {
    const el = rootRef.current
    if (!el) return
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    m.current.reduced = mq.matches
    const onMq = () => {
      m.current.reduced = mq.matches
      kick()
    }
    mq.addEventListener("change", onMq)
    const ro = new ResizeObserver((entries) => {
      const r = entries[0].contentRect
      if (r.width < 10 || r.height < 10) return
      const lay = layoutFor(r.width, r.height, n)
      m.current.L = lay
      if (m.current.S.prints.length !== n) m.current.S = restState(n, m.current.open)
      setL(lay)
    })
    ro.observe(el)
    return () => {
      ro.disconnect()
      mq.removeEventListener("change", onMq)
      cancelAnimationFrame(m.current.raf)
      m.current.raf = 0
    }
  }, [n, kick])

  React.useLayoutEffect(() => {
    paint()
  }, [L, paint])

  const toggle = React.useCallback(
    (next?: boolean) => {
      const s = m.current
      const to = next === undefined ? !s.open : next
      if (to === s.open) return
      s.open = to
      if (to) s.hover = 0
      if (controlledOpen === undefined) setUncontrolledOpen(to)
      if (onOpenChange) onOpenChange(to)
      kick()
    },
    [controlledOpen, kick, onOpenChange],
  )

  React.useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") toggle(false)
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [open, toggle])

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = m.current
    if (e.pointerType !== "mouse" || s.reduced) return
    const r = e.currentTarget.getBoundingClientRect()
    s.mx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1))
    s.my = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1))
    kick()
  }
  const onPointerLeave = () => {
    const s = m.current
    s.mx = s.my = 0
    s.hover = 0
    kick()
  }
  const onHover = (v: number) => (e: React.PointerEvent) => {
    const s = m.current
    if (e.pointerType !== "mouse" || s.reduced) return
    s.hover = s.open ? 0 : v
    kick()
  }

  const fw = L ? L.fw : 0
  const fh = L ? L.fh : 0
  const pw = L ? L.pw : 0
  const vars = {
    "--ffl-bg": background,
    "--ffl-tint": tint,
    "--ffl-base": baseColor,
    "--ffl-paper": paper,
    "--ffl-photo-bg": photoBg,
    "--ffl-fit": imageFit,
    "--ffl-t": (L ? Math.max(12, Math.min(20, fw * 0.068)) : 15).toFixed(2) + "px",
    "--ffl-s": (L ? Math.max(7.5, Math.min(10.5, fw * 0.03)) : 8.5).toFixed(2) + "px",
    "--ffl-c": (L ? Math.max(9.5, Math.min(12.5, pw * 0.056)) : 11).toFixed(2) + "px",
    "--ffl-m": (L ? Math.max(6, Math.round(pw * 0.045)) : 8) + "px",
    "--ffl-lx": "50%",
    "--ffl-ly": "38%",
    "--ffl-fl": "0",
  } as React.CSSProperties

  return (
    <div
      ref={rootRef}
      data-open={open ? "true" : "false"}
      className={"ffl-root" + (open ? " ffl-open" : "") + (className ? " " + className : "")}
      style={{ ...vars, height, minHeight: height }}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      onClick={() => {
        if (m.current.open) toggle(false)
      }}
    >
      <style dangerouslySetInnerHTML={{ __html: STYLE }} />
      <div className="ffl-glow" aria-hidden="true" />
      <div className="ffl-rig" style={{ visibility: L ? "visible" : "hidden" }}>
        <div
          ref={shellRef}
          className="ffl-shell"
          style={{ width: fw, height: fh }}
          onClick={(e) => {
            e.stopPropagation()
            toggle()
          }}
          onPointerEnter={onHover(1)}
          onPointerLeave={onHover(0)}
        >
          <div className="ffl-back" aria-hidden="true" />
          <div className="ffl-ribbon" aria-hidden="true" />
          {PAPER.map((k, i) => (
            <div
              key={i}
              className={"ffl-paper" + (i === PAPER.length - 1 ? " ffl-ruled" : "")}
              aria-hidden="true"
              style={{
                left: ((0.5 + k.dx - k.w / 2) * 100).toFixed(2) + "%",
                top: ((0.5 + k.dy - k.h / 2) * 100).toFixed(2) + "%",
                width: (k.w * 100).toFixed(2) + "%",
                height: (k.h * 100).toFixed(2) + "%",
                transform: "rotate(" + k.r + "deg)",
              }}
            />
          ))}
          {list.map((sh, i) => (
            <div
              key={sh.image + i}
              ref={(el) => {
                sheetRefs.current[i] = el
              }}
              className="ffl-sheet"
              style={{ width: pw, height: L ? L.ph : 0 }}
              role="group"
              aria-label={(sh.code ? sh.code + ": " : "") + sh.title}
              aria-hidden={!open}
            >
              <div className="ffl-in">
                <div className="ffl-photo">
                  <img loading="lazy"
                    src={sh.image}
                    alt={sh.alt || sh.title}
                    decoding="async"
                    draggable={false}
                    style={{ maxWidth: "none" }}
                  />
                </div>
                <div className="ffl-cap">
                  <span className="ffl-name">{sh.title}</span>
                  {sh.code ? <span className="ffl-code">{sh.code}</span> : <span />}
                  {sh.detail ? <span className="ffl-det">{sh.detail}</span> : null}
                </div>
              </div>
            </div>
          ))}
          <div ref={coverRef} className="ffl-cover" style={{ left: SPINE * 100 + "%", transformOrigin: "0 50%" }}>
            <div className="ffl-sheen" aria-hidden="true" />
            <div ref={faceRef} className="ffl-face">
              <div className="ffl-band" aria-hidden="true" />
              <div className="ffl-head">
                <h3 className="ffl-title">{title}</h3>
                {subtitle ? <p>{subtitle}</p> : null}
                {line ? <p>{line}</p> : null}
              </div>
            </div>
          </div>
          <div className="ffl-spine" style={{ width: SPINE * 100 + "%" }} aria-hidden="true" />
        </div>
      </div>
      <button
        type="button"
        className="ffl-hint"
        style={{ bottom: L ? L.vp : 18, height: HINT_H }}
        aria-expanded={open}
        onClick={(e) => {
          e.stopPropagation()
          toggle()
        }}
      >
        <i aria-hidden="true" />
        {open ? closeLabel : openLabel}
      </button>
    </div>
  )
}

export default FrostedFolderLookbook
