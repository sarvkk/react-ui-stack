---
name: react-ui-stack
description: >-
  Use for React or Next.js UI work: building, changing, reviewing, or debugging pages, screens,
  dashboards, landing pages, SaaS or chat UIs, and interactive components (button, form, dialog,
  drawer, popover, select, toast, command palette / cmd+K, data table, sidebar, charts, OTP input,
  animated numbers, hero or background effects). Load whenever choosing UI libraries or a stack
  ("which UI library / component library / what stack"), when mentioning shadcn/ui, Base UI, Radix,
  Sonner, Vaul, cmdk, NumberFlow, Beautiful UI, Magic UI, Aceternity UI, Rare UI, ShitUI (formerly
  RareUI) or 21st.dev, when designing or editing UI copy, layout, or interaction, and before
  hand-rolling any interactive component, even if no library is named.
---

# React UI Stack

Choose UI libraries deliberately instead of hand-rolling components or installing whatever comes to mind. This skill gives a default stack for most projects, a precedence order for picking between libraries, pointers for edge cases, and the enforceable UI rules in `references/design-rules.md`.

## When to use

Load this skill whenever a React or Next.js task involves picking a UI library, adding components, designing or editing a screen, or deciding whether to install vs. hand-roll an interactive control — including one-line "which library for X" questions. It owns UI library and component stack choices plus the UI rules in `references/design-rules.md`, and composes cleanly alongside any separate animation or React performance skills you use.

Facts here were re-verified on 20 December 2026 against primary sources (library docs, repositories, npm, pricing pages). This area moves fast, so re-check docs (web search) for anything version-, price- or count-sensitive before stating it as fact. Commands below use `pnpm`; swap in `npm`/`npx`, `yarn`, or `bun`/`bunx` to match the project's lockfile.

The selection principle comes from Emil Kowalski's `pick-ui-library` skill: **match the task, not the library the user happened to name**, and **check what is already installed first**. "I need a dropdown" is a primitives task whatever library was mentioned.

## Project mode (decide first)

Before choosing libraries or writing JSX, work out which mode applies.

**Existing project** (a `package.json`, `components/`, `globals.css` or a Tailwind config is present):

1. Read the existing tokens (CSS variables, Tailwind theme, `next/font` setup) and the components already in use.
2. Look at 2-3 representative screens and note the biggest inconsistencies (including `references/design-rules.md` violations on screens in scope).
3. Keep what works. Existing tokens, brand colors, fonts and component APIs win over anything in this skill.
4. Change only the problem areas, check that neighbouring screens still look consistent, and propagate UI fixes to sibling pages within the task's scope without churning untouched screens.

**New project** (nothing exists yet):

1. Infer the product, audience and density (see `references/visual-taste.md`, "Design profile"). Follow established app conventions; on large redesigns, explore ~3 structurally different options before writing code.
2. Write the token sheet and layout spec *before* any JSX, applying `references/design-rules.md`.
3. Pick libraries, install, then build components.
4. Inspect, cut anything non-essential, and remove dead code left behind by deletions.

Infer the mode from the repo. Do not ask the user unless the repo is genuinely ambiguous.

## The default stack (new React + Tailwind project)

| Need | Pick | Notes |
|---|---|---|
| Component foundation | **shadcn/ui on Base UI** | Base UI has been shadcn's default for new projects since July 2026. Radix stays fully supported (`-b radix`); React Aria is a third base (`--base aria`). |
| Primitive not wrapped by shadcn | **Base UI** directly (`@base-ui/react`) | Same maintainers' lineage as Radix; unstyled and accessible. |
| Toasts | **Sonner** | One `<Toaster />`, `toast()` anywhere. shadcn's own Base UI `toast` is the alternative (see matrix). |
| Command palette / cmd+K | **cmdk**, through shadcn `command` | Unstyled, composable. Also works as a combobox. |
| Drawer / bottom sheet | **shadcn `drawer`** | Base UI projects get the Base UI Drawer (not Vaul); Radix projects get the Vaul-based drawer. Vaul only in existing Vaul code or Radix projects. |
| Animated numbers | **NumberFlow** (`@number-flow/react`) | Price, stat, counter, countdown transitions. |
| OTP / verification code | **input-otp**, through shadcn `input-otp` | |
| AI chat / agent UI | **shadcn AI Elements** + **`message-scroller`**, then **Beautiful UI** for polish | Chat, reasoning, tool, plan, confirmation, prompt input. `message-scroller` owns scroll-follow, turn anchoring and jump-to-latest; do not hand-roll it. |
| Marketing / hero effects | **Magic UI**, then **Aceternity UI**, then **Rare UI** or **ShitUI** | Copy-paste animated components. Landing pages, not app chrome. |
| Anything still missing | **21st.dev** | Community marketplace, shadcn registry format. Review code before adopting. |

