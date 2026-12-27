---
name: v1-development
description: Use for any new development on the webapp-next portfolio's V1 site (served at `/`), including new sections or features, components, copy and content changes, styling, animation, bug fixes and refactors anywhere under src/app outside src/app/v2. Covers the ticket → branch → build → verify → PR workflow, where files go, the atomic component conventions, light/dark theme tokens and WCAG contrast rules, motion rules, and the PUREST definition of done. Do not use for V2 (src/app/v2) unless the user explicitly asks for V2 work.
metadata:
  project: webapp-next
---

# V1 development

V1 is the live portfolio at `/`: `src/app/page.tsx` assembles sections from `src/app/features/*`, which are built from shared atoms in `src/app/components/*`. The site advertises the six **PUREST** principles (Performance, User-centric, Reach, Engineering excellence, Security, Testability). This skill holds every change to the same standard.

Supporting files (read them when the step calls for it):

- [references/components.md](references/components.md): catalogue of existing atoms and their props. **Read it before writing any UI.**
- [references/templates.md](references/templates.md): copy-ready skeletons for a section, a feature sub-component and an atom.
- [references/checklist.md](references/checklist.md): the PUREST definition of done. Go through it before you report a change as finished.
- [scripts/find-unused.py](scripts/find-unused.py): lists modules nothing imports. Run it during the clean-up in §7.

## 0. Before writing code

1. **V1 only.** Work in `src/app/page.tsx`, `src/app/features/`, `src/app/components/`, `src/app/hooks/`, `src/app/utils/` and `src/app/globals.css`. Never edit `src/app/v2/**` unless the user asks for it. Ideas from V2 may be *ported* into V1.
2. **This is not the Next.js you know.** The project runs Next.js 16.5, which has breaking changes. Before you use any Next API (routing, metadata, `next/image`, `next/font`, caching, server vs client components, route handlers), read the relevant guide in `node_modules/next/dist/docs/` and heed its deprecation notices.
3. **Reuse first.** Check `references/components.md`. If an atom nearly fits, extend it with a variant rather than making a near-duplicate.
4. **Have a ticket.** Every change is tracked in Jira (see §1).

## 1. Workflow

1. **Find the Jira project key.** Don't assume a key. Below, `<KEY>` stands for the project key and `<KEY>-<n>` for a full issue key such as `PROJ-42`. Work the key out in this order, and use the first answer you find:
   1. The issue key the user gave you. The key is everything before the hyphen.
   2. The Jira project the user named. Look up its key in Jira.
   3. The key used in this repo's recent history:
      ```bash
      git log origin/main --format=%s -30 | grep -oE '^[A-Z][A-Z0-9]+-[0-9]+' | cut -d- -f1 | sort | uniq -c | sort -rn
      git branch -a | grep -oE '[A-Z][A-Z0-9]+-[0-9]+' | cut -d- -f1 | sort | uniq -c | sort -rn
      ```
      Use the key only if it's clearly dominant.
   4. If you find no key, or more than one plausible key, ask the user. Never invent one.
2. **Ticket.** Pick up the user's issue, or create one in the `<KEY>` project: a Story for a feature, a Bug for a defect, a Task for a chore. Use the issue types and statuses the project actually has, typically To Do → In Progress → Done. Move the issue to In Progress when you start. If your agent has no Jira access, ask the user for the issue key.
3. **Branch: always from a freshly pulled `main`.** Before creating any new branch, run:
   ```bash
   git status --porcelain --untracked-files=no   # must print nothing
   git switch main
   git pull --ff-only origin main
   git switch -c feature/<KEY>-<n>-<short-slug>
   ```
   - The slug is a few lowercase words separated by hyphens, e.g. `feature/PROJ-18-milestones`.
   - **If there are tracked changes (staged or modified files), stop and ask.** They may belong to other work in progress. Never stash, discard or commit them, and never carry them onto the new branch.
   - **Untracked files that aren't yours don't block the branch** (e.g. `AGENTS.md`, which `next dev` regenerates). Leave them untracked. Stage only your own files by path (`git add <path>…`), never with `git add -A` or `git add .`.
   - **If the pull isn't a fast-forward** (local `main` has diverged from `origin/main`), stop and ask. Never reset, rebase or force anything to make it fit.
   - Use one branch per issue. Never add work to an earlier issue's branch. Only when resuming the *same* issue, switch to its existing branch instead of making a new one.
