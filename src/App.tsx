import { Github, Palette } from "lucide-react"

import viteLogo from "/vite.svg"

import { Button } from "@/components/ui/button"

function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b">
        <div className="container flex items-center justify-between py-4">
          <div className="flex items-center gap-3">
            <img alt="Vite logo" className="h-9 w-9" src={viteLogo} />
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-primary">
                Vite + React
              </p>
              <p className="text-xs text-muted-foreground">Powered by shadcn/ui</p>
            </div>
          </div>
          <Button variant="outline" asChild>
            <a href="https://ui.shadcn.com/docs" rel="noreferrer" target="_blank">
              Documentation
            </a>
          </Button>
        </div>
      </header>

      <main className="container flex flex-1 flex-col items-center justify-center gap-10 py-16">
        <section className="max-w-2xl space-y-6 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border px-4 py-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">
            <Palette className="h-3.5 w-3.5" />
            Build interfaces faster
          </span>
          <div className="space-y-3">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Ready-to-ship React boilerplate with shadcn/ui
            </h1>
            <p className="text-muted-foreground sm:text-lg">
              Opinionated defaults, Tailwind CSS, Radix primitives, and reusable components. Start
              iterating immediately with a modern developer experience.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button size="lg">Start building</Button>
            <Button size="lg" variant="outline" asChild>
              <a href="https://github.com/shadcn-ui/ui" rel="noreferrer" target="_blank">
                <Github className="mr-2 h-4 w-4" />
                View repo
              </a>
            </Button>
          </div>
        </section>

        <section className="grid w-full max-w-4xl gap-6 rounded-lg border bg-card p-8 text-left shadow-sm md:grid-cols-3">
          <div className="space-y-2">
            <h3 className="text-lg font-semibold">TypeScript first</h3>
            <p className="text-sm text-muted-foreground">
              Strict TypeScript configuration baked in to keep your codebase maintainable.
            </p>
          </div>
          <div className="space-y-2">
            <h3 className="text-lg font-semibold">Composable UI</h3>
            <p className="text-sm text-muted-foreground">
              Leverage headless Radix primitives with polished components via shadcn/ui.
            </p>
          </div>
          <div className="space-y-2">
            <h3 className="text-lg font-semibold">Tailwind ready</h3>
            <p className="text-sm text-muted-foreground">
              Tailwind CSS configured with sensible defaults, dark mode, and utility helpers.
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t">
        <div className="container flex flex-col items-center justify-between gap-2 py-6 text-center text-xs text-muted-foreground sm:flex-row">
          <p>Built with Vite, React, Tailwind CSS, and shadcn/ui.</p>
          <p>
            Edit <code className="rounded bg-muted px-1 py-0.5">src/App.tsx</code> to customize.
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App
