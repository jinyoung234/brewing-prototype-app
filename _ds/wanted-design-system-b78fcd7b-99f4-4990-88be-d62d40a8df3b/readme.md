# Wanted Design System

A reusable design system for **Wanted (원티드)** — the Korean career platform by Wanted Lab. This project packages Wanted's brand foundations (color, type, the gradient symbol), low-level tokens, reusable React UI primitives, and full-screen product recreations so design agents can produce on-brand Wanted interfaces and assets.

> **Language note:** Wanted is a Korean-first product. Product copy in components, cards, and UI kits is written in Korean (with the occasional English loanword), matching the source. The system itself (token names, docs) is in English.

---

## Sources

- **Figma:** "Wanted Design System (Community)" — the community-published Wanted design file. Tokens (Color/Atomic, Color/Semantic, Typography, Spacing) and components were transcribed from this file's variable collections and component set.
- **Fonts:** [Pretendard](https://github.com/orioncactus/pretendard) (open-source, the primary UI/body face) and [Wanted Sans](https://github.com/wanteddev/wanted-sans) (Wanted's open-source brand face) — both loaded from jsDelivr.
- **Icons:** Wanted ships a proprietary icon set that is **not** CDN-distributed. This system substitutes **[Lucide](https://lucide.dev)** (matched ~1.5px rounded-stroke style). See ICONOGRAPHY below. *(Flag: substituted — swap for real Wanted glyphs if the SVGs are provided.)*

> The reader is not assumed to have access to the Figma file; everything needed is transcribed into this project.

---

## Products

The Wanted ecosystem spans several surfaces (sub-brand wordmarks live in `assets/logos/`):

| Product | What it is |
| --- | --- |
| **Wanted** | The flagship — job matching with a referral/reward model, company pages, career content. |
| **Wanted Gigs** | Freelance / project marketplace. |
| **Wanted Space** | HR SaaS (ATS, people ops). |
| **Wanted Agent** | AI career/recruiting assistant. |

The flagship **Wanted** job platform is recreated as a UI kit under `ui_kits/wanted/`.

---

## CONTENT FUNDAMENTALS

How Wanted writes.

- **Language & address.** Korean-first. Addresses the user politely with the **-요/-세요** register (해요체) — friendly but respectful, never stiff 합니다체 and never blunt 반말. Example CTAs: `지원하기` (Apply), `더 보기` (See more), `간편 지원` (Easy apply), `알림 받기` (Get alerts).
- **Voice.** Warm, encouraging, career-optimistic. The brand promise is *"원하는 일을 만나다"* — "meet the work you want." Copy frames the user as the protagonist of their career, not a job-seeker begging.
- **Casing.** Korean has no case. Latin loanwords/labels are typically Title or sentence case (`React`, `정규직`, `D-3`). Avoid ALL-CAPS shouting except tiny eyebrow labels.
- **Numbers & status.** Heavy use of compact factual chips: deadline countdowns (`D-3`, `상시채용`), reward amounts (`합격보상금 500만원`), counts on tabs (`포지션 128`). Money in 만원 units.
- **Brevity.** Labels are terse (1–4 syllables). Body copy is plain and scannable, short sentences.
- **Emoji.** Used **sparingly** in marketing/notification contexts, never in core product chrome. Don't lean on emoji as iconography — the icon set covers that.
- **Tone examples.** `원하는 일을 만나다` · `지금 바로 지원해 보세요` · `팀과 함께 성장하는 커리어` · `합격하면 보상금을 드려요`.

---

## VISUAL FOUNDATIONS

The look and feel — answer key here, specifics in `tokens/`.

- **Color vibe.** Crisp, optimistic, **white-dominant**. Primary is a confident electric blue `--blue-50 #0066FF`. Neutrals are a slightly **cool** grey ramp (`--cool-neutral-*`) — never warm/beige. Generous whitespace; color is used as accent, not as fill.
- **The brand gradient.** The Wanted symbol (원, a stylized ㅇ+W) carries the signature **blue → purple → coral** gradient (`--gradient-wanted`, `#0066FF → #7C4DFF → #FF6E5A`). Reserved for the symbol mark and rare hero moments — **not** for backgrounds or buttons. No bluish-purple "AI slop" gradients anywhere else.
- **Type.** Pretendard JP for all UI/body; Wanted Sans for the logotype and big brand display. Tight negative tracking on large sizes (display1 `-0.032em`), loosening to slightly positive on small label/caption sizes for legibility. Bold for display/title, semibold for headings, regular for body.
- **Spacing.** 4px base grid (`--space-2 … --space-80`). Centered content column maxing at `--layout-max-width 1060px` with a 20px gutter.
- **Corners.** Friendly but not bubbly. Chips `8`, buttons & inputs `12`, cards `16`, sheets/modals `20–32`, pills `full`. Radii scale with element size.
- **Borders — the signature.** Hairlines are rendered as **1px inset box-shadows** in the system grey at low alpha (`--border-inset-neutral`, `inset 0 0 0 1px rgba(112,115,124,0.16)`) rather than solid CSS borders — this keeps edges crisp on any background and avoids layout shift.
- **Shadows.** Soft, low, near-neutral. Four levels (`--shadow-emphasize → --shadow-heavy`), each pairing a tight 1px ambient ring with a soft drop. Cards usually sit on the inset hairline (flat) and only **lift** (`--shadow-strong`) on hover when interactive.
- **Backgrounds.** Mostly flat white (`--background-normal`) or a barely-grey alt (`--background-alternative #F7F7F8`). No textures, no full-bleed photo washes in chrome. Imagery appears inside cards (company logos, role thumbnails), generally clean/bright, not grainy or duotoned.
- **Hover / press.** Hover = a step **darker** on solid fills (`primary-normal → primary-strong`) or a faint grey `--fill-normal` wash on ghost/outlined. Press = darker still (`primary-heavy`) **plus** a subtle `scale(0.98)` shrink. Disabled greys the fill and drops to `--label-disable`.
- **Motion.** Quick and unfussy. `--duration-fast 120ms` for state changes, `--duration-normal 200ms` for entrances, standard `cubic-bezier(0.4,0,0.2,1)` easing. No bounces, no decorative loops. Fades and short slides only.
- **Transparency & blur.** Lines/fills are translucent greys so they read on any surface. Blur is reserved for overlay scrims and sticky headers — not a decorative material.
- **Cards.** White surface, `radius-16`, inset hairline (no heavy border), optional hover lift. Content-first, low chrome.
- **Dark theme.** The source system ships a dark theme (inverse tokens are present: `--inverse-background`, `--inverse-label`, `--inverse-primary`). This project implements **light mode**; dark is documented but not fully tokenized here.

---

## ICONOGRAPHY

- **Source set.** Wanted uses a **proprietary line-icon set** (e.g. `chevronRightTightSmall`, `check`, `bookmark`, `search`) — thin (~1.5px), rounded-join, consistent 24px grid. These glyphs are **not** publicly/CDN distributed.
- **Substitute.** This system renders icons via **Lucide** (`<Icon name="…" />`), whose stroke weight and rounded style closely match Wanted's. Load Lucide once per page: `<script src="https://unpkg.com/lucide@latest"></script>`. *(Flagged substitution — replace with exported Wanted SVGs for pixel-fidelity.)*
- **Format.** Icons are **stroked SVG**, sized in px, colored via `currentColor`. No icon **font**, no PNG icons, no emoji-as-icon in product chrome.
- **Unicode.** Not used as iconography. The only "glyph-like" text is status shorthand (`D-3`).
- **Logos.** The Wanted symbol + wordmark are vector (`assets/logos/`), and the gradient symbol also ships as a PNG fallback (`wanted-symbol-gradient.png`). Sub-brand wordmarks (`agent`, `gigs`, `space`) are SVG.

---

## INDEX / Manifest

Root entry point: **`styles.css`** — `@import`s every token + font file (link this one file).

- **`tokens/`** — `fonts.css` (@font-face), `colors.css` (atomic + semantic), `typography.css` (scale + helper classes), `spacing.css` (spacing/radius/shadow/motion).
- **`assets/logos/`** — `wanted-symbol-*`, `wanted-wordmark.svg`, and sub-brand wordmarks (`agent`, `gigs`, `space`).
- **`components/`** — reusable React primitives (each `Name.jsx` + `Name.d.ts` + `Name.prompt.md` + a `@dsCard` HTML per group):
  - `core/` — Button, Tag, Badge, Avatar, Card, Icon
  - `forms/` — Input, Checkbox, Switch
  - `navigation/` — Tabs, SegmentedControl
  - `brand/` — Logo
- **`guidelines/`** — foundation specimen cards (Colors, Type, Spacing, Brand) shown in the Design System tab.
- **`ui_kits/wanted/`** — high-fidelity recreation of the Wanted job platform.
- **`SKILL.md`** — Agent-Skills-compatible entry for using this system in Claude Code.

> Bundle/manifest files (`_ds_bundle.js`, `_ds_manifest.json`, `_adherence.oxlintrc.json`) are **generated** — do not edit.
