# react-ui-stack

An opinionated Agent Skill for choosing React & Next.js UI libraries deliberately — instead of hand-rolling interactive primitives, mixing incompatible component bases, or pulling in stale packages.

## Install

Using the [`skills`](https://github.com/vercel-labs/skills) CLI (works with Claude Code, Codex, Cursor, Windsurf, Antigravity, and other Agent Skills clients):

```bash
npx skills add sarvkk/react-ui-stack
```

Or clone directly into your skills directory:

```bash
git clone https://github.com/sarvkk/react-ui-stack.git ~/.agents/skills/react-ui-stack
```

## What it gives your agent

- **Inspect-first workflow**: reads `package.json` and `components.json` before recommending anything, so existing Radix/toast/chart choices are respected instead of churned.
- **Clear default stack** for new React + Tailwind projects:
  - **Foundation**: shadcn/ui on Base UI (`-b radix` or `--base aria` when appropriate)
  - **Dedicated single-purpose picks**: Sonner (toasts), cmdk (cmd+K), shadcn `drawer` (Base UI Drawer or Vaul depending on base), NumberFlow (animated numbers), `input-otp`
  - **AI / agent UI**: shadcn AI Elements + `message-scroller`, Beautiful UI for human-in-the-loop polish
  - **Charts, tables & scale**: shadcn `chart` (Recharts v3), Liveline (live streaming charts), TanStack Table v9, Virtuoso (`react-virtuoso` / `TableVirtuoso`), dnd kit, zustand, `next-themes`, `motion/react`
  - **Marketing & visual registries**: Magic UI, Aceternity UI, Rare UI (`rareui.com`), ShitUI (`shitui.in`), and 21st.dev — with explicit licensing, attribution, and reduced-motion guardrails
- **High-signal gotchas**: `render` vs `asChild`, Base UI vs Radix drawer APIs, `shadcn add data-table` (guide, not registry item), `message-scroller` vs hand-rolled chat scroll hooks, and disambiguating Rare UI (`rareui.com`) vs ShitUI (`shitui.in`).

## Repository layout

```text
SKILL.md                          # Core rules, default stack, precedence order, and gotchas
references/
├── decision-matrix.md            # Full task-to-library map, edge cases, and red flags
├── library-profiles.md           # Install commands, versions, pricing, licences, and caveats
├── new-project-recipes.md        # Step-by-step recipes (SaaS, marketing, AI chat, existing repos)
├── visual-taste.md               # Design profile, token sheet, layout spec, interaction states, verification
└── test-prompts.md               # Regression prompts for evaluating skill behavior after edits
```

## Notes for power users

- **Composability**: `react-ui-stack` focuses on UI library and component stack decisions and composes alongside separate design, animation, or React performance skills.
- **Package manager agnostic**: examples use `pnpm`, and the skill instructs agents to match your repo's lockfile (`npm`, `yarn`, `bun`).
- **Verifying edits**: if you fork or customize the stack, run the 5 stack prompts and the V1-V5 visual suite (with its differentiation check) in [`references/test-prompts.md`](references/test-prompts.md) in fresh sessions to check for regressions.
- **Companion skills**: pairs well with Emil Kowalski's skills (`npx skills add emilkowalski/skills`) such as `pick-ui-library`, `ask-sonner`, `animate`, and `emil-design-eng`, plus `npx skills add shadcn/ui` for Radix-to-Base-UI migrations.

## Local visual examples

The repository includes three small React demos for previewing the skill's default stack:

- `SaaS dashboard`: KPI cards, command search, and a revenue chart
- `AI assistant`: streaming-chat layout with an approval card
- `Marketing landing page`: restrained visual treatment with a product preview

Run them locally:

```bash
npm install
npm run dev
```

Open `http://127.0.0.1:5173/#dashboard`, `#chat`, or `#landing`. Desktop and mobile screenshots are in `examples/screenshots/`.

## Credits & License

MIT — see [`LICENSE`](LICENSE).

The task-matching principle and adjacent-category picks (§9 in `references/decision-matrix.md`) are adapted from Emil Kowalski's MIT-licensed [`pick-ui-library`](https://github.com/emilkowalski/skills) skill.
