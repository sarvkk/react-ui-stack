# Visual Taste

Guidance for visual planning when building UI with React, Tailwind and shadcn/ui.
`DESIGN.md` is the enforceable UI rule set for copy, restraint, layout stability,
interaction, and craft. This file covers product identity: design profile, token
sheet, layout spec, type, and motion. Existing repo tokens (`globals.css`, brand
colors, custom fonts, existing components) win over the identity guidance here.

Ideas here are informed by Anthropic's `frontend-design` skill (Apache-2.0) and
`Leonxlnx/taste-skill` (MIT), rewritten in our own words. If you later copy text
verbatim from either, add the license notice.

## 1. Design profile

Infer three dimensions from the product and audience. Do not ask the user unless the
brief gives no signal at all.

| Dimension | Options |
| --- | --- |
| Visual variance | Restrained / Balanced / Experimental |
| Density | Spacious / Comfortable / Dense |
| Motion | Minimal / Subtle / Expressive |

Examples:

| Product | Variance | Density | Motion |
| --- | --- | --- | --- |
| Financial dashboard | Restrained | Dense | Minimal |
| Developer analytics | Balanced | Dense | Subtle |
| E-commerce storefront | Balanced | Comfortable | Subtle |
| Creative portfolio | Experimental | Spacious | Expressive |
| Internal admin tool | Restrained | Dense | Minimal |

State the chosen profile in one line at the top of the token sheet.

## 2. Token sheet (write before JSX)

Keep it to about 15 lines:

```
Product / audience:
Profile: <variance> / <density> / <motion>

Colors (hex -> CSS variable):
  surface, ink, muted, border, accent, (optional) danger/success

Type:
  display: <family> (role)
  body:    <family> (role)
  mono:    <family> (code, commands, IDs)

Layout rule:  left-aligned or centered; container width; grid columns
Domain detail: one visual element that comes from the product's world
```

Then do the self-check: *would I produce this exact sheet for any other brief?* If so,
change the parts that are generic, or write down why they fit this product.

## 3. Layout spec (before JSX)

A few lines or a small ASCII wireframe is enough. Put the primary working view first.
Add a KPI only when the user can act on that number.

```
Product: Developer analytics dashboard
Direction: technical, precise, information-dense

Layout:
- left sidebar nav
- project selector and date range next to the table they filter
- requests table as the dominant view
- error-rate chart under the table

Hierarchy:
1. current request failures
2. request list
3. error-rate trend

Distinctive detail: request IDs in the product's existing mono face
```

## 4. Typography

- Pick fonts for the product. Inter or system sans is fine when it fits (dense tools often benefit from it). The problem is reaching for it by reflex on every project, and replacing it by reflex with the same "distinctive" alternative.
- Marketing and editorial: pair a characterful display or serif face with a quiet body face.
- Dashboards and data tools: favor legibility and clear hierarchy. Use `tabular-nums` on KPIs, prices and numeric columns.
- Reserve monospace for machine text (code, commands, IDs) and existing monospace themes. Dropdowns and menu options use the body font.
- Load fonts with `next/font` and `display: "swap"`.
- Use `text-wrap: balance` on headings and `text-wrap: pretty` on body copy where supported.
- Labels stay in sentence case. No eyebrow labels, zero-padded numbers (`01`, `02`), or ALL CAPS labels.

## 5. Color and surfaces

- Prefer a dominant surface, strong ink and one clear accent over an evenly spread multi-color palette.
- If the user supplies a logo or brand colors, map them into the tokens instead of inventing a palette.
- Check contrast in both light and dark modes when the project supports dark mode.
- Use color only for meaning.
- Badges are for exceptions only. Render default states as plain text. A colored badge is for an exception such as "Delayed" or "Failed".
- Use logos instead of text for brands, dependencies, and integrations when a mark exists.
- Charts: straight lines, square marks, and isolated data points always rendered.

## 6. Layout and spacing

- Equal left and right container edges across sections. Align blocks to grid columns.
- Use the shared page container. Let content use the available width before wrapping or truncating. Avoid arbitrary nested `max-width` constraints on text.
- No unintended horizontal scroll at any breakpoint.
- Mobile (390px): at least 16px horizontal padding so text never touches the screen edge.
- Keep primary content above the fold on a 14-inch laptop.
- Give every view one dominant element and one strong visual anchor.
- Apply proximity strictly: related items sit close; larger gaps separate unrelated groups.
- Place each control next to the thing it affects.
- Align items precisely and give sibling controls identical dimensions.
- Minimize borders and never nest them. Never use colored left borders as row accents.
- Zero layout shift: reserve exact space for images, media, loading, hover, and selected states. Never change `font-weight` on hover or selection.
- Prefer `gap-*` on flex and grid containers for spacing between siblings. (Style preference, not a correctness rule.)

