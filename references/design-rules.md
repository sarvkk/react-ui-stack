# UI & Design Rules

The same rules are in [`../DESIGN.md`](../DESIGN.md).

Follow these rules whenever designing, building, or editing UI. They exist to eliminate generic AI-generated clutter and keep interfaces fast, calm, and legible.

Existing repo tokens (`globals.css`, brand colors, custom fonts, existing component APIs) still govern visual identity in an existing project, while these rules govern copy, restraint, layout stability, interaction, and craft on every screen you build or edit.

## 1. Copy & Text
- **Delete every word the user can act without.** Cut subtitles, per-field helper descriptions, and footer explanations (e.g., an "Export transactions" modal needs only Account, Dates, Format, and the action button—no explanatory paragraphs).
- **One label per input.** Never add a sublabel under an HTML input unless displaying an error message.
- **Move secondary help into tooltips**, never inline walls of text or sublabels.
- **Show each fact once per page.** Do not repeat the same status, title, or metadata across headers, cards, and rows.
- **Use customer language, never codebase jargon.** Pick one term per concept and use it consistently on every surface.
- **Write plain, literal copy.** No slogans, clever headings, or "X, not Y" phrasing. Use direct nouns ("Files", "Storage", "Backups", "Shared folders", "Deleted files") instead of poetic copy ("Your files, finally free", "Room to breathe", "Goodbye, clutter!").
- **Name exact actions on buttons.** Use "Upload files" or "Create project", never "Submit" or "Let's go!".
- **No eyebrow labels, zero-padded numbers (`01`, `02`), or ALL CAPS labels.**
- **Never join words with separator characters** (`word · word`, `a | b`). Use spacing or layout instead.

## 2. Minimal UI & Restraint
- **Default to less UI.** Strip low-value greetings ("Welcome back, Sam"), vanity KPI tiles, unnecessary counts/timestamps, and share bars unless the user can act on them. Put the primary working view (e.g., the list or table) at the top.
- **Minimize borders and never nest them.**
- **Never use colored left borders as row accents.** Replace decorative colored stripes with subtle neutral dividers or spacing.
- **Badges are for exceptions only.** Never put status pills on default/normal states (e.g., omit green "Delivered" or blue "On time" badges; render normal states as plain text and reserve a colored badge for an exception like red "Delayed").
- **Use color only for meaning.**
- **In product and app UI, no glows, gradients, pulsing dots, or decorative icons.** Deliberate visual effects belong only on marketing, landing, and showcase pages when the visual profile calls for them (see `references/decision-matrix.md` §6)—never default decorative gradients.
- **Never use sparkle icons (`IconSparkles`), on any surface.** Pick an icon that matches the actual concept.
- **Hide sections that don't apply.** Show an empty state with a CTA only when the user can directly add the missing data.

## 3. Layout & Stability
- **Apply proximity strictly.** Related items sit close together; use larger gaps between unrelated groups to create visual breaks without extra lines or boxes.
- **Place each control next to the thing it affects.**
- **Keep primary content above the fold** on a 14-inch laptop, and verify narrow/mobile widths.
- **Give every view one dominant element** and one strong visual anchor.
- **Use the shared page container.** Let content use the available width before wrapping or truncating; avoid arbitrary nested `max-width` constraints on text.
- **Align items precisely** and give sibling controls identical dimensions.
- **Zero layout shift.** Reserve exact space for images, media, loading states, hover states, and selected states. Never change `font-weight` on hover or selection.

## 4. Interaction & Behavior
- **Make the entire row clickable** in lists and tables, with a clear affordance visible before hover (e.g., a subtle `>` chevron and full-row hover highlight instead of repeating a "View" button on every row).
- **One filled primary button per view.**
- **Never nest modals.** If a flow inside a modal needs selection or confirmation (e.g., adding guests to a new event), use an inline picker, popover, or multi-step transition inside the same modal.
- **Use one skeleton that matches the final layout.** A list loads with horizontal row skeletons, never a generic 2×2 grid. Never chain skeletons or flash an empty state before data arrives.
- **Show a summary first and cap summary/preview lists with "Show more".** For full data tables and feeds past ~1,000 rows, virtualize with Virtuoso (`references/decision-matrix.md` §9) instead of capping or pagination hacks.
- **Persist tabs and filters in the URL** so views are shareable and survive refresh.

## 5. Consistency & Craft
- **Reuse existing components** and propagate UI improvements to sibling pages within the task's scope. In existing repos, do not churn untouched screens outside the requested task.
- **Use logos instead of text** where appropriate for brands, dependencies, and integrations.
- **Reserve monospace for machine text** (code, commands, IDs) and existing monospace themes. Dropdowns and menu options use the body font.
- **Charts:** use straight lines (`type="linear"`), square marks, and always render isolated data points.

## 6. Workflow & Review Checklist
- **Follow established app conventions** (reference Mobbin or production apps before inventing layouts—e.g., place the order total directly above the "Place order" button in checkout, not at the top of the screen).
- **For large redesigns**, explore ~3 structurally different options before writing code.
- **Self-critique before finishing:** review the rendered screen, then delete anything non-essential.
- **Clean up after deletions:** when removing UI, remove obsolete state, handlers, and dead code too.