4. **Build** following §2–§6.
5. **Clean up** following §7. Remove everything the change made redundant, so no leftovers ship.
6. **Verify** following §8 and `references/checklist.md`. Verifying after the clean-up proves nothing you removed was still needed.
7. **Stop for the developer to test.** Don't commit yet. Leave the changes uncommitted on the branch and hand over to the developer, who tests them locally first. Your handover gives:
   - **What changed:** the files, and what the visitor will see differently.
   - **How to test it:** the URL and section to open (with `npm run dev`; if a dev server is already running, use it, and don't stop one you didn't start), the widths to try, and the interactions to check (keyboard, reduced motion, edge cases).
   - **What you already verified** in §8, and anything you couldn't check.
   - **One question:** may I commit once you've tested it?

   Then wait. Commit only after the developer says they've tested the change and asks you to commit. If they report a problem, fix it, then go through §5–§6 and this step again.
   - Approval covers only the change the developer tested. If you change anything after they approve, stop and ask again.
   - An earlier "commit it" in the conversation, or a general instruction to keep going, doesn't approve a later change.
8. **Commit** after the developer approves.
   - Stage only the files you changed, by path.
   - Subject: `<KEY>-<n>: <Imperative summary>`, up to about 72 characters, e.g. `PROJ-11: Add philosophy section to V1 after the banner`. Use the issue key exactly as Jira shows it, in uppercase.
   - Body wrapped at about 72 characters: what changed for the visitor, which atoms were used or added, and any accessibility, contrast or motion decisions with their reasons.
   - Add any attribution trailer your own agent's instructions require.
9. **Pull request: ask again.** Committing doesn't mean the change is ready for review. Ask before you push the branch and open the PR into `main`. Use the same title as the commit. In the description give a summary, before/after screenshots at 1440, 1024 and 390 px, the checks you ran, and the issue key. **Never merge.** The owner merges.
10. **Record.** Comment on the Jira issue with the commit hashes and PR link. Leave the issue In Progress until its PR merges, then move it to Done.
11. **Deploy: don't.** Merges to `main` do not deploy (`vercel.json`). The owner releases production with `npm run deploy:prod` or from the Vercel dashboard. Never run a deploy unless asked.

## 2. Where code goes

```
src/app/
├── page.tsx                      # mounts V1 sections in page order
├── components/<Name>/            # shared atoms and molecules
│   ├── index.tsx                 #   default-exported component
│   ├── interface.ts              #   <Name>Props
│   └── enum.ts                   #   variants/tones (only if it has them)
├── features/<Feature>/           # one page section
│   ├── index.tsx                 #   the section
│   ├── data.ts(x)                #   content (data.tsx only if it holds JSX)
│   ├── interface.ts / enum.ts    #   feature-level types
│   └── components/<Sub>/         #   parts used only by this feature
│       ├── index.tsx
│       └── interface.ts
├── hooks/                        # shared hooks, e.g. useMediaQuery, useTheme (hydration-safe)
└── utils/motion.ts               # motion tokens (EASE_OUT)
```

- Promote a feature sub-component to `components/` once a second feature needs it.
- Import across folders with the alias (`@/app/components/Card`). Import within a feature with relative paths (`./components/PrincipleCard`).
- Copy, lists and numbers go in `data.ts` as typed `SCREAMING_SNAKE_CASE` constants, never hard-coded in JSX.
- Mount a new section in `src/app/page.tsx` at its place in the page story.

