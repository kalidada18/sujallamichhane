

# Red Animated Background

## Overview
Add a subtle, animated red-themed background effect across the site that complements the red & white color scheme. The animation will use floating/pulsing red gradient orbs with smooth CSS animations -- keeping it clean and professional without stars or meteors (per previous design decisions).

## What Will Change

### 1. New Component: `RedGlowBackground`
A lightweight CSS-only animated background component with:
- 3-4 large, blurred red gradient orbs that slowly float and pulse
- Different animation speeds/delays for organic movement
- Reduced opacity to stay subtle and not distract from content
- Automatic adaptation for light mode (very faint) and dark mode (slightly more visible)
- Respects `prefers-reduced-motion`

### 2. Add to App Layout (`src/App.tsx`)
Place the `RedGlowBackground` component as a fixed full-screen layer behind all content, so the animation is visible on every page.

### 3. Update Hero Section (`src/components/Hero.tsx`)
Replace the current static accent gradient orb (line 39-43) with animated red orbs that match the new background style, creating a cohesive look.

### 4. Remove Unused Component
The `HeroBackground.tsx` component still references old `cyber-accent`/`cyber-purple`/`cyber-blue` colors and is not actively used. It will be cleaned up.

---

## Technical Details

### RedGlowBackground Component
```text
+-------------------------------------------------------+
|  Fixed, full-screen, pointer-events-none, z-0          |
|                                                        |
|    (orb1)  ~200-300px red blur, slow float animation   |
|         (orb2)  ~250px crimson blur, pulse animation   |
|                (orb3)  ~350px dark-red blur, drift     |
|    (orb4)  ~200px rose blur, gentle pulse              |
|                                                        |
+-------------------------------------------------------+
```

- Pure CSS animations using `@keyframes` (float, drift, pulse) defined in `index.css`
- Each orb: `position: absolute`, large `border-radius: 9999px`, `filter: blur(100-140px)`, low opacity (0.06-0.12 light, 0.08-0.15 dark)
- Different animation durations (15s-25s) for natural movement
- No canvas, no JavaScript animation loops -- zero performance overhead

### Files Modified
| File | Change |
|------|--------|
| `src/components/RedGlowBackground.tsx` | New component with 4 animated red orbs |
| `src/index.css` | Add 3 new keyframe animations (float-slow, drift, pulse-glow) |
| `src/App.tsx` | Import and render `RedGlowBackground` behind all content |
| `src/components/Hero.tsx` | Replace static gradient with animated red orbs |
| `src/components/hero/HeroBackground.tsx` | Update colors to red theme (remove cyber-* references) |

