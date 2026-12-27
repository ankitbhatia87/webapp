# PUREST definition of done

Go through this before reporting a V1 change as finished. In your report, list anything you could not check and why.

## P: Performance
- [ ] No new heavy library loads during server rendering. Client-only libraries (e.g. three.js) use `next/dynamic` with `{ ssr: false }`.
- [ ] Images use `next/image` with sizes. Fonts use `next/font`.
- [ ] `"use client"` sits at the lowest component that needs it.
- [ ] `npm run build` passes, and no new warnings appear.

## U: User-centric
- [ ] The content reads well and is accurate. Copy lives in `data.ts`, not in JSX.
- [ ] It fits the page story: the section is mounted in the right place in `page.tsx`, and its background differs from both neighbours.
- [ ] It uses theme tokens (no fixed light or dark shades) and looks right in both the light and dark theme. The banner's look is unchanged unless the owner asked.

## R: Reach (responsive and accessible)
- [ ] It looks right at 390, 1024 and 1440 px, with no horizontal scroll at 320 px.
- [ ] The section has `id` and `aria-labelledby`, and no `scroll-mt-*` offset. Heading levels follow the outline.
- [ ] Lists, times, buttons and links use semantic elements. Decoration is `aria-hidden`.
- [ ] Nothing is hover-only. Everything works by keyboard, focus is visible (`outline-accent` ring), and the tab order is logical.
- [ ] Text passes WCAG AA contrast in both themes: `text-accent` for small orange text, `GradientText` `OnLight` for large gradient text.
- [ ] Content still appears with `prefers-reduced-motion: reduce`.
- [ ] External links have `rel="noopener noreferrer"` and an sr-only new-tab note.
- [ ] `npm run reach` is clean, if the script exists.

## E: Engineering excellence
- [ ] Existing atoms were reused, or extended with a variant. No near-duplicates.
- [ ] Files follow the layout: `index.tsx`, `interface.ts`, `enum.ts` and `data.ts`.
- [ ] Components use `FC<Props>`, return `ReactElement` and are default-exported. Props carry JSDoc, and each component has a JSDoc saying what and why.
- [ ] No CSS transition on transform or opacity of a Framer-animated element.
- [ ] `npm run lint` and `npx tsc --noEmit` pass.
- [ ] `references/components.md` is updated if an atom was added or changed.
- [ ] Only V1 files changed. Nothing under `src/app/v2/`.
- [ ] **No leftovers.** `scripts/find-unused.py` reports nothing this change made unused. Removed names and paths no longer appear anywhere in the repo. Packages nothing imports were uninstalled. Assets, CSS, config, docs and `components.md` entries that only served removed code are gone. No commented-out code, debug logs or scratch files remain.
- [ ] Older dead code you found but didn't cause is listed in your report, not deleted.

## S: Security
- [ ] No secrets or server-only environment variables in client code. `.env.local` is not committed.
- [ ] Any new or changed `src/app/api/` route that writes data checks the next-auth session.
- [ ] No new dependencies, or the user approved them.

## T: Testability
- [ ] Screenshots at three widths are attached to the PR. Refactors show pixel-identical before and after.
- [ ] The branch `feature/<KEY>-<n>-<slug>` was created from a freshly pulled `main`.
- [ ] Before committing, you handed over to the developer (what changed, how to test it locally, what you verified) and waited. The developer tested this exact change and approved the commit. You asked again before pushing and opening the PR.
- [ ] The commit subject starts with the real issue key, `<KEY>-<n>: …`. The key came from the user, Jira or the repo history, never a guess.
- [ ] The PR and Jira issue are linked, and the issue stays In Progress until the PR merges.
- [ ] Follow-up ideas are noted for the user as possible tickets in the `<KEY>` project.
