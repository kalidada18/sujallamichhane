# Signal — UI/UX Redesign Spec

Date: 2026-09-12 · Status: approved in conversation, pending written-spec review
Direction: **Signal** — security-console instrument-panel identity, pinned by user (impeccable concept roll overridden by pin).

## Problem

Audit verdict (6-agent workflow, `wf_4831128d-048`): the site reads generic/copy-paste/flat because:

1. Token layer is still the shadcn starter — empty `keyframes`/`animation`, no `fontSize` extension, `--input` ≡ `--border`. Downstream: ~70 arbitrary `text-[0.5–0.72rem]` micro-labels, 37 letter-spacing values, 4 reds with undefined roles, 5 radii for one concept, 13 files disagreeing with each other.
2. The default fade-up recipe (`opacity:0, y:20–40, 0.5s, delay=index*0.06–0.1`) is pasted ~30 times — the Tailwind-starter motion signature, and the site's only entrance vocabulary.
3. Zero scroll-linked motion (`useScroll` exists in exactly one file: the 2px progress bar). Nothing responds to the page's primary input.
4. Every ambient depth layer is dialed to invisibility (glow 0.04, dot grid 0.035, rules 0.03) → flat white background plane.
5. Below-fold reveals fire on mount, off-screen → content arrives static.
6. Two pages read as a different site: Tools.tsx (ten-hue rainbow palette), Secret.tsx (owns the only glass recipe).
7. shadcn card reflex everywhere (uniform rounded+border+shadow); active-route and brand period are two unrelated red devices for one meaning.

Keep (from audit): serif-italic accent word + trailing period identity · Skills orbit (the living-component benchmark, `useReducedMotion` reference) · arrow-disc pill CTA (cloned 4× with divergent specs → unify) · architecture diagrams (best assets, currently flat plates) · cool-grey-on-white + red tension in `:root` · ProjectsPage vertical-rule texture (made visible) · dotted-grid utility · Noise grain overlay · NotFound/Secret choreography and voice · rAF hide-on-scroll nav mechanism.

## Constraints (non-negotiable)

- Light theme + red accent + Instrument Serif/Inter/JetBrains Mono — pinned by PRODUCT.md brand commitments.
- Copy and factual claims are product truth: preserve unless user changes them. No-ai-slop applies to any copy we author: concrete, no filler adjectives, no fake stats.
- SEO per-page heads, JSON-LD, sitemap, llms.txt survive untouched. `check-csp.mjs` must PASS every phase.
- Lighthouse: rich motion accepted, delta budget −5 performance points max vs `lighthouse-baseline.json`.
- No new dependencies. framer-motion + Tailwind only. No dark mode, no inline scripts, no scanlines/glow-FX/fake-terminal cosplay.
- CSP: `public/_headers` is live source; Spotify frame already scoped. New embeds need scoped edits.
- Accessibility: every animation consumes `useReducedMotion`; WCAG contrast preserved (hairlines ≥ the current foreground/10 on card; check `text-label` at 0.62rem against muted-foreground ≥ 4.5:1 — bump `--muted-foreground` if it fails).

## S1 · Token layer

`tailwind.config.ts` + `src/index.css`:

- **Color roles:** `--accent` (0 78% 45%) = the only brand red (links, active, period, signal trace). `--ring` merges into accent. `--destructive` keeps own hue, becomes the only negative color (Secret's "access denied" moves to it). New `--hairline: 220 15% 10% / 8%` replaces both border systems (foreground/10 usages + shadcn `--border`); `--border`/`--input` tokens deleted.
- **Type scale:** add `fontSize` extension. `text-label` = JetBrains Mono 0.62rem / tracking 0.24em / uppercase — replaces all arbitrary label values. Display steps `display-1..4` (tracking −0.035em, `leading-none`). Base `h1–h6 { font-semibold }` rule deleted; headings set weight explicitly.
- **Radius law:** two values — sharp (0) for panels/frames/chrome, full for pills/CTAs. All `rounded-lg/xl/2xl` structural usages converted.
- **Elevation:** shadows only signal layer-above-page (nav-open, hover-lifted, lightbox). 2 tokens: `--elev-1`, `--elev-2`. Hairlines delineate structure.
- **Motion tokens:** populate `keyframes`/`animation` (equalizer bars, typed line). `src/lib/motion.ts` exports `easeOutSignal [0.22,1,0.36,1]`, `easeInSignal [0.64,0,0.84,0.44]`, durations `fast 200 / base 500 / slow 900`, `stagger(i) => i * 0.06` capped at 8, variants `rise` (opacity + y:12), `veil` (opacity + blur 6→0), `draw` (scaleX/Y 0→1 from edge).
- **Ambient layer:** delete dead RedGlowBackground blob; dot-grid at coordinated opacity (~0.06) + fixed hairline verticals at 1/6 and 5/6 of container, full height. Static, transform-free, zero perf cost.

## S2 · Component primitives

New `src/components/signal/`:

- `Frame` — corner-tick panel: transparent ground, 1px hairline, 4 L-stroke corner ticks (CSS pseudo-elements or small SVG), optional `label` prop rendering the label plate. Ticks extend 2px outward on group-hover.
- `LabelPlate` — mono `text-label` chip riding the top rule, page-ground knockout behind text.
- `ChannelHeader` — section header: number (`sec 04/07` in `text-label`, right) + heading (left) + rule that `draw`s on first view (`whileInView`, once, margin −15%).
- `LedgerRow` — full-width hairline-separated row: index, mono date, title, stack annotations (no fill pills). Hover: bg lift `--secondary`/40%, index→accent, left-edge accent stroke draws down.
- `SignalButton` — unify the 4 divergent arrow-disc pill clones into one component.
- Link underline: `background-size` wipe from left, CSS only.
- **Nav:** solid page ground + hairline bottom rule (appears on scroll) replaces frosted blur; active route = corner-tick motif, filled red pill deleted.
- **ScrollProgress:** 2px accent-red signal trace + mono percentage readout riding it.
- **Tools.tsx:** ten-hue rainbow → monochrome + red (brand color survives only inside tool logos); filler stat box deleted.

## S3 · Motion & Spotify

- All below-fold mount-animations → `whileInView` + `once` + margin −15%.
- Signature scroll motion, twice only: ① hero parallax (dot grid / portrait / type, 3 rates, ±14px max, one `useScroll`) ② Experience + Education: real drawn rails — accent line draws down the list on scroll, entry index numbers flip to filled as their segment completes (fixes the advertised-but-absent rail).
- **now playing.:** iframe inside `Frame` with `LabelPlate` `now playing — /source spotify`; below: mono caption `starboy · the weeknd · dread out of control (2016)` + 3-bar red CSS equalizer (paused on reduced-motion). `&autoplay=1` removed. Player stays honest — real Spotify playback.

## S4 · Per-page

- **Index:** hero parallax + `veil` on serif-italic name; "What I do" 2×2 grid → numbered ledger list (`/response /forensics /engineering /research`); channel rhythm.
- **About:** photo in `Frame` + `/subject` plate; hobbies chips → mono comma list; now-playing panel (S3).
- **Projects:** expanding ledger rows → diagram `Frame`s; hover pointer-parallax tilt (capped, reduced-motion guard); click → lightbox (lazy-mounted image, `elev-2`). 01-subtitle micro-component kept, re-specced to tokens.
- **Experience / Education:** real rails (S3) + `LedgerRow`s.
- **Skills:** orbit untouched; orphaned chips join ledger language.
- **Contact:** centered starter card → two-col panel; hairline-bottom inputs (console vocabulary, not boxes); info rows right; confetti/rocket success → 400ms typed console line `$ msg sent → …` (CSS keyframe).
- **Secret / NotFound:** token re-spec only; best-existing voice preserved; NotFound `/k /work /stack /reach` rule-endpoints become the site-wide channel-rule pattern; Footer added back where absent only if trivial.
- **Footer:** token re-spec; CTF data-attribute fragment untouched.

## Build order

Six phases, one commit each: **①** tokens + motion.ts + signal primitives · **②** chrome (nav/progress/footer/ambient) · **③** home + about (incl. Spotify panel) · **④** projects + experience + education + skills · **⑤** tools + contact + 404/secret · **⑥** QA.

## Verification

- End of ③ and ⑥: `npm run build`; `check:csp` (Edge via `CHROME_PATH`) must PASS all 10 routes.
- Lighthouse vs baseline, −5 budget, desktop+mobile.
- Screenshot round (puppeteer exists): 1440 + 390, all touched routes, entrance-motion settled before capture.
- `impeccable detect --json` on changed targets once at finish; mechanical findings fixed, rest to finish-reviewer.
- Impeccable finish-reviewer (fresh context, screenshots + this spec + direction contract) → act on disposition; then impeccable-documenter writes DESIGN.md + `.impeccable/design.json` from the built world.

## Direction contract (site-wide surface brief)

THESIS: The visitor is reading a security console, not a portfolio template — every element is a named instrument with a plate, a rule, and a reading. Refuses the centered-hero + card-grid arrangement the category always ships.
OWN-WORLD: Cool near-black on white, one committed red for signal only; hairline frames with corner ticks, mono label plates, ledger rows, drawn rules; sharp corners for structure, full for actions; dot-grid + vertical rules ambient.
STORY: A SOC lead scans numbered channels, opens a project, reads the actual architecture diagram at full scale, and believes the operator ships real defenses; the recruiter's fast path (ledger summaries) and the engineer's deep path (diagram lightboxes) coexist.
FIRST VIEWPORT: Asymmetric hero — name at display-1 left with serif-italic "lamichhane." and accent period; portrait in corner-tick `Frame` right at scroll-parallax rate 2; below, /role /cert /based /focus readout row in `text-label`; the signal trace at top already counting.
FORM: Direction A "Signal", user-pinned; seed roll overridden by pin (recorded: no `concept-seed` run — user choice in chat outranks the dice; canon exit offered, declined implicitly by selecting A).
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.