## 3. Code conventions

- Component signature: `const Name: FC<NameProps> = ({ … }: NameProps): ReactElement => ( … );` with `export default Name;`.
- Props live in `interface.ts`. Document every prop whose meaning, units or default isn't obvious with a JSDoc comment, e.g. `/** Seconds. Ignored for reduced-motion visitors. */`.
- **Variants:** a string `enum` in `enum.ts`, plus a `Record<Enum, string>` class map called `VARIANT_CLASSES` or `TONE_CLASSES`. Set the default in the destructuring (`variant = CardVariant.Elevated`) and document each enum member.
- Every visual component accepts `className = ""` and appends it last: `` `${VARIANT_CLASSES[variant]} ${className}` ``.
- Add `"use client"` only when the file uses hooks, Framer Motion or event handlers. Pure presentational atoms (Heading, Text, Tag, Eyebrow, GradientText) have none. Keep the client boundary as low as possible in new code.
- Put a JSDoc comment above every component saying what it is and anything a reader would not guess, such as layout tricks or accessibility reasons. Comments explain *why*.
- Module constants go at the top: `const HEADING_ID = "purest-heading";` and external URLs.
- List keys come from stable data (`principle.letter`, `milestone.from`), never the array index.
- TypeScript is strict: no `any`, no non-null assertions to silence errors.
- Use Tailwind for styling. Inline `style` only for values computed at runtime (e.g. `gridRowStart`).
- Match the surrounding formatting: double quotes, semicolons, 2-space indent, no trailing commas in object literals.

## 4. Visual design

- **Light and dark themes (ABP-13, ABP-34).** V1 follows the visitor's system theme (`prefers-color-scheme`) unless they pick Light or Dark with the theme toggle in the rail or mobile menu, which pins `data-theme` on `<html>` and remembers it (`utils/theme.ts`, `hooks/useTheme`; a head script in the root layout applies it before first paint). Colour with the theme tokens in `globals.css` (each a `light-dark(light, dark)` value in `:root`, exposed by `@theme`), never with fixed light or dark shades, so one set of classes works in both themes:
  - Section backgrounds: alternate `bg-page`, `bg-page-subtle` and `bg-page-muted` so neighbouring sections separate.
  - Cards and panels: `bg-surface`; chips and hover fills: `bg-chip`; frosted over photos: `bg-glass`.
  - Text: `text-ink` for headings, `text-ink-body` for body, `text-ink-muted` for muted, `text-ink-secondary` between ink and body, `text-ink-faint` for decoration only.
  - Borders: `border-line`, `border-line-strong`.
  - Orange: `text-accent` for small orange text and focus rings; `bg-accent-soft`, `bg-accent-tint`, `border-accent-line`, `border-accent-line-strong` for soft fills and borders. Code syntax and good results: `text-accent-gold`, `text-success`.
  - Colours that don't change between themes stay as plain classes: the orange-400 buttons with slate-950 labels, the brand gradient (`from-brignt-orange to-amber-600`), and the photography page, Lightbox and footer, which are dark by design.
  - New colour need? Add a token with a light and a dark value (check both for contrast) rather than a one-off shade.
  - Check every change in both themes (emulate `prefers-color-scheme`, or use the toggle). The banner (dotted texture, frosted floating cards) follows the theme; ask before changing its look.
