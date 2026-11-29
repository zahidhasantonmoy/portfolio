# Complete Portfolio Experience Redesign — A to Z (V2 Architectural Overhaul)

**Owner:** Zahid Hasan Tonmoy  
**Dedicated Branch:** `portfolio_complete_redesign` *(isolated from `main` and from the separate worktree holding `feature/complete-portfolio-redesign`; will NOT be merged into `main`)*  
**Core Philosophy:** Not a cosmetic skin on the old layout — a ground-up re-architecture of visual identity, color psychology, typography, section order, card de-duplication, composition, blog publication experience, and admin studio ergonomics.

---

## 1. Ground-Up Visual Identity: "Obsidian Signal & Warm Editorial Paper"

### Typography System (`next/font/google`)
- **Display / Architectural Headings:** `Space Grotesk` (`--font-display`) — geometric precision, tight negative tracking (`-0.03em`), strong focal hierarchy.
- **Body / UI / Long-form Reading:** `Plus Jakarta Sans` (`--font-sans`) — clear, human, low-fatigue reading rhythm for both portfolio copy and technical blog prose.
- **Technical / Indices / Code / Metadata:** `JetBrains Mono` (`--font-mono`) — crisp engineering index numbers (`01`, `02`), timestamps, stack badges, and code blocks.

### Dual-Theme Color Architecture (Designed Independently — Not Inverted)
| Token | Dark Mode ("Obsidian Studio") | Light Mode ("Warm Editorial Paper") | Psychological Role |
|---|---|---|---|
| `--bg-base` | `#090A0D` (Obsidian Carbon) | `#F5F4F0` (Warm Alabaster Paper) | Zero eye strain; architectural contrast |
| `--bg-surface` | `#111318` (Graphite Sheet) | `#FFFFFF` (Crisp Sheet) | Subtle spatial separation |
| `--bg-surface-elevated` | `#171A21` | `#ECEAE3` | Secondary controls & hover depth |
| `--text-primary` | `#F4F4F5` | `#111215` | High-contrast readability (WCAG AAA) |
| `--text-secondary` | `#A1A1AA` | `#4B5563` | Calm body copy |
| `--text-muted` | `#71717A` | `#6B7280` | Metadata & structural indices |
| `--accent-primary` | `#34D399` (Signal Emerald) | `#059669` (Deep Emerald) | Primary focus, live systems, action CTAs |
| `--accent-secondary` | `#A78BFA` (AI Violet) | `#6D28D9` (Deep Violet) | AI/ML identity, secondary visual accents |
| `--border` | `rgba(255, 255, 255, 0.08)` | `rgba(17, 18, 21, 0.09)` | Crisp editorial hairlines |

---

## 2. Structural & Psychological Layout Re-Architecture

### Homepage Flow (Reordered by Visitor Cognitive Funnel)
1. **Top Architectural Navigation Rail:** Minimal hairline bar, brand monogram + live dot, clean typographic links (no heavy container pills), ThemeSwitcher, single high-contrast CTA.
2. **Hero — Asymmetrical 7/5 Editorial Split:** Left-aligned monumental `Space Grotesk` value statement + focused 2-CTA hierarchy (Von Restorff effect) + horizontal social rail; Right-aligned framed portrait (`aspect-[4/5]`, architectural corner marks) + factual 3-metric telemetry strip.
3. **Selected Projects — Moved UP Immediately After Hero:** Visitors see proof of engineering craft immediately. **Featured Lead Project** in a 12-column horizontal magazine spread (`01 / FEATURED`), followed by a clean 2-column borderless editorial grid (`02`, `03`...) — NOT 3 identical boxed cards.
4. **Capabilities & Tech Stack — Hairline Discipline Ledger:** Replaces nested boxes and distracting spinning TagCloud with a scannable 2-column architectural layout (sticky intro + 5 hairline-separated rows where clicking any technology pill filters/highlights projects).
5. **About & Background — Manifesto + Key-Value Spec Table:** Replaces the gimmick VS Code window with clear narrative paragraphs, 4 numbered capability pillars, and a clean typographic fact ledger (`Location`, `Education`, `Languages`, `Availability`).
6. **Engineering Activity (GitHub) — Horizontal Telemetry Strip + Emerald Heatmap:** Replaces 4 boxed stat cards with hairline-divided typographic metrics above a framed live contribution grid.
7. **Credentials & Awards — Editorial Recognition Ledger:** Replaces 9 identical trophy cards with a crisp, scannable tabular ledger (Year · Credential · Issuer · Distinction).
8. **Journey (Education & Milestones) — Two-Column Chronological Rail:** Left sticky heading + right year-indexed hairline timeline.
9. **Contact Inquiry Studio + Compact Feedback Strip:** Asymmetrical split Contact studio with direct one-click email copy, direct contact links, and clean form; streamlined Review strip.
10. **Editorial Multi-Column Footer + Integrated Newsletter Bar:** High-contrast hairline composition with working `/api/subscribe` form.

