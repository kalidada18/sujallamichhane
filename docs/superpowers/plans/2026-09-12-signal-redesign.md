# Signal Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the shadcn-starter token/component layer with the "Signal" security-console design system — tokens, primitives, chrome, then every page re-composed onto them.

**Architecture:** Six phases as one commit each: ① tokens + motion module + `signal/` primitives → ② chrome (nav, progress, footer, ambient layer) → ③ home + about (incl. Spotify panel) → ④ projects/experience/education/skills → ⑤ tools/contact/404/secret → ⑥ QA + detector + finish review. All new components live in `src/components/signal/`; pages consume primitives instead of hand-eyeballed classes.

**Tech Stack:** React 18 + Vite + TypeScript + Tailwind 3 + framer-motion 12. No new dependencies (global constraint).

**Spec:** `docs/superpowers/specs/2026-09-12-signal-redesign-design.md` — read it alongside every task; it carries the audit evidence and the direction contract.

## Global Constraints

- Light theme + red accent + Instrument Serif/Inter/Inter Tight/JetBrains Mono, locked. No dark mode, no inline scripts.
- Copy and factual claims preserved verbatim unless the spec names a deletion (Tools stat box, Contact confetti).
- SEOHead/JSON-LD/sitemap/llms.txt untouched on every route. `node scripts/check-csp.mjs` must PASS (10 routes) at end of Tasks 2, 8, 13, 16. Run it with the preview server up and Edge: `npx vite preview --port 4188 &` then `CHROME_PATH="/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" node scripts/check-csp.mjs`.
- Every framer-motion animation honors `useReducedMotion` (reference impl: `src/components/Skills.tsx` orbit).
- Lighthouse performance delta budget: −5 vs `lighthouse-baseline.json`, checked in Task 16.
- Test cycle per task (no unit runner exists): `npx tsc -b --force` clean, `npm run build` clean, plus the grep gates given in the task. A gate that passes means the command exits 0; write the command exactly as given.
- Commit message style: `feat(signal): …` / `refactor(signal): …`, one commit per task.

---

## Phase ① — Tokens, motion module, primitives

### Task 1: Token layer (`index.css` + `tailwind.config.ts`)

**Files:**
- Modify: `src/index.css:51-69` (`:root`), `:79-81` (focus ring), `:110-124` (glass block — delete)
- Modify: `tailwind.config.ts:19-57`
- Create: `src/lib/motion.ts`

**Interfaces:**
- Produces: Tailwind utilities `text-label`, `text-display-1..4`, `bg-hairline`/`border-hairline`, shadow tokens `elev-1`/`elev-2`; CSS custom props `--hairline`, `--rule`; `motion.ts` exports `easeOutSignal`, `easeInSignal`, `D`, `stagger`, `rise`, `veil`, `draw` used by every later task.

- [ ] **Step 1: Replace `:root` in `src/index.css`** (lines 51-69) with exactly:

```css
:root {
  --background: 0 0% 99%;
  --foreground: 220 20% 10%;
  --card: 0 0% 100%;
  --primary: 220 20% 10%;
  --primary-foreground: 0 0% 99%;
  --secondary: 220 14% 96%;
  --secondary-foreground: 220 20% 10%;
  --muted: 220 14% 96%;
  --muted-foreground: 220 9% 40%;
  --accent: 0 78% 45%;
  --accent-foreground: 0 0% 100%;
  --destructive: 0 84% 60%;
  --destructive-foreground: 0 0% 98%;
  --hairline: 220 15% 10%;
  --rule: 220 13% 88%;
  --success: 142 76% 36%;
}
```

