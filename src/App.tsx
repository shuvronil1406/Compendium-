import { Terminal, Code2, Sparkles, FolderGit2 } from 'lucide-react'

export default function App() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-950/60 border border-sky-800 text-sky-400 text-sm mb-6">
        <Sparkles className="w-4 h-4" />
        <span>Compendium Portfolio • Milestone 1</span>
      </div>

      <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white mb-4">
        Welcome to <span className="text-sky-400">Compendium</span>
      </h1>

      <p className="text-slate-400 max-w-lg mb-8 text-lg">
        A personal developer portfolio built with React, Vite, TypeScript, and Tailwind CSS.
      </p>

      <div className="flex flex-wrap gap-4 justify-center">
        <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300">
          <Terminal className="w-4 h-4 text-sky-400" />
          <code>Vite + React + TS</code>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300">
          <Code2 className="w-4 h-4 text-sky-400" />
          <code>Tailwind CSS</code>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300">
          <FolderGit2 className="w-4 h-4 text-sky-400" />
          <code>Git Workflow Ready</code>
        </div>
      </div>
    </main>
  )
}
