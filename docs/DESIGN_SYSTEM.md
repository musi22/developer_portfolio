# Portfolio V2 Design System

**Visual Direction:** Inspired by Linear, Vercel, and modern developer infrastructure platforms — dark-first, crisp 1px borders, high-contrast typography, restrained transitions, authentic project screenshots, and clean technical diagrams.

---

## 1. Color Tokens

Defined in `src/app/globals.css` as CSS custom properties supporting dark mode (default) and optional light mode (`[data-theme="light"]`).

### Dark Mode (Default)

| Token | Hex / Value | Usage |
|---|---|---|
| `--bg-primary` | `#0B1018` | Primary page background |
| `--bg-secondary` | `#111827` | Elevated sections, subtle alternating bands, code blocks |
| `--bg-card` | `#111C2C` | Card & bento surface fill |
| `--bg-card-hover` | `#162336` | Interactive card hover fill |
| `--border-default` | `#263244` | 1px structural borders & dividers |
| `--border-strong` | `#36465E` | Focused / hovered borders |
| `--text-primary` | `#F8FAFC` | Headings and high-emphasis body copy |
| `--text-secondary` | `#94A3B8` | Supporting prose, metadata, captions |
| `--text-muted` | `#64748B` | Subtle timestamps and labels (large/UI non-critical) |
| `--accent-primary` | `#60A5FA` | Primary links, active nav, interactive highlights |
| `--accent-success` | `#4ADE80` | Merged status, availability indicator, verified badges |
| `--accent-secondary` | `#A78BFA` | Credited upstream / AI infrastructure accents |
| `--accent-warning` | `#FBBF24` | Open/Draft/Synthetic notice badges |
| `--accent-danger` | `#F87171` | Closed without merge / error states |

### Light Mode (`[data-theme="light"]`)

| Token | Hex / Value | Usage |
|---|---|---|
| `--bg-primary` | `#F8FAFC` | Primary page background |
| `--bg-secondary` | `#F1F5F9` | Elevated surface |
| `--bg-card` | `#FFFFFF` | Card surface fill |
| `--bg-card-hover` | `#F8FAFC` | Hover state |
| `--border-default` | `#CBD5E1` | 1px structural borders |
| `--border-strong` | `#94A3B8` | Focused / hovered borders |
| `--text-primary` | `#0F172A` | Headings and body text |
| `--text-secondary` | `#475569` | Supporting copy and metadata |
| `--text-muted` | `#64748B` | Captions |
| `--accent-primary` | `#2563EB` | Accessible blue accent (WCAG AA compliant on white) |
| `--accent-success` | `#15803D` | Accessible green status |
| `--accent-secondary` | `#6D28D9` | Accessible violet accent |

---

## 2. Typography

Loaded via `next/font/google` in `src/app/layout.tsx` (zero layout shift, self-hosted by Next.js):

- **Sans (`--font-geist-sans`):** `Geist` — clean geometric UI & prose font.
- **Mono (`--font-geist-mono`):** `Geist_Mono` — technical identifiers, PR numbers, endpoints, timestamps, status pills, and code blocks.

### Type Scale

| Role | Size / Line-Height | Tracking | Weight |
|---|---|---|---|
| Hero `h1` | `clamp(2.25rem, 4.5vw, 3.5rem)` / `1.08` | `-0.03em` | `700` |
| Page `h1` | `2rem`–`2.75rem` / `1.15` | `-0.025em` | `700` |
| Section `h2` | `1.5rem`–`1.875rem` / `1.25` | `-0.02em` | `600` |
| Card `h3` | `1.125rem`–`1.25rem` / `1.35` | `-0.015em` | `600` |
| Body Copy | `1rem` (`16px`) / `1.65` | `0` | `400` |
| Technical Mono | `0.75rem`–`0.875rem` / `1.5` | `0` | `500` |

---

## 3. Spacing & Layout Grid

- **Container Max Width:** `1200px` (`max-w-6xl`) centered with `px-4 sm:px-6 lg:px-8`.
- **Reading / Article Width:** `768px` (`max-w-3xl`) for `/writing/[slug]`.
- **Section Vertical Rhythm:** `py-16 sm:py-20` with crisp `border-t border-[var(--border-default)]` boundaries.
- **Bento Grid:** CSS Grid `grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5` (or 12-column spans for highlighted cards).

---

## 4. Breakpoints

| Breakpoint | Width | Layout Target |
|---|---|---|
| Mobile Small | `360px`–`390px` | Single-column stack, drawer nav, zero horizontal overflow |
| Tablet | `768px` (`md`) | 2-column bento & card grids |
| Laptop | `1024px` (`lg`) | Full desktop navbar + 2/3-column grids |
| Desktop | `1440px` (`xl`) | Centered `1200px` shell with generous negative space |

---

## 5. Component Variants

- **Buttons (`src/components/ui/Button.tsx`):**
  - `primary`: Solid `--accent-primary` with high-contrast text (`#0B1018` in dark mode, `#FFFFFF` in light mode).
  - `secondary`: `--bg-card` with 1px `--border-default` and subtle hover border transition.
  - `ghost`: Transparent background for inline navigation and utility actions.
- **Cards (`src/components/ui/Card.tsx`):** `12px` radius (`rounded-xl`), `1px` `--border-default`, subtle top/hover border shift without heavy drop shadows or blur-heavy glassmorphism.
- **Status Badges (`src/components/ui/StatusBadge.tsx`):** Distinct semantic colors + icons for `Merged`, `Credited Upstream`, `Open`, `Draft`, and `Closed without merge`.

---

## 6. Accessibility & Motion

- **Focus Rings:** `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]`.
- **Touch Targets:** Minimum `44px × 44px` interactive height/tap area on mobile navigation and filter controls.
- **Skip Link:** Keyboard-accessible "Skip to main content" link pointing to `#main-content`.
- **Motion:** Only subtle opacity and 150ms border/color transitions. No heavy particles, 3D WebGL loops, fake terminals, or scroll-jacking. `@media (prefers-reduced-motion: reduce)` disables all transitions and animations.
