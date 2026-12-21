# Project memory

## Product intent & audience

- Marketing/landing page (Vite + React + Tailwind) for a cleaning service brand ("Meet your clean" CTA, Reviews, About, How it works sections, quote request form).
- Audience: general consumers; page must be production-quality and fully featured.

## Brand personality & voice

- Clean, fresh, approachable; copy tone friendly and benefit-focused.

## Visual design & UX direction

- **Palette:** two greens — fresh green (icons, labels, highlights) and deep dark green (hero, reviews background, footer). Warm gold is the confirmed accent across the whole page, including About ("Care in every clean" badge) and How it works (numbered dots).
- **Primary CTA buttons are deep dark green** — header "Get a free quote", "Meet your clean", and form submit all unified to dark green with slightly darker hover + lift effect (explicit user fix; do not revert to fresh green).
- **Headings are black** (including highlighted words like "effortless", "lighter?").
- **Subtitle style:** section labels (What we do, Why ClearNest, etc.) have no dash/prefix decoration.
- Logo: custom SVG mark (dark green rounded square, white nest, gold leaf, green leaf) in header and footer.
- Typography: hero heading max ~50px; restrained heading sizes overall.
- Buttons: uniform padding/sizing across all CTAs — recurring pain point; check consistency on any new CTAs.
- **Motion — directional scroll reveals (user requested):** elements slide in from left/right/top/bottom with a smooth fade into place. Directional layout: Services header from left, cards alternate left/up/right; About image from left, text from right; How it works heading from top, steps left/up/right; Reviews & FAQ text from left, cards/answers from right; Quote text from left, form from right. Always respect `prefers-reduced-motion`.

## Decisions, constraints & rationale

- Two-green + gold palette settled; gold explicitly approved ("on green yellow looks good").
- Dark green as the single primary button color is an explicit user directive — all main action CTAs should default to it going forward.
- Black headings and dash-free subtitles are explicit user directives — do not revert.
- Tailwind-only styling, Lucide icons, no extra UI packages; `@/` path alias (per `.bolt/prompt`).
- Hero heading ~50px max is settled — don't revert to larger display sizes.
- User explicitly wants varied directional entrance animations (not just upward fade) — preserve the per-section direction assignments when touching animations.

## Open questions & assumptions

- Exact green/gold hex values not pinned down.
- Whether animations should extend to nav/footer is undecided.
- Fresh green's remaining role (labels/icons only?) may need clarification as buttons consolidate to dark green.