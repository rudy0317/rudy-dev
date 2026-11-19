# DESIGN.md

## Visual Identity & Aesthetics
- **Theme:** Ethereal Editorial Storytelling (Kuon Yagi-inspired spatial rhythm + Double-Bezel haptic craft)
- **Mode:** Experience / Persuade
- **Background:** `#050507` obsidian canvas with fixed static indigo/emerald ambient orbs and `opacity: 0.03` fixed SVG film-grain overlay
- **Typography:**
  - Display: `Clash Display` (Fontshare)
  - Body & UI: `Plus Jakarta Sans`
  - Data, Metrics & Telemetry: `JetBrains Mono` (`font-variant-numeric: tabular-nums`)

## Color Palette & Design Tokens
- `--bg`: `#050507`
- `--surface`: `#0b0c10`
- `--surface-elevated`: `#11131a`
- `--hairline`: `rgba(255, 255, 255, 0.09)`
- `--hairline-strong`: `rgba(255, 255, 255, 0.18)`
- `--text-primary`: `#f5f5f7`
- `--text-secondary`: `rgba(245, 245, 247, 0.74)`
- `--text-muted`: `rgba(245, 245, 247, 0.58)` (WCAG 2.2 AA compliant)
- `--accent-indigo`: `#818cf8`
- `--accent-emerald`: `#6ee7b7`
- `--accent-silver`: `#e4e4e7`

## Components & Interactive Behaviors
1. **Fluid Island Navbar & Glass Menu Overlay:**
   - Detached glass pill (`backdrop-filter: blur(24px)`) with live chapter indicator and 2-line morphing hamburger (`aria-expanded`, `role="dialog"` overlay with staggered `cubic-bezier(0.32, 0.72, 0, 1)` reveal).
2. **Natural Scroll Chapters & Synced Chapter Rail (`>= 1024px`):**
   - 6 `min-h-[100dvh]` chapters tracked via `IntersectionObserver` with URL hash sync (`#intro`..`#contact`) and zero wheel hijacking.
3. **Double-Bezel (Doppelrand) Enclosures & Button-in-Button CTAs:**
   - Nested `.bezel-outer` (`rounded-[2rem]`, `6px` padding) + `.bezel-inner` (`calc(2rem - 6px)` concentric radius, inset top highlight).
   - Pill CTAs with trailing circular icon badge (`.pill-cta-icon`) translating diagonally on hover and pressing (`scale(0.98)`) on active.
4. **Accessible Evidence Gallery & Lightbox:**
   - Keyboard-focusable `<button>` triggers, multi-image `01`/`02` gallery switchers, `SafeImage` fallback states, `<MotionConfig reducedMotion="user">`, and global `:focus-visible` rings.
