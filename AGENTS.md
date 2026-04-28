# AGENTS.md

## Project Shape

- Single-package Next.js app using the App Router under `src/app`; there is no monorepo/workspace config.
- Source is plain JS/JSX, not TypeScript. Use the `~/*` import alias for `src/*` from `jsconfig.json`.
- Styling is Tailwind CSS v4 plus daisyUI, configured from `src/styles/globals.css`; there is no `tailwind.config.*` file.
- `next.config.js` enables React Compiler (`reactCompiler: true`), so avoid adding `useMemo`/`useCallback` just for routine render optimization.
- Translation options shared by the UI and API live in `src/lib/translate.js`; update that file instead of duplicating language, tone, model, or text-length constants.

## AI Translation

- The translate endpoint is `src/app/api/translate/route.js` and uses the OpenAI SDK server-side only.
- Local OpenAI credentials belong in `.env.local` as `OPENAI_API_KEY=...`; keep `.env*.local` untracked and update `.env.example` when env requirements change.
- The client translate form is `src/app/translate-form.jsx`; keep user-facing UI and error copy in English.
- Supported OpenAI models are intentionally allowlisted in `src/lib/translate.js` (`gpt-4o-mini`, `gpt-4o`).

## Commands

- Install with `npm install`; `package-lock.json` is the lockfile.
- Dev server: `npm run dev`.
- Production build: `npm run build`.
- Lint: `npm run lint`.
- Format all files: `npm run format`.
- There is currently no `test` or `typecheck` script.

## Formatting And Style

- Prettier is configured with no semicolons, `bracketSameLine: true`, `trailingComma: "es5"`, and `prettier-plugin-tailwindcss` using `src/styles/globals.css` as the Tailwind stylesheet.
- Use the existing `cn` helper from `src/lib/utils.js` when class merging needs `clsx` plus `tailwind-merge` behavior.

## Verification

- For code changes, run `npm run lint` and `npm run build` when feasible; build is the only configured production-level check.