Why this shape: shadcn gives owned source code with sane defaults, so the foundation never becomes a dependency fight. The dedicated libraries (Sonner, cmdk, NumberFlow, input-otp) each solve one interaction better than a generic component can. The registries are for visual flair, where quality varies, so they sit last.

### Beyond components (folded in from `pick-ui-library`)

These categories come from Emil Kowalski's `pick-ui-library` skill (MIT, upstream commit 82d613b, 17 Dec 2026). Upstream is user-invoked only, so its picks live here too. Full rows and mismatch checks are in `references/decision-matrix.md` §9.

| Task | Pick |
|---|---|
| General charts (static or interactive dashboards) | shadcn `chart`, built on Recharts v3; add `accessibilityLayer` |
| Real-time / streaming charts where points arrive live and the chart scrolls with time | Liveline (`liveline`) only for that view; Recharts stays for the rest. Keep Recharts if it is already installed |
| Data tables | shadcn `table` + TanStack Table (`@tanstack/react-table` v9); `shadcn add data-table` is not a registry item |
| Long lists, large tables, feeds (1,000+ rows) | Virtuoso (`react-virtuoso`, `TableVirtuoso` for tables), before pagination hacks |
| Drag and drop | dnd kit (`@dnd-kit/core`; add `@dnd-kit/sortable` for sortable lists and kanban) |
| Shared state management | zustand |
| Conditional `className` strings | clsx; cva (`class-variance-authority`) for typed, variant-driven Tailwind styling |
| Theme switching / dark mode with no flash on load | next-themes |
| General-purpose animation (springs, layout, enter/exit, gestures) | motion (`motion/react`); plain CSS transitions for a simple hover or fade |
| Animated text, 3D globes, dynamic OG images, syntax highlighting, control panels | torph, Cobe, Satori, shiki, Leva |

## Workflow

1. **Inspect first.** Read `package.json`, `components.json`, the Tailwind version and the framework. Note which primitive layer (Radix or Base UI) and which toast, drawer and animation libraries are already in. An existing choice wins over this skill's defaults, because mixing two libraries for the same job costs more than a slightly worse pick.
2. **Classify the task** by what the interaction is (modal, transient message, action palette, animated value, effect, chart, long list), not by a library name.
3. **Apply the precedence order** below and pick one library.
4. **Recommend or implement.** State the pick, one line of why, the install command, and the gotcha most likely to bite. When implementing, use the library's real API (see gotchas) and follow the project's existing file layout.

If the request is just "which library for X", answer in a few lines. Do not dump the whole table.

## Precedence order

1. Already installed and fit for the job: use it.
2. A shadcn component exists for it (`pnpm dlx shadcn@latest add <name>`): use that, since it follows the project's theme and conventions.
3. A dedicated single-purpose library from the stack (Sonner, cmdk, NumberFlow, input-otp) or a §9 pick (Virtuoso, dnd kit, zustand, next-themes, Liveline for live streams).
4. A Base UI primitive, styled to match.
5. A registry component (Magic UI, Aceternity, Rare UI, ShitUI, 21st.dev, Beautiful UI), only for visual or AI-interface needs that 1-4 do not cover.
6. Hand-roll, only when nothing above fits, and say so.

Never hand-roll a toast, modal, dropdown, select, tooltip, drawer, command menu or chat scroll container. Focus trapping, dismissal, keyboard handling, scroll anchoring and screen-reader behaviour are exactly what these libraries get right.