### Blog & Reading Room Re-Architecture
- **Blog Listing (`/blog`, `/bn/blog`):** Publication masthead (no dark-box hero), sticky search + category filter bar, asymmetrical 12-column featured lead story, and clean 2-column editorial article cards with index metadata.
- **Reading Room (`/blog/[slug]`, `/bn/blog/[slug]`):** True canvas-level distraction-free reading environment (no heavy outer box wrapping the article!), centered editorial header (`max-w-3xl`), wide cinematic cover media (`max-w-5xl`), optimal reading measure (`68ch–72ch`) with generous line-height, refined TOC, reading progress rail, audio reader, Mermaid diagrams, and clean author colophon.

### Admin Studio Re-Architecture
- Unified Obsidian/Paper + Emerald/Violet workspace with sleek `240px` hairline sidebar, grouped vector navigation, live unread badge, ThemeSwitcher, hairline-separated KPI metric strip on Dashboard (instead of generic boxed cards), redesigned Posts Manager, Subscribers, Journal editor, and light/dark parity across all 13 admin screens without disrupting any backend API, auth, or `PostEditor` AI/Cloudinary/scheduling logic.

---

## 3. Execution Checklist

- [x] **Milestone 1:** Architectural design direction & updated `REDESIGN_PLAN.md`
- [x] **Milestone 2:** New typography (`Space Grotesk`, `Plus Jakarta Sans`, `JetBrains Mono`) & Obsidian/Paper + Emerald/Violet design system (`layout.tsx`, `globals.css`, `tailwind.config.js`, `Navbar.tsx`, `Footer.tsx`, `NewsletterSection.tsx`, `ThemeSwitcher.tsx`, `ScrollProgress.tsx`)
- [x] **Milestone 3:** Ground-up Homepage re-architecture (`home-page-content.tsx`, `Hero.tsx`, `Projects.tsx`, `ProjectCard.tsx`, `SkillsInteractive.tsx`, `About.tsx`, `GitHubSection.tsx`, `Achievements.tsx`, `TimelineSection.tsx`, `Contact.tsx`, `ReviewForm.tsx`)
- [x] **Milestone 4:** Secondary public pages redesign (`/links`, `/journal`, `/newsletter`, `not-found.tsx`, plus dual-theme token parity for `/services` & `/work`)
- [x] **Milestone 5:** Editorial Blog Publication & Distraction-Free Reading Room (`/blog`, `/bn/blog`, `/blog/[slug]`, `/bn/blog/[slug]`, `BlogCard.tsx`, `LiveBlogList.tsx`, `TableOfContents.tsx`, `ReadingProgressBar.tsx`)
- [x] **Milestone 6:** Admin Studio Experience redesign (`login`, `layout`, `AdminNav`, `AnalyticsClient`, `posts`, `subscribers`, `journal/new`, plus unified studio styling across all admin screens)
- [x] **Milestone 7:** Full QA (`npx tsc --noEmit`, `npm run build`, SEO/GEO check), `WORK_LOG.md` update, and push to `origin/portfolio_complete_redesign`
