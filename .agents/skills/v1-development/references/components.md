# V1 component catalogue

The shared atoms in `src/app/components/`. Reuse these before writing new UI. Import a component from `@/app/components/<Name>` and its enum from `@/app/components/<Name>/enum`.

If something here is out of date, the source file is the truth. Update this catalogue in the same change that adds or alters an atom.

## Layout and surfaces

| Component | Props (defaults) | Use for |
|---|---|---|
| `Card` | `variant?: CardVariant` (`Elevated`), `className`, plus Framer `initial` / `whileInView` / `transition` | Any boxed content. Renders a `motion.div`. |
| `SectionHeader` | `eyebrow: string`, `title: ReactNode`, `description?: ReactNode`, `headingId: string`, `className` | Opens every section: eyebrow, h2 Display heading and lead paragraph, rising in on scroll. |
| `CodeWindow` | `children` (pre-highlighted spans), `className` | Faux editor window. Colour its syntax spans with theme tokens (`text-accent`, `text-accent-gold`, `text-success`, `text-ink-body`). Used in the banner. |
| `Dialog` | `open`, `onClose`, `children`, `ariaLabel?` / `ariaLabelledBy?` | Accessible modal on native `<dialog>`: focus trap, Escape, focus return. Children draw the overlay and panel. |
| `Lightbox` | `photos`, `currentIndex`, `isOpen`, `onClose`, `onNext`, `onPrev` | Photo viewer (photography page). |

`CardVariant`:
- `Elevated`: `surface` with a strong shadow (the original V1 card).
- `Outlined`: `surface` with a light border and soft shadow, and an orange border on hover. **The default choice for sections.**
- `Glass`: frosted panel (`glass` fill: 75% white in light, 85% surface in dark; blur; `line-strong` border), for floating over photos (the banner's floating cards). Keep small text inside it `ink-body` or stronger.

## Typography

| Component | Props (defaults) | Notes |
|---|---|---|
| `Heading` | `variant: HeadingVariant` (required), `as?: "h1"–"h4"` (`h2`), `id?`, `className` | `Display`: Outfit, 4xl → 6xl, `ink`, for section titles. `Title`: Poppins Medium xl, for cards. The look is independent of the level. |
| `Text` | `variant?: TextVariant` (`Body`), `className` | Renders a `<p>`. `Lead`: Euclid light, lg, `ink-body`. `Body`: `ink-body`, relaxed. |
| `Eyebrow` | `children`, `className` | Small uppercase `accent` label (passes AA in both themes). |
| `GradientText` | `tone?: GradientTone` (`OnLight`), `decorative?: boolean` (`false`), `className` | Inline gradient span. `OnLight`: bright orange → amber-600, passes in both themes (the default). `Brand`: orange → yellow, for always-dark backgrounds only. `decorative` sets `aria-hidden`. |
| `Tag` | `tone?: TagTone` (`Accent`), `className` | Rounded pill label. `Accent`: `accent` on `accent-soft`. `Neutral`: `ink-body` on `page-subtle`. Both pass AA in both themes. |

## Motion

| Component | Props (defaults) | Notes |
|---|---|---|
| `Reveal` | `as?: RevealElement` (`Div`; also `Section`, `Header`, `Ul`, `Li`), `distance?` px (`0`), `duration?` s (`0.8`), `delay?` s (`0`), `amount?` 0–1 (`0.3`), `once?` (`false`), `id`, `className`, `aria-labelledby` | Fade, plus an optional rise, on scroll into view, using `EASE_OUT`. Respects reduced motion. Use `as={RevealElement.Section}` with `amount={0}` for a section shell. |
| `Float` | `duration` s (required), `delay?`, `distance?` px, `className` | Endless gentle bob, e.g. for floating cards. |

Token: `EASE_OUT = [0.22, 1, 0.36, 1]` in `src/app/utils/motion.ts`. Add new motion tokens there.

## Actions and links

| Component | Props | Notes |
|---|---|---|
| `ABWButton` (`components/Button`) | `type: ButtonType` (`Primary`, `Secondary`, `Tertiary`, `IconButton`), `onClick`, `disabled`, `className` | Legacy. `type` is the variant, not the HTML type. Primary: orange-400 fill and 1px border with a slate-950 label (about 8:1), white hover sweep, label orange-700 on hover. Secondary: orange-400 outline and label for dark backgrounds, label slate-950 on the orange hover sweep. The inner button removes focus outlines, so prefer `ButtonLink` for calls to action that navigate. |
| `ButtonLink` (`components/ButtonLink`) | `href`, `children`, `external?` (`false`), `className` | A real `<a>` styled as the Primary button (classes shared through `components/Button/styles.ts`), with a visible focus ring. The shared Primary classes include a 1px orange-400 border, which keeps the edge visible on hover over light backgrounds. `external` opens a new tab with `noopener noreferrer` and adds the sr-only new-tab note. |
| `ABWLink` (`components/Link`) | `href`, `target`, `title`, `children: ReactElement` | Legacy link wrapper. |

For a call-to-action link, use `ButtonLink` so it matches the site's other buttons (see `features/Milestones/components/NowCard`). Never wrap a `<button>` in a link.

## Other

- `Image` (`src`, `alt`, `className`), `Icons` (`parentClassName`, `className`, `width`, `height`), `Loader`, and `AuthProvider` (next-auth session provider in the root layout).
- `V1Chrome` wraps V1 routes with the `Navigation` and `Footer` features. V2 routes skip it. `Navigation` is a right-side icon rail from lg and a floating menu button with a full-screen `<dialog>` menu below; its items live in `features/Navigation/data.tsx`. A new section that should appear in the menu needs an entry in `SECTIONS` there (its `id` must match the section's element id). Rail entries draw with `RailPill` inside an element with `RAIL_CONTROL_CLASSES` (links in `RailItem`, the theme button in `ThemeToggle`). `ThemeToggle` (variants `Rail`, `Menu`) steps System → Light → Dark; its labels and icons are `THEME_OPTIONS` in `data.tsx`.

## Hooks (`src/app/hooks/`)

- `useActiveSection(ids): string | null` is a scroll-spy: the id of the listed section crossing the middle of the viewport, keeping the last one between sections. Used by `Navigation` to highlight the current item.
- `useTheme(): { theme, setTheme }` gives the visitor's `ThemeChoice` (`utils/theme.ts`) and a setter that applies, remembers and broadcasts it (other tabs follow). Hydration-safe: reports System until after hydration; the head script has already applied the real theme, so render nothing theme-critical from it.
- `useMediaQuery(query): boolean` is hydration-safe: it reports `false` on the server and on the first client render. Never read the viewport during render instead (the old `utils/match-media` did, and caused the Banner hydration error fixed in ABP-10).

## Feature examples to copy from

- `features/Philosophy`: the simplest complete section. Shell, SectionHeader, a data-driven grid of cards with a staggered Reveal.
- `features/Milestones`: a richer section with feature enums, alternating layout, a scroll-linked progress line and a CTA card.
- `features/Banner/components/FloatingCards`: one large component split into small typed parts, with content in `data.tsx`.