Changes: `--border`/`--input`/`--ring` deleted (`--ring` merged into accent); `--muted-foreground` darkened 42→40% (the spec's contrast guard for `text-label`); `--hairline` is an HSL *triple* — consumers write `hsl(var(--hairline) / 0.08)`.

- [ ] **Step 2: Delete the glass block** `src/index.css:110-124` (the `/* ========== GLASSMORPHISM SYSTEM ========== */` comment through `.glass-section`'s closing brace). Then `grep -rn "glass-section" src/` — if `Secret.tsx` matches, replace its `glass-section` usages with `bg-card` for now (Task 15 restyles Secret properly).

- [ ] **Step 3: Fix the focus rule** (`index.css:79-81`) — `ring-ring` no longer resolves:

```css
:focus-visible {
  @apply outline-none ring-2 ring-accent ring-offset-2 ring-offset-background;
}
```

- [ ] **Step 4: Rewrite `tailwind.config.ts` `theme.extend`** — remove `border`/`input`/`ring` colors, add:

```ts
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: { DEFAULT: "hsl(var(--card))" },
        primary: { DEFAULT: "hsl(var(--primary))", foreground: "hsl(var(--primary-foreground))" },
        secondary: { DEFAULT: "hsl(var(--secondary))", foreground: "hsl(var(--secondary-foreground))" },
        destructive: { DEFAULT: "hsl(var(--destructive))", foreground: "hsl(var(--destructive-foreground))" },
        muted: { DEFAULT: "hsl(var(--muted))", foreground: "hsl(var(--muted-foreground))" },
        accent: { DEFAULT: "hsl(var(--accent))", foreground: "hsl(var(--accent-foreground))" },
        hairline: "hsl(var(--hairline))",
      },
      fontSize: {
        label: ["0.62rem", { letterSpacing: "0.24em", textTransform: "uppercase", lineHeight: "1" }],
        "display-4": ["1.35rem", { letterSpacing: "-0.02em", lineHeight: "1.15" }],
        "display-3": ["1.75rem", { letterSpacing: "-0.025em", lineHeight: "1.1" }],
        "display-2": ["clamp(2.2rem, 4.5vw, 3.2rem)", { letterSpacing: "-0.03em", lineHeight: "1.05" }],
        "display-1": ["clamp(2.8rem, 7vw, 5rem)", { letterSpacing: "-0.035em", lineHeight: "1" }],
      },
      boxShadow: {
        "elev-1": "0 2px 12px hsl(var(--hairline) / 0.06)",
        "elev-2": "0 16px 48px hsl(var(--hairline) / 0.14), 0 2px 8px hsl(var(--hairline) / 0.06)",
      },
      keyframes: {
        eq: { "0%,100%": { transform: "scaleY(0.3)" }, "50%": { transform: "scaleY(1)" } },
      },
      animation: {
        eq: "eq 0.9s ease-in-out infinite",
      },
```

Keep `fontFamily` and the container block as-is. Delete `tailwindcssAnimate` plugin + import only if `grep -rn "animate-in\|animate-out\|fade-in-0\|zoom-in" src/` returns nothing — toast.tsx likely uses it; if so keep the plugin (report which).

- [ ] **Step 5: Delete the base heading rule** — remove the `h1, h2, h3, h4, h5, h6 { @apply font-display font-semibold tracking-tight; }` block at `index.css:38-40` (headings now set type explicitly; this kills the 46 silent overrides).

- [ ] **Step 6: Create `src/lib/motion.ts`:**

```ts
import type { Variants } from "framer-motion";

export const easeOutSignal = [0.22, 1, 0.36, 1] as const;
export const easeInSignal = [0.64, 0, 0.84, 0.44] as const;
export const D = { fast: 0.2, base: 0.5, slow: 0.9 } as const;

export const stagger = (i: number) => Math.min(i, 8) * 0.06;

export const rise: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: D.base, ease: easeOutSignal } },
};
export const veil: Variants = {
  hidden: { opacity: 0, filter: "blur(6px)" },
  show: { opacity: 1, filter: "blur(0px)", transition: { duration: D.slow, ease: easeOutSignal } },
};
export const drawX: Variants = {
  hidden: { scaleX: 0 },
  show: { scaleX: 1, transition: { duration: D.slow, ease: easeOutSignal } },
};
export const drawY: Variants = {
  hidden: { scaleY: 0 },
  show: { scaleY: 1, transition: { duration: D.slow, ease: easeOutSignal } },
};
export const inViewOnce = { once: true, margin: "-15% 0px" } as const;
```

- [ ] **Step 7: Run gates.** `npx tsc -b --force` and `npm run build`. Build WILL fail on deleted-token usages (`border-border`, `ring-ring`, `bg-background` is fine) — list every failure site: `npm run build 2>&1 | grep -o "src/[^\"]*" | sort -u`. For THIS task, fix only by mechanical substitution in the failing files: `border-border` → `border-hairline/10`, `bg-border` → `bg-hairline/10`, `ring-ring` → `ring-accent`. Do not restyle anything else. Record remaining old-token usages: `grep -rn "border-border\|bg-border\|ring-ring\|glass-section" src/ | wc -l` — expected: 0 now, and every later task's grep gate re-checks this.
- [ ] **Step 8: Commit** `feat(signal): console token layer — hairlines, type scale, elevation, motion vocabulary`

### Task 2: `signal/` primitives

**Files:**
- Create: `src/components/signal/frame.tsx`, `label-plate.tsx`, `channel-header.tsx`, `ledger-row.tsx`, `signal-button.tsx`, `rules.tsx`, `index.ts`

**Interfaces:**
- Produces (exact signatures later tasks import):
  - `Frame({ label, source, className, children }: { label?: string; source?: string; className?: string; children: ReactNode })`
  - `ChannelHeader({ index, total, title, className }: { index: number; total: number; title: ReactNode; className?: string })`
  - `LedgerRow({ n, date, title, right, children?, defaultOpen? }: { n: string; date?: string; title: ReactNode; right?: ReactNode; children?: ReactNode; defaultOpen?: boolean })`
  - `SignalButton({ to, href, children, variant }: { to?: string; href?: string; children: ReactNode; variant?: "solid" | "ghost" })`
  - `AmbientRules()` — fixed dot-grid + 1/6 & 5/6 verticals
  - `SectionRule({ className? })` — hairline that draws in-view

- [ ] **Step 1: `frame.tsx`** — corner-tick panel. Ticks are one SVG-free CSS trick: four absolutely-positioned spans with two visible borders each:

```tsx
import { ReactNode } from "react";
import { cn } from "@/lib/utils";

const TICK = "pointer-events-none absolute h-2.5 w-2.5 border-hairline/40 transition-all duration-fast group-hover:border-hairline/70";

export function Frame({ label, source, className, children }: { label?: string; source?: string; className?: string; children: ReactNode }) {
  return (
    <div className={cn("group relative border border-hairline/10 bg-card", className)}>
      <span className={cn(TICK, "-top-px -left-px border-t border-l group-hover:-top-0.5 group-hover:-left-0.5")} />
      <span className={cn(TICK, "-top-px -right-px border-t border-r group-hover:-top-0.5 group-hover:-right-0.5")} />
      <span className={cn(TICK, "-bottom-px -left-px border-b border-l group-hover:-bottom-0.5 group-hover:-left-0.5")} />
      <span className={cn(TICK, "-bottom-px -right-px border-b border-r group-hover:-bottom-0.5 group-hover:-right-0.5")} />
      {label && (
        <div className="absolute -top-2 left-4 flex items-center gap-3 bg-background pr-2">
          <span className="text-label text-muted-foreground">{label}</span>
          {source && <span className="text-label text-muted-foreground/70">/source {source}</span>}
        </div>
      )}
      {children}
    </div>
  );
}
```

- [ ] **Step 2: `channel-header.tsx`** — number left of heading? No: heading left, drawing rule fills remaining width, `sec NN/TT` right.

```tsx
import { ReactNode } from "react";
import { motion } from "framer-motion";
import { drawX, inViewOnce } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function ChannelHeader({ index, total, title, className }: { index: number; total: number; title: ReactNode; className?: string }) {
  const nn = String(index).padStart(2, "0");
  return (
    <motion.header
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={inViewOnce}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={cn("flex items-baseline gap-6", className)}
    >
      <h2 className="font-display text-display-2 font-medium lowercase text-foreground shrink-0">
        {title}
        <span className="text-accent">.</span>
      </h2>
      <motion.span
        aria-hidden
        variants={drawX}
        initial="hidden"
        whileInView="show"
        viewport={inViewOnce}
        style={{ originX: 0 }}
        className="h-px flex-1 bg-hairline/15"
      />
      <span className="text-label text-muted-foreground shrink-0">
        sec {nn}/{String(total).padStart(2, "0")}
      </span>
    </motion.header>
  );
}
```

Note: `duration-fast`/`duration-base`/`duration-slow` from Step 4 of Task 1 need adding to config — add `transitionDuration: { fast: "0.2s", base: "0.5s", slow: "0.9s" }` to `theme.extend` in Task 1 Step 4 now (recorded here so the executor adds it there).

- [ ] **Step 3: `ledger-row.tsx`** — hairline row with left-edge accent draw on hover and optional disclosure:

```tsx
import { ReactNode, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { easeOutSignal, D } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function LedgerRow({ n, date, title, right, children, defaultOpen = false }: { n: string; date?: string; title: ReactNode; right?: ReactNode; children?: ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  const reduce = useReducedMotion();
  const expandable = Boolean(children);
  return (
    <div className="relative border-b border-hairline/10">
      <span aria-hidden className="absolute left-0 top-0 h-full w-px origin-top scale-y-0 bg-accent transition-transform duration-base group-hover/row:scale-y-100" />
      <button
        type="button"
        disabled={!expandable}
        onClick={() => expandable && setOpen((v) => !v)}
        aria-expanded={expandable ? open : undefined}
        className={cn(
          "group/row relative flex w-full items-baseline gap-x-5 py-5 text-left transition-colors",
          expandable ? "cursor-pointer hover:bg-secondary/40" : "cursor-default",
        )}
      >
        <span className={cn("text-label w-8 shrink-0", open ? "text-accent" : "text-muted-foreground")}>{n}</span>
        {date && <span className="font-mono text-[0.72rem] text-muted-foreground shrink-0">{date}</span>}
        <span className="flex-1 min-w-0">{title}</span>
        {right && <span className="shrink-0 hidden sm:flex items-center gap-3">{right}</span>}
      </button>
      <AnimatePresence initial={false}>
        {open && !reduce && (
          <motion.div
            key="body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: D.base, ease: easeOutSignal }}
            className="overflow-hidden"
          >
            <div className="pb-6 pl-13 pr-2">{children}</div>
          </motion.div>
        )}
        {open && reduce && <div className="pb-6 pl-13 pr-2">{children}</div>}
      </AnimatePresence>
    </div>
  );
}
```

`pl-13` is not stock Tailwind — add `spacing: { 13: "3.25rem" }` to `theme.extend` in Task 1 (same note as duration).

- [ ] **Step 4: `signal-button.tsx`** — unify the 4 arrow-disc clones. Read `src/components/Hero.tsx:66-74` first and carry its exact markup into one component:

```tsx
import { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function SignalButton({ to, href, children, variant = "solid" }: { to?: string; href?: string; children: ReactNode; variant?: "solid" | "ghost" }) {
  const cls = cn(
    "group inline-flex items-center gap-3 rounded-full text-label",
    variant === "solid" ? "bg-primary text-primary-foreground pl-7 pr-3 py-3" : "border border-hairline/15 py-2.5 pl-6 pr-2.5 text-foreground hover:border-accent hover:text-accent",
  );
  const inner = (
    <>
      {children}
      <span className={cn("grid h-7 w-7 shrink-0 place-items-center rounded-full transition-transform duration-base", variant === "solid" ? "bg-white/15" : "bg-hairline/5", "group-hover:rotate-45")}>
        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
      </span>
    </>
  );
  if (href) return <a href={href} target="_blank" rel="noreferrer" className={cls}>{inner}</a>;
  return <Link to={to ?? "/"} className={cls}>{inner}</Link>;
}
```

- [ ] **Step 5: `rules.tsx`** — `AmbientRules` + `SectionRule`:

```tsx
import { motion } from "framer-motion";
import { drawX, inViewOnce } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function AmbientRules() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0">
      <div className="dotted-grid-bg absolute inset-0 opacity-60" />
      <div className="mx-auto h-full max-w-6xl">
        <span className="absolute inset-y-0 left-[calc((100%-min(100%,72rem))/2+16.666%)] w-px bg-hairline/6" />
        <span className="absolute inset-y-0 left-[calc((100%-min(100%,72rem))/2+83.333%)] w-px bg-hairline/6" />
      </div>
    </div>
  );
}
```

The `left-[...]` calc pins rules to 1/6 and 5/6 of the max-w-6xl (72rem) container with viewport-centered fallback; if it renders wrong at <1152px, simplify both spans to `left-1/6` / `left-5/6` (still reads as intended). Verify visually in Task 5's screenshot pass, not here.

```tsx
export function SectionRule({ className }: { className?: string }) {
  return (
    <motion.hr
      aria-hidden
      variants={drawX}
      initial="hidden"
      whileInView="show"
      viewport={inViewOnce}
      style={{ originX: 0 }}
      className={cn("my-16 h-px border-0 bg-hairline/10", className)}
    />
  );
}
```

- [ ] **Step 6: `label-plate.tsx`:**

```tsx
export function LabelPlate({ text, source }: { text: string; source?: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-label text-muted-foreground">{text}</span>
      {source && <span className="text-label text-muted-foreground/70">/source {source}</span>}
    </div>
  );
}
```

- [ ] **Step 7: `src/components/signal/index.ts`** re-exporting all six.
- [ ] **Step 8: Gates** — `npx tsc -b --force && npm run build` clean. Old-token grep gate: `grep -rn "border-border\|bg-border\|ring-ring\|glass-section" src/ | wc -l` → 0. Commit `feat(signal): frame, channel header, ledger row, unified CTA, ambient rules`.

---

## Phase ② — Chrome

### Task 3: Navigation

**Files:** Modify `src/components/Navigation.tsx` (whole file; read first)
**Interfaces:** Consumes: `SignalButton` not needed here (nav links aren't CTAs). Produces: nav route set unchanged — do NOT alter `routes` array or paths.

- [ ] **Step 1:** Replace the frosted-blur recipe (lines ~76-81: `hsl/0.72 + blur(20px) saturate(1.6)`) with `bg-background/95 backdrop-blur-sm supports-[backdrop-filter]:bg-background/80` → NO. Per spec: solid `bg-background` and a `border-b border-hairline/10` that appears only when scrolled — the rAF hide-on-scroll mechanism (lines 17-49) already tracks scroll; surface a `scrolled` boolean state from it (`window.scrollY > 8`) and apply `border-b border-hairline/10 shadow-elev-1` conditionally, base state `border-transparent`.
- [ ] **Step 2:** Active-route marker: delete the filled accent pill (lines ~109-111, 179-181); active link gets `text-accent` + a corner-tick micro-motif: wrap label in `<span className="relative">` with two absolutely-positioned 6px L-strokes (`border-t border-l border-accent -top-1.5 -left-2`) top-left and bottom-right. Mobile menu container (line ~168): `bg-card border border-border rounded-2xl shadow-xl` → `bg-background border border-hairline/15` (sharp corners). Mobile menu CTA (if `rounded-2xl`, line ~178): replace with `SignalButton`.
- [ ] **Step 3:** Type: all mono/uppercase labels in this file → `text-label`. Keep hide-on-scroll timing exactly as-is.
- [ ] **Step 4:** Gates: build + CSP check (10 routes PASS) + `grep -c "blur(20px)\|saturate(1.6)" src/components/Navigation.tsx` → 0. Commit `refactor(signal): solid ruled nav, corner-tick active route`.

### Task 4: ScrollProgress → signal trace

**Files:** Modify `src/components/ScrollProgress.tsx` (whole file, it's ~15 lines)

- [ ] **Step 1:** Replace with: 2px accent line at top, width = scroll progress (keep `useScroll` scaleX), plus a mono readout fixed top-right showing `Math.round(progress * 100)` + `%`, `text-label text-muted-foreground`, `tabular-nums`. Bar: `bg-primary` → `bg-accent`. Both `aria-hidden` (the page state is not content). Honor reduced motion by suppressing the readout's font transition only (scale itself is the user's scroll — keep).
- [ ] **Step 2:** Gate: build; visual check deferred to Task 5. Commit `feat(signal): scroll progress as accent signal trace with readout`.

### Task 5: Footer + AmbientRules + first visual checkpoint

**Files:** Modify `src/components/Footer.tsx`, `src/App.tsx`; delete `src/components/RedGlowBackground.tsx` after unmounting it
- [ ] **Step 1:** Mount `<AmbientRules />` once in `App.tsx` (replace RedGlowBackground's mount if it lives there — grep `RedGlowBackground` for its consumer first; if the consumer is `App.tsx`, swap in place and delete the file; if a page mounts it, leave the file for now and note it).
- [ ] **Step 2:** Footer: social `rounded-full` circle buttons (lines ~53-58) → bare mono links `/github` `/linkedin` `/email` in `text-label` with the corner-tick active motif from Task 3 on hover; hairline `border-t border-hairline/10`; CTF data-attribute fragment (line ~30) untouched. Footer heading keeps serif-italic identity per spec.
- [ ] **Step 3:** Visual checkpoint: `npm run build && npx vite preview --port 4188 &` — puppeteer already in devDeps. One screenshot pass, desktop 1440 + mobile 390, of `/` and `/about`, saved to `.impeccable/review/chrome.png` naming per route. Inspect: ambient rules visible but quiet (~6% ink), nav unframed but ruled on scroll, trace + readout present, footer links on-voice. Fix any overflow/layout break found (one batch). 
- [ ] **Step 4:** Kill preview; CSP gate PASS; commit `feat(signal): ambient rules layer, ruled footer, dead glow deleted`.

---

## Phase ③ — Home + About

### Task 6: Hero

**Files:** Modify `src/components/Hero.tsx`
**Interfaces:** Consumes `motion.ts` (all), `Frame`.

- [ ] **Step 1:** Entrance: replace the four identical `initial={{opacity:0,y:20}}` blocks (lines 25-28, 47-50, 60-63, 119) with `rise` variants and `veil` on the portrait, each with `stagger(i)` delays via `transition={{ delay: stagger(i) }}`.
- [ ] **Step 2:** Parallax: one `useScroll` + three `useTransform`s on `[0,1]` → `["0px","-14px"]` / `["0px","8px"]` / `["0px","-4px"]` for type / portrait / eyebrow row respectively; wrap in `useReducedMotion` guard (static offsets when reduced). Transform-only; no new listeners.
- [ ] **Step 3:** CTAs → `SignalButton` (solid + ghost). Serif-italic "lamichhane." (lines 38-45) gets `veil` as its own entrance (the audit's "give the italic word motion" keep-list item).
- [ ] **Step 4:** Any eyebrow micro-label here → `text-label`. Gate: build. Commit `feat(signal): hero parallax + variant entrances + unified CTAs`.

### Task 7: Index page — channel system

**Files:** Modify `src/pages/Index.tsx`; consumes `ChannelHeader`, `LedgerRow`, `SectionRule`
- [ ] **Step 1:** Convert the two `py-24 + border-b` sandwiches (lines ~73/81, ~122/130) and any other section headers to `ChannelHeader index/total` — total = count of top-level sections on Index (compute: projects, skills, tools, experience, education, certs, open-to, hero is not a channel — use 7).
- [ ] **Step 2:** "What I do" 2×2 grid (lines 89-114): replace with 4 `LedgerRow`s, `n = "/01"…"/04"`, title = the four existing service titles verbatim (do not reword), `right` = nothing, body = existing description. Keep copy word-identical.
- [ ] **Step 3:** All mount `animate` on below-fold blocks → `whileInView` + `inViewOnce`. Gate: build. Commit `refactor(signal): index as numbered channels, services as ledger`.

### Task 8: About page + the now-playing panel

**Files:** Modify `src/pages/AboutPage.tsx`
- [ ] **Step 1:** Photo block (lines 57-67): rounded-lg + shadow card → `<Frame label="/subject" source="photo">` wrapping the image, image `rounded-none`.
- [ ] **Step 2:** Hobbies chip row (lines 131-141): delete the icon+pill rendering; replace with a single mono line `hiking, trekking, vibe coding, cricket, music, gaming, sleeping` — `font-mono text-sm text-muted-foreground`, labels verbatim from `hobbies` array (keep the array's `icon` field out of render; leave array data, only drop icon usage — and drop the now-unused icon imports).
- [ ] **Step 3:** Now-playing (lines 143-158):

```tsx
<div className="mt-14">
  <h3 className="font-display text-display-4 font-medium lowercase text-foreground mb-6">
    now playing<span className="text-accent">.</span>
  </h3>
  <Frame label="now playing" source="spotify" className="p-5 pt-7">
    <iframe
      title="Now playing on Spotify — Starboy"
      src="https://open.spotify.com/embed/track/7MXVkk9YMctZqd1Srtv4MB?utm_source=generator"
      width="100%" height="152" frameBorder="0"
      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
      loading="lazy" className="block"
    />
    <div className="mt-4 flex items-center gap-3">
      <span aria-hidden className="flex h-3.5 items-end gap-0.5">
        <i className="w-0.5 h-full origin-bottom bg-accent animate-eq" />
        <i className="w-0.5 h-full origin-bottom bg-accent animate-eq [animation-delay:-0.35s]" />
        <i className="w-0.5 h-full origin-bottom bg-accent animate-eq [animation-delay:-0.65s]" />
      </span>
      <p className="font-mono text-xs text-muted-foreground">starboy · the weeknd · dread out of control (2016)</p>
    </div>
  </Frame>
</div>
```

(`&autoplay=1` removed — global-constraint honesty note.) The `prefers-reduced-motion` global rule at index.css:141-148 already parks the equalizer.
- [ ] **Step 4:** Section type: heading → `ChannelHeader index=…` per page placement or keep as `text-display-3` sub-head (about uses h3 for these — sub-sites of one page, not channels; choose keep-as-h3, simpler and truer to the audit's "section vs subsection" split). All facts `dl` dt labels → `text-label`.
- [ ] **Step 5:** Gates: build + CSP PASS (this task touches the only embed route) + `grep -c "autoplay=1" src/pages/AboutPage.tsx` → 0. Commit `feat(signal): about page framed, now-playing as console instrument`.

---

## Phase ④ — Projects / Experience / Education / Skills

### Task 9: Projects — diagram-led expansion + lightbox

**Files:** Modify `src/components/Projects.tsx`, `src/pages/ProjectsPage.tsx`; create `src/components/signal/lightbox.tsx`
- [ ] **Step 1:** lightbox.tsx: `<AnimatePresence>` overlay — `bg-background/95`, `Frame` around the full-res image, close button `text-label [ close ]`, `Escape` key + backdrop click close, focus-trap-lite: `ref.focus()` on open, `role="dialog" aria-modal`. Body scroll-lock via `document.body.style.overflow` on mount/unmount (restore in cleanup — this is the error-handling that stays). Image = the project's existing diagram src; lazy via dynamic import of nothing (images are static assets already split).
- [ ] **Step 2:** Projects list → `LedgerRow` per project: `n` = the existing `01/02…`, `title` = project title, `right` = 3-4 `text-label` stack tags (mono, hairline-separated `gap-x-4`, no pill fill), body = description + stats + `SignalButton` to link. Keep every stat/copy verbatim.
- [ ] **Step 3:** Inside the row body, the diagram renders at `w-full` in a `Frame` with `veil` on open; hover tilt: one `useMotionValue` x/y from pointer, `useSpring` damping 30 stiffness 200, rotateX ±2deg / rotateY ±3deg max (the cap is the spec; do not raise), `useReducedMotion` → skip entirely.
- [ ] **Step 4:** Click on diagram → opens Lightbox at full source resolution. ProjectsPage keeps its vertical-rules texture (opacity 0.03 → bump to match AmbientRules: delete the local copy since `AmbientRules` now covers it).
- [ ] **Step 5:** Gates: build + CSP (lightbox adds no origins) + copy-preservation grep: each of the 6 project titles and stats strings appears in `git diff` output as context, not removed (`git diff src/components/Projects.tsx | grep "^-" | grep -i "60%\|threatbase\|suricata\|wazuh"` → expected 0). Commit `feat(signal): projects as expandable diagram-led ledger rows`.

### Task 10: Experience rail

**Files:** Modify `src/components/WorkExperience.tsx`
- [ ] **Step 1:** Replace the mount `animate` cascade with `whileInView`. Render rows as `LedgerRow` (n = 01…, date = existing range, title = role @ org).
- [ ] **Step 2:** The real drawn rail: one `useScroll({ target: containerRef, offset: ["start 80%", "end 40%"] })` + `useTransform` → `scaleY`, applied to an absolutely-positioned `w-px bg-accent/60` left rail inside the list; entries flip their `n` to filled (`text-accent`) as the rail passes — implement cheaply: each row gets `whileInView` on its own marker instead of per-frame index math (the rail is continuous, the flip is discrete; two effects, not one scroll listener per row).
- [ ] **Step 3:** Gate: build, `grep -c "hairline rail" src/components/WorkExperience.tsx` → keep the copy string if it's user-facing (then it must be TRUE now: it is — the rail exists). Commit `feat(signal): work experience — drawn rail + ledger rows`.

### Task 11: Education + Certifications

**Files:** Modify `src/components/Education.tsx`, `src/components/Certifications.tsx`
- [ ] **Step 1:** Education timeline (audit: "dead static div with scale-only nodes") → same rail pattern as Task 10, nodes flip filled. Issuer monograms: keep `--success` inline-style usage working (grep `--success` first — if Education reads it via `var()`, leave).
- [ ] **Step 2:** Certifications: equal-weight 2-col card grid → single-column `LedgerRow`s (n, issuer `right`-aligned in mono, body = skills verified). `Certifications.tsx:92`'s hardcoded `hsl(0 78% 52%)` → `hsl(var(--accent))`.
- [ ] **Step 3:** Gates: build; CSP. Commit `refactor(signal): education rail + certifications ledger`.

### Task 12: Skills orbit join + ToolsPage shell

**Files:** Modify `src/components/Skills.tsx`, `src/pages/SkillsPage.tsx`
- [ ] **Step 1:** Orbit: DO NOT TOUCH (benchmark component). Chips below → `text-label`, hairline separators, no fill; the `text-accent slash` kickers stay (keep-list) but re-spec `text-[...]` values to `text-label`.
- [ ] **Step 2:** SkillsPage: delete the page's private dot-grid + `blur-[100px]` blobs (lines ~40-62, duplicated on Tools/Education pages) — AmbientRules replaces them; page header → `ChannelHeader` or `text-display-1` heading, one mount cascade → `whileInView`.
- [ ] **Step 3:** Gate: build + `grep -rn "blur-\[100px\]\|blur-\[120px\]" src/ | wc -l` → 0. Commit `refactor(signal): skills chips join the system, duplicate page shells die`.

---

## Phase ⑤ — Tools / Contact / Secret / NotFound

### Task 13: Tools de-rainbow

**Files:** Modify `src/components/Tools.tsx`, `src/pages/ToolsPage.tsx`
- [ ] **Step 1:** `Tools.tsx:12-76` ten-hue palette: delete every per-category tailwind color name from the data; category accent becomes a single shared `text-accent`/`border-hairline` treatment. Tool logos (`ToolLogo`, keep-list) retain their own brand colors — that's factual.
- [ ] **Step 2:** Floating card (lines 125-126): `backdrop-blur-xl rounded-2xl border-border whileHover{y:-4,scale:1.01}` → `Frame` + hover = corner-tick extend only (the primitive does it). "Security Arsenal" centered badge-pill hero (90-108) → `ChannelHeader`. Filler stat box (180-199, "60+ Total Tools / 3+ Years Using") → DELETE (product principle: honesty — these are unverifiable content-metrics).
- [ ] **Step 3:** Gates: build + `grep -cE "text-(amber|sky|violet|emerald|rose|cyan|orange|purple|teal|indigo|blue|pink)-" src/components/Tools.tsx` → 0; CSP PASS. Commit `refactor(signal): tools mono/red, filler stats deleted`.

### Task 14: Contact — panel form + honest success line

**Files:** Modify `src/pages/Contact.tsx`
- [ ] **Step 1:** Two-column `Frame` panel (form left `/transmit` plate, info rows right `/direct` plate: email, GitHub, LinkedIn as hairline rows). Inputs → hairline-bottom style: `border-0 border-b border-hairline/15 bg-transparent focus:border-accent` (keep `react-hook-form` + zod wiring untouched — validation at trust boundary stays).
- [ ] **Step 2:** Delete the confetti/rocket system (lines 44-77, 322-380: both hand-rolled keyframe sets, the rocket, the canvas/DOM bits). Replace success state with a 400ms typed console line under the form: `<p className="font-mono text-xs text-muted-foreground">$ msg sent → sujal@{domain}</p>` — use the real address already used by the EmailJS wiring, no fabrication. Keep the EmailJS send logic exactly (data-loss protection: the toast + reset behavior survives; swap `HackerToast` copy to the same voice if it currently reads celebratory-party).
- [ ] **Step 3:** Gates: build + CSP PASS + `grep -c "confetti\|rocket" src/pages/Contact.tsx` → 0. Commit `refactor(signal): contact as transmit panel, typed confirmation`.

### Task 15: Secret + NotFound + 404 re-spec

**Files:** Modify `src/pages/Secret.tsx`, `src/pages/NotFound.tsx`
- [ ] **Step 1:** Secret: glass-section already swapped (Task 1) → `Frame`; "access denied" error text (line ~125) `text-accent` → `text-destructive` (the negative-color convention); the error shake keyframe stays (it's the good kind); centered glass-card hero → `Frame` on plain ground; any `rounded-xl` → sharp/full law.
- [ ] **Step 2:** NotFound: choreography stays (keep-list — it's the benchmark 404); only token migration: arbitrary label sizes → `text-label`, `border-foreground/10` → `border-hairline/10`. Its `/k /work /stack /reach` endpoints: confirm they already render as rule-endpoint labels; if so, zero logic changes.
- [ ] **Step 3:** Global token sweep gate: `grep -rnoE "text-\[0\.[0-9]+rem\]|tracking-\[0\.[0-9]+em\]" src/ | wc -l` → 0; `grep -rn "rounded-xl\|rounded-2xl" src/components src/pages | grep -v "rounded-2xl.*bg-secondary" | head` — any structural survivors get fixed to the two-radius law (pills keep `rounded-full`). CSP PASS. Commit `refactor(signal): secret negative-color convention, site-wide token sweep`.

---

## Phase ⑥ — QA & finish

### Task 16: Full verification + finish review + DESIGN.md

- [ ] **Step 1:** `npm run build`, CSP check 10/10 PASS, `npx eslint .` clean-or-improved vs baseline.
- [ ] **Step 2:** Lighthouse: `npx lighthouse http://localhost:4188 --output=json --output-path=.impeccable/review/lh-desktop.json --preset=desktop` (+ mobile default) vs `lighthouse-baseline.json`; perf delta within −5. If over: first suspects are the equalizer (`animation` is compositable, cheap — unlikely), hero parallax (`will-change` missing → add on the 3 parallax nodes only), then the drawn rails.
- [ ] **Step 3:** Screenshot round: every touched route, 1440 + 390, entrance motion settled (wait `networkidle0` + 1.2s), to `.impeccable/review/`. One batched fix round for anything the captures show (overflow, un-framed plates, contrast).
- [ ] **Step 4:** `C:/Users/lamic/.claude/skills/impeccable/scripts/impeccable.cmd detect --json <changed targets>` — fix mechanical findings; pass the rest to the finish reviewer packet: original request, this plan + spec, screenshot paths, direction contract (from spec), craft-floor reference path. Spawn `impeccable-finish-reviewer` fresh (no fork); act on its disposition word per impeccable (fix batch → verdict; rebuild → execute and tell the user).
- [ ] **Step 5:** Spawn `impeccable-documenter` with project root, artifact paths, direction contract, PRODUCT.md → verify it writes DESIGN.md + `.impeccable/design.json` from the built world.
- [ ] **Step 6:** Commit `chore(signal): qa pass — lighthouse within budget, detector findings fixed` + final `git log --oneline` sanity (one commit per task, 16 total).

---

## Self-review notes (plan author)

- Spec coverage: S1→T1, S2→T2-5, S3→T6+T8 (equalizer, parallax) +T9/T10 (rails, tilt), S4→T6-T15, Verification→T16. Direction contract FIRST-VIEWPORT claims (parallax hero, readout row, trace counting) → T4+T6. No gaps found; Footer-on-Secret/NotFound spec hedge ("only if trivial") resolved as: leave absent (not trivial — Secret is deliberately bare).
- Type consistency: `text-label`, `border-hairline/10`, `easeOutSignal`, `stagger`, `rise/veil/drawX/drawY`, `inViewOnce`, `Frame(label,source)`, `ChannelHeader(index,total,title)`, `LedgerRow(n,date,title,right,children,defaultOpen)`, `SignalButton(to,href,children,variant)`, `AmbientRules`, `SectionRule`, `LabelPlate` — used identically in every task.
- No test runner: verification = tsc + build + CSP + grep gates + screenshot rounds; stated up front, honest to the repo.
