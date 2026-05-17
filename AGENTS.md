# Repository Guidelines

## Project Structure & Module Organization
This repository is a Vite + React 19 + TypeScript application with TanStack Router/Start. Keep feature code under `src/`.

- `src/routes/`: file-based route entries such as `admin.tsx`, `index.tsx`, and `play.tsx`
- `src/components/admin/`: editor-specific UI and workflow components
- `src/components/ui/`: shared UI primitives
- `src/lib/`: state, runtime, helpers, and story data models
- `src/hooks/` and `src/types/`: custom hooks and local type declarations

Use the `@/` alias for imports from `src`. Do not hand-edit `src/routeTree.gen.ts`; treat it as generated output.

## Build, Test, and Development Commands
Install dependencies with `bun install`.

- `bun run dev`: start the local Vite dev server
- `bun run build`: create a production build
- `bun run build:dev`: build with development mode settings
- `bun run preview`: serve the built app locally
- `bun run lint`: run ESLint across the repository
- `bun run format`: apply Prettier formatting

Run `bun run lint` and `bun run build` before opening a PR.

## Coding Style & Naming Conventions
Use TypeScript with strict mode and 2-space indentation. Prettier enforces `printWidth: 100`, semicolons, double quotes, and trailing commas. ESLint covers TypeScript, React Hooks, React Refresh, and Prettier integration.

Name React components and route components in `PascalCase`, hooks as `useThing`, utility modules in `kebab-case` or descriptive lowercase filenames, and keep route filenames aligned with URL structure. Prefer named exports when practical.

## Testing Guidelines
There is no automated test script configured yet. For now, validate changes with `bun run lint`, `bun run build`, and manual checks in `bun run dev`, especially for `/admin` and `/play` flows. When adding tests, place them next to the feature or in a nearby `__tests__` folder and use `*.test.ts` or `*.test.tsx`.

## Commit & Pull Request Guidelines
Recent history includes vague subjects like `Changes`; avoid that pattern. Use short, specific, imperative commit messages such as `Fix story export filename` or `Add item editor validation`.

PRs should include a concise summary, linked issue if available, testing notes, and screenshots or short recordings for UI changes. Keep diffs focused and call out any generated-file updates explicitly.