## 7. Defaults to question

These patterns are common in generated UIs. `DESIGN.md` already bans eyebrows,
ALL CAPS labels, separator-joined meta strings, decorative icons, glows, gradients,
and pulsing dots. The remaining patterns need a reason in this product.

| Pattern | Ask |
| --- | --- |
| Indigo/purple on white | Is this the brand, or just the default? |
| One accent-colored or italic word inside every headline | Does it add meaning or just decoration? |
| Same sidebar + white cards + one primary button for every brief | Does the layout reflect this product's hierarchy? |
| Near-black background by reflex | Does it suit the subject and audience? |

Final pass: remove one decorative element that carries no information (not a focus ring,
label, status or affordance).

## 8. Interaction states

Design the states, not just the resting appearance.

| Component | States |
| --- | --- |
| Button | default, hover, active, focus-visible, disabled, loading |
| Input | empty, focused, filled, invalid, disabled |
| Data table / list | loading, empty, populated, error |
| Dialog / drawer | open, closing, validation error |
| Navigation | active, inactive, expanded, collapsed |
| Form | submitting, success, failure |

- One label per input. A sublabel under a field is only for an error message. Put secondary help in a tooltip.
- One filled primary button per view. Name the exact action ("Upload files", "Create project").
- Make the entire row clickable in lists and tables, with a chevron or equivalent affordance visible before hover.
- Never nest modals. Selection or confirmation inside a modal uses an inline picker, popover, or a step in the same modal.
- Use one skeleton that matches the final layout. A list loads with row skeletons. Never chain skeletons or flash an empty state before data arrives.
- Show a summary first and cap long lists with "Show more".
- Persist tabs and filters in the URL.
- Hide sections that do not apply. Show an empty state with a CTA only when the user can directly add the missing data.
- Error messages say what happened and how to fix it.

## 9. Motion

- Prefer one well-chosen entrance and calm hover, press and focus feedback over scattered animation.
- Simple transitions: CSS. Layout or spring physics: `motion/react`.
- Always respect `prefers-reduced-motion`.
- Match the profile's motion level. A Minimal profile should not ship expressive animation.
- Hover and selected states keep the same type size, weight, and box size so the layout stays still.

## 10. Copy

- Delete every word the user can act without. Cut subtitles, per-field helper text, and footer explanations.
- Show each fact once per page.
- Use customer language and one term per concept on every surface.
- Write plain, literal, sentence-case copy. Use direct nouns ("Files", "Backups") and exact button labels.
- Never join words with separator characters (`word · word`, `a | b`). Use spacing or layout.
- Use real, self-consistent content and data. No lorem ipsum or repeated placeholder rows.

## 11. Verification

If a browser is available, inspect real screenshots. If not, review the responsive code
and say that visual verification was not performed.

| Area | Acceptance criteria |
| --- | --- |
| Responsive | Checked at 1440px, 768px, 390px; primary content above the fold on a 14-inch laptop |
| Overflow | No unintended horizontal scrolling |
| Accessibility | Visible focus, sufficient contrast, tap targets 44px or larger on mobile |
| Interaction | Every visible control works; list and table rows are fully clickable |
| Typography | Consistent scale, readable wrapping, sentence-case labels |
| Spacing | Consistent container edges and rhythm; sibling controls share dimensions |
| Stability | Loading, hover, and selected states do not shift layout |
| Copy | No leftover helper text, repeated facts, slogans, or separator-joined meta |
| Restraint | No vanity KPIs, default-state badges, nested borders, colored left borders, glows, gradients, or sparkle icons |
| Motion | `prefers-reduced-motion` respected |
| Dark mode | Consistent, where supported |
| Visual integrity | No empty image slots, no unrequested template chrome |
| Cleanup | Removed UI has no leftover state, handlers, or dead code |

Note: 44px follows Apple's guidance. WCAG 2.5.8 sets a 24px minimum, Material uses 48dp.
Change the number if you prefer another standard, but keep it explicit.
