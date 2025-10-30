# Vite + React + shadcn/ui Starter

Modern React boilerplate powered by Vite, Tailwind CSS, and shadcn/ui components. Everything is wired for TypeScript, dark mode, and rapid UI iteration.

## Getting Started

```bash
npm install
npm run dev
```

The dev server runs on <http://localhost:5173>.

## What’s Included

- Vite + React 19 with strict TypeScript settings
- Tailwind CSS 3 configured with CSS variables, dark mode classes, and a utility-first `index.css`
- shadcn/ui setup with a ready-to-use `Button` component and `components.json` for the CLI
- Helpful `cn` utility (`src/lib/utils.ts`) and `@` path alias configured in Vite and TypeScript
- lucide-react icons and Radix Slot for composable components

## Adding More shadcn Components

The `components.json` file is preconfigured so you can pull in any component with the official CLI:

```bash
npx shadcn@latest add alert-dialog
```

Generated components will be placed in `src/components/ui`.

## Project Structure

- `src/App.tsx` – Example landing page using the shadcn `Button`
- `src/index.css` – Tailwind layers, design tokens, and base styles
- `src/lib/utils.ts` – `cn` helper for conditional class merging
- `tailwind.config.js` – Tailwind theme extension matching shadcn defaults

## Scripts

- `npm run dev` – Start the Vite dev server
- `npm run build` – Type-check and build for production
- `npm run preview` – Preview the production build locally
- `npm run lint` – Run ESLint with the bundled config