- **Section shell:** `px-6 py-16 lg:px-32 lg:py-24`, with content in `mx-auto max-w-7xl` (or `max-w-5xl` for narrow, reading-heavy content), opened by `SectionHeader`. See `references/templates.md`.
- **Typography comes from atoms.** Don't use raw font classes. `Heading` Display (Outfit, `font-display`) titles sections and `Heading` Title (Poppins Medium) titles cards. `Text` Lead and Body set paragraphs, and `Eyebrow` sets labels.
- **Brand colours:** `brignt-orange` (#f83600; the misspelling *is* the token name, so use it as spelled), `bright-yellow` (#facc22) and `custom-orange` (#FF9900), defined in `globals.css` `@theme`.
- **Contrast (WCAG AA) in both themes:**
  - Small orange text: `text-accent` (orange-700 in light, orange-400 in dark). Raw `orange-400` fails on white.
  - Large gradient text: `GradientText` with its default `OnLight` tone (bright orange → amber-600), which passes on every page and surface colour in both themes. The `Brand` tone (orange → yellow) is for always-dark backgrounds only.
  - Tags: `Tag` tones `Accent` and `Neutral`, which both pass for small text in both themes.
- **Responsive, mobile-first.** Lay out for 390 px first, then add `sm:`, `md:`, `lg:` and `xl:`. Typical grid: `grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6`. Check 390, 1024 and 1440 px.

## 5. Motion

- Use `Reveal` for scroll-in (fade, optional rise via `distance`), `Float` for gentle bobbing, and the `EASE_OUT` token from `utils/motion.ts`. Don't hand-roll `motion.*` when `Reveal` fits.
- V1 reveals replay each time an element scrolls into view (`once={false}`, the default). Keep that unless asked otherwise.
- Stagger grid items by column: `delay={(index % columns) * 0.08}`.
- **Never put a CSS transition on `transform` or `opacity` on an element Framer Motion animates.** Tailwind's bare `transition` class does that, and the motion lags. Limit transitions to what changes: `transition-colors`, or `transition-[border-color,box-shadow]`.
- **Reduced motion:** `Reveal` already handles it. Custom Framer motion must check `useReducedMotion()`, and CSS animations take the `motion-safe:` prefix (e.g. `motion-safe:animate-ping`).

## 6. Accessibility, performance and security

**Reach (accessibility)**
- Each section is `<section id="…" aria-labelledby={HEADING_ID}>` (via `Reveal as={RevealElement.Section}`). `SectionHeader` puts that id on its h2. Don't add a scroll offset (`scroll-mt-*`): nothing is fixed over the top of the page, so menu links should land exactly on the section (ABP-31).
- The page has one h1 (the banner). Heading levels follow the outline: `Heading`'s `as` sets the level and `variant` sets the look.
- Use semantic markup: `ul`/`ol`/`li` for lists, `<time dateTime>` for dates, `<button>` for actions and `<a>` for navigation.
- Hide decoration from screen readers: `aria-hidden` on purely visual elements, and `GradientText decorative` for ornamental letters.
- **Nothing may be hover-only.** Content and actions must work by touch, keyboard and screen reader.
- Show focus: `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent`. Never remove an outline without giving a replacement.
- External links: `target="_blank" rel="noopener noreferrer"` plus `<span className="sr-only">(opens in a new tab)</span>`.
- Modals: use the `Dialog` atom (native `<dialog>`, with focus trap and focus return).

**Performance**
- Images use `next/image` with explicit sizes and meaningful `alt` text. Fonts use `next/font` (see `layout.tsx`).
- Load heavy client-only libraries (e.g. three.js) with `next/dynamic` and `{ ssr: false }`.
- Read viewport size with `hooks/useMediaQuery`, which is hydration-safe, rather than reading `window` during render.
- Ask before adding a dependency.

**Security**
- Keep secrets out of client code. Use environment variables in server code only; `NEXT_PUBLIC_` is for values that may be public. Never commit `.env.local`.
- Route handlers in `src/app/api/` that change data must check the next-auth session.

## 7. Clean up leftovers

Every change finishes by removing what it made redundant, **in the same change**. Don't leave it for later.

**What counts as a leftover.** Anything that only existed for code you removed or replaced:
- Files: components, sub-components, hooks, utils, and whole feature folders.
- Code: types and interfaces, enum members, constants, `data.ts` entries, props nothing passes any more, imports.
- Assets: images, fonts, animation JSON and PDFs in `public/` or `src/app/assets/`.
- Styles: `globals.css` rules, keyframes, `@theme` tokens, `@font-face` blocks and utility classes nothing uses.
- Packages: npm dependencies nothing imports. Remove them with `npm uninstall <pkg>` so the lockfile updates too.
- Config: variables in `.env.example`, entries in `next.config.ts`, and scripts in `package.json`.
- Docs: README mentions, and entries in this skill's `references/components.md`.
- Debris: commented-out code, `console.log`, TODOs you resolved, temporary screenshots, and scratch files you created.

**How to find them.**
- Run the bundled scan. It lists V1 modules under `src/` that nothing imports, and skips Next.js entry files and V2:
  ```bash
  python3 .agents/skills/v1-development/scripts/find-unused.py
  ```
- For each thing you removed, search the repo for its name **and** its path. Assets in `public/` are referenced by URL (`"/images/…"`), not by import, so the scan can't see them:
  ```bash
  grep -rn "<name-or-path>" --exclude-dir={node_modules,.next,.git} .
  ```
- For a package, `npm ls <pkg>` shows whether anything else still depends on it.

**Rules.**
- Delete tracked files with `git rm` so the deletion is part of the commit.
- Remove only what *this change* made redundant, or what the user asked you to remove. If you find older dead code that this change didn't cause, list it in your report as a suggested ticket and leave it in place.
- **Never delete files you didn't create that git doesn't track.** They may be someone else's work in progress.
- Never remove anything under `src/app/v2/`, even if it looks unused.

*Example:* the change that replaced the Lottie icons with inline SVG removed the animations, so it should also have removed `react-lottie`, `@types/react-lottie`, `public/lotties/`, `utils/lotties.ts`, the card type that described the old icons, and the README lines. Instead, all of that except `utils/lotties.ts` had to be cleaned up later in a separate ticket.

## 8. Verify

Run these before calling a change done, and report the results faithfully. If something fails or you skipped it, say so.

```bash
npm run lint
npx tsc --noEmit
npm run build
```

Then look at the change in the running app (`npm run dev`, http://localhost:3000):
- Take screenshots at **1440, 1024 and 390 px**, in both the light and dark theme (emulate `prefers-color-scheme`: DevTools > Rendering, or Playwright's `colorScheme`). For refactors that should change nothing visible, compare before and after; they should be pixel-identical.
- Tab through the new UI by keyboard and confirm the focus is visible and the order makes sense.
- Emulate `prefers-reduced-motion: reduce` and confirm the content still appears.
- If `npm run reach` exists (the PUREST+ Reach accessibility checker; it needs the dev server running), run it and fix what it reports. A missing script isn't a failure.

Finish with `references/checklist.md`.

## 9. Known pitfalls

- **Global heading CSS beats Tailwind (ABP-17).** The `h1`–`h3` rules in `globals.css` are unlayered, so their `font-size` and `padding-bottom` override Tailwind utility classes on headings. Check computed styles in the browser. Don't patch around it with `!important`; mention ABP-17 instead.
- `ABWButton`'s `type` prop selects the *variant* (`ButtonType.Primary`), not the HTML button type. The inner `Button` always renders `type="button"`. The legacy Button also removes focus outlines, so add `focus-visible` styles when you touch it.
- `Card` renders a `motion.div`. Animate it with its motion props or wrap it in `Reveal`, but not both on the same element.
- The `HeadingVariant.Display` doc comment still says "Glorify". The font has been Outfit since ABP-16.
- `AGENTS.md` contains a block that `next dev` regenerates. Leave that block alone.

## 10. Ask first, or leave alone

- **ABP-14 design-system next steps are parked:** colour tokens, a `cn()` helper, a barrel export, a component catalogue page and visual-regression tests. Keep building from the existing atoms, but don't start these unless the user asks.
- Restyling the banner, any V2 change, new dependencies, deploys, merging PRs.

When you finish, suggest improvements you noticed but did not make. The owner welcomes them, and they can become new tickets in the `<KEY>` project.