## Gotchas that agents get wrong

- **`asChild` vs `render`.** Radix uses `asChild`. Base UI uses a `render` prop (`<DialogTrigger render={<Button />}>`). In a Base UI project, writing `asChild` is a bug. Check which layer the project uses before writing any trigger.
- **Do not mix primitive layers** inside one component family. A Base UI project should not gain Radix dialogs by accident. cmdk's own `Command.Dialog` composes Radix Dialog, so prefer shadcn's `CommandDialog` in a Base UI project.
- **The shadcn drawer depends on the base.** Base UI projects get the Base UI Drawer: props `swipeDirection`, `snapPoints`, `render`, no `shouldScaleBackground`/`handleOnly`, and `body { position: relative; }` on iOS Safari. Radix projects get the Vaul-based drawer: `direction` (default `bottom`), `asChild`, `shouldScaleBackground` and the rest of Vaul's API. Check `components.json` before writing props.
- **cmdk does not listen for cmd+K for you.** Add the keydown listener yourself. Give every item a unique `value`. Keep `open` false on the server to avoid hydration mismatches. It is a client component.
- **NumberFlow** needs `font-variant-numeric: tabular-nums` and does not support scientific notation, non-Latin digits or RTL locales. Fall back to plain text there. Wrap related numbers in `<NumberFlowGroup>`.
- **Sonner**: render `<Toaster />` once at the root. Do not run Sonner and shadcn's `toast` side by side.
- **Chat scrolling is a solved problem.** Use shadcn `message-scroller` (`MessageScrollerProvider autoScroll`, `MessageScrollerItem messageId scrollAnchor`, `MessageScrollerButton`, `defaultScrollPosition="last-anchor"`, hooks `useMessageScroller`, `useMessageScrollerScrollable`, `useMessageScrollerVisibility`) instead of hand-rolled `scrollTop` math, `ResizeObserver` or sticky-bottom hooks. For enormous transcripts, virtualize with `@tanstack/react-virtual` inside `MessageScrollerViewport` as its docs show.
- **Long lists need Virtuoso.** Cap summary/preview lists with "Show more", but virtualize full data tables and feeds past 1,000 rows with `react-virtuoso` (`TableVirtuoso` for tables) and stable row ids. For charts where points stream in live and the chart scrolls with time use Liveline; static or dashboard charts use shadcn `chart` (Recharts v3) with straight lines (`type="linear"`), square marks, and visible isolated data points.
- **Registry code is copied source**, not a tested package. Check keyboard access, `prefers-reduced-motion`, and mobile performance before shipping (shaders and WebGL especially).
- **Animation package naming.** Magic UI, Aceternity, Rare UI and ShitUI all use Motion (`motion/react`); older snippets and docs sometimes import `framer-motion`. Keep one animation package in the project and fix the import rather than installing both.
- **Two libraries named Rare.** `ShitUI` (shitui.in) is the November 2026 rebrand of the old `RareUI` (rareui.in). `Rare UI` (rareui.com) is an unrelated registry. Both are free to use under MIT + Commons Clause + Attribution; the old `npx rareui@latest` CLI is stale. Install: `pnpm dlx shadcn@latest add swamimalode07/rare-ui/<name>` (Rare UI) or `pnpm dlx shadcn@latest add @shitui/<name>` / `https://shitui.in/r/<name>.json` (ShitUI). Credit ShitUI with a shitui.in link in README/docs/credits, and Rare UI with a visible rareui.com link in the shipped product. Neither ships hero or pricing sections. Confirm which one the user means.

## Visual direction and UI rules

Enforceable rules: `references/design-rules.md`. Product identity and planning: `references/visual-taste.md`. The enforceable core:

- **Plan before JSX:** write a short token sheet (4-6 named colors as CSS variables, 1-2 typefaces with roles, one alignment rule, one domain detail), follow established app conventions, and explore ~3 structurally different options on large redesigns. Ask "Would I produce this exact choice for any other brief?"
- **Copy:** plain, literal, sentence-case copy and exact action labels on buttons; delete subtitles and helper text the user can act without; one label per input (sublabels for errors only, secondary help in tooltips); show each fact once per page. Ban slogans, `"X, not Y"` phrasing, eyebrow labels, zero-padded numbers (`01`, `02`), ALL CAPS labels, and separator-joined strings (`word · word`, `a | b`).
- **Restraint:** put the primary working view at the top; strip greetings, vanity KPI tiles, unnecessary counts/timestamps, and share bars unless actionable; minimize borders and never nest them; no colored left borders as row accents; badges for exceptions only (default states stay plain text); never use sparkle icons (`IconSparkles`). In product/app UI, no glows, gradients, pulsing dots, or decorative icons (deliberate marketing/landing effects follow `references/decision-matrix.md` §6).
- **Layout, interaction, and craft:** one filled primary button per view, one card style, consistent radii; full-row clickable lists and tables with a visible pre-hover affordance; never nest modals; one layout-matched skeleton; persist tabs and filters in the URL; zero layout shift (never change `font-weight` on hover or selection); monospace for machine text only; charts use straight lines, square marks, and visible isolated data points.
- **Defaults still needing a product reason:** Inter + indigo, a sidebar of white cards, near-black backgrounds by reflex.

## Interaction states

A component is not done until its states exist. Minimum set:

| Component | States |
| --- | --- |
| Button | default, hover, active, focus-visible, disabled, loading |
| Input | empty, focused, filled, invalid, disabled |
| Data table / list | loading, empty, populated, error |
| Dialog / drawer | open, closing, validation error |
| Navigation | active, inactive, expanded, collapsed |
| Form | submitting, success, failure |

## Verify before finishing

- **Browser available:** inspect rendered screenshots at 1440px, 768px and 390px and fix what fails.
- **No browser:** review the responsive code paths, and say plainly in the final message that visual verification was not performed.
- Checklist: primary content above the fold on a 14-inch laptop, no unintended horizontal scroll, zero layout shift on load/hover/selection, visible focus, sufficient contrast, all visible controls work, consistent type scale and container edges, `prefers-reduced-motion` respected, dark mode consistent where supported.
- Self-critique (`references/design-rules.md`): cut non-essential copy and chrome, confirm one label per input, exception-only badges, full-row click targets, layout-matched skeletons, no nested modals, URL-persisted tabs/filters, and remove obsolete state, handlers, and dead code after UI deletions.

## Edge cases

Read `references/design-rules.md` before designing, building, or editing any UI: the complete enforceable rules for copy, minimal UI, layout stability, interaction, craft, and the review checklist.

Read `references/decision-matrix.md` for the full task-to-library map and the edge-case rules (existing Radix projects, no Tailwind, React Aria for heavy i18n, large command lists, SSR and CSP, non-React and React Native, the two libraries named Rare, licensing and attribution, real-time charts, virtualization and drag and drop).

Read `references/visual-taste.md` before planning a new interface or redesigning screens: design profile, token sheet, layout spec, typography/color/motion planning, state matrix, and verification.

Read `references/library-profiles.md` when you need a library's install command, strengths, limits or licence caveats before recommending it (pricing, component counts and npm versions dated 20 December 2026).

Read `references/new-project-recipes.md` when scaffolding a project: it has ready command sequences for a SaaS dashboard, a marketing site, an AI chat app, and adding to an existing project.

## Companion skills

Emil Kowalski's `pick-ui-library` is the source of the matching principle and the adjacent picks in §9. Upstream sets `disable-model-invocation: true`, so it runs only when a user invokes it; this skill carries its list so the picks are available either way. If `pick-ui-library` is installed and newer than commit 82d613b, defer to it for those categories (install: `npx skills add https://github.com/emilkowalski/skills --skill pick-ui-library`). His `ask-sonner` helps with Sonner setup and styling problems, and his animation skills (`animate`, `review-animations`, `emil-design-eng`, `gestures`) cover motion quality.

## Output format when recommending

Keep it short:

**Pick:** library, and the shadcn command if there is one.
**Why:** one sentence tied to the user's task.
**Install:** the exact command.
**Watch out:** the single gotcha most likely to cause trouble.

Offer an alternative only when the choice depends on something the user has not said (for example, an existing Radix codebase, or which "Rare" library they mean).
