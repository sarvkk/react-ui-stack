# Visual Taste

Guidance for visual planning when building UI with React, Tailwind and shadcn/ui.
This file informs decisions. It is not a checklist of prohibitions. Existing repo
tokens (`globals.css`, brand colors, custom fonts, existing components) always override it.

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
  mono:    <family> (only if showing code or data)

Layout rule:  left-aligned or centered; container width; grid columns
Domain detail: one visual element that comes from the product's world
```

Then do the self-check: *would I produce this exact sheet for any other brief?* If so,
change the parts that are generic, or write down why they fit this product.

## 3. Layout spec (before JSX)

A few lines or a small ASCII wireframe is enough:

```
Product: Developer analytics dashboard
Direction: technical, precise, information-dense

Layout:
- left sidebar nav
- project selector at top
- KPI row, then performance charts, then activity table

Hierarchy:
1. current system health
2. performance metrics
3. historical trends
4. recent activity

Distinctive detail: subtle real-time activity indicator
```

## 4. Typography

- Pick fonts for the product. Inter or system sans is fine when it fits (dense tools often benefit from it). The problem is reaching for it by reflex on every project, and replacing it by reflex with the same "distinctive" alternative.
- Marketing and editorial: pair a characterful display or serif face with a quiet body face.
- Dashboards and data tools: favor legibility and clear hierarchy. Use `tabular-nums` on KPIs, prices and numeric columns.
- Load fonts with `next/font` and `display: "swap"`.
- Use `text-wrap: balance` on headings and `text-wrap: pretty` on body copy where supported.

## 5. Color and surfaces

- Prefer a dominant surface, strong ink and one clear accent over an evenly spread multi-color palette.
- If the user supplies a logo or brand colors, map them into the tokens instead of inventing a palette.
- Check contrast in both light and dark modes when the project supports dark mode.
- Keep status colors meaningful. Avoid rainbow badges where one or two states matter.

## 6. Layout and spacing

- Equal left and right container edges across sections. Align blocks to grid columns.
- No unintended horizontal scroll at any breakpoint.
- Mobile (390px): at least 16px horizontal padding so text never touches the screen edge.
- Avoid large empty vertical gaps on desktop.
- In dashboards, put controls next to the data they affect.
- Prefer `gap-*` on flex and grid containers for spacing between siblings. (Style preference, not a correctness rule.)

## 7. Defaults to question

These patterns are common in generated UIs. They are not forbidden. Each one needs a
reason in this product.

| Pattern | Ask |
| --- | --- |
| Indigo/purple gradient on white | Is this the brand, or just the default? |
| One accent-colored or italic word inside every headline | Does it add meaning or just decoration? |
| Tracked-out ALL-CAPS eyebrow above each heading | Does it help scanning here? |
| `A · B · C` middle-dot meta strings, `WORD — fragment` labels | Would plain text read better? |
| Decorative arrows on every link | Does each one signal navigation? |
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

Empty states should invite a clear next action. Error messages say what happened and how
to fix it.

## 9. Motion

- Prefer one well-chosen entrance and calm hover, press and focus feedback over scattered animation.
- Simple transitions: CSS. Layout or spring physics: `motion/react`.
- Always respect `prefers-reduced-motion`.
- Match the profile's motion level. A Minimal profile should not ship expressive animation.

## 10. Copy

- Write from the user's perspective in plain, active, sentence-case language.
- Use real, self-consistent content and data. No lorem ipsum or repeated placeholder rows.

## 11. Verification

If a browser is available, inspect real screenshots. If not, review the responsive code
and say that visual verification was not performed.

| Area | Acceptance criteria |
| --- | --- |
| Responsive | Checked at 1440px, 768px, 390px |
| Overflow | No unintended horizontal scrolling |
| Accessibility | Visible focus, sufficient contrast, tap targets 44px or larger on mobile |
| Interaction | Every visible control works |
| Typography | Consistent scale, readable wrapping |
| Spacing | Consistent container edges and rhythm |
| Motion | `prefers-reduced-motion` respected |
| Dark mode | Consistent, where supported |
| Visual integrity | No empty image slots, no unrequested template chrome |

Note: 44px follows Apple's guidance. WCAG 2.5.8 sets a 24px minimum, Material uses 48dp.
Change the number if you prefer another standard, but keep it explicit.
