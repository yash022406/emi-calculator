import EmiCalculator from './components/EmiCalculator'

export default function App() {
  return (
    <main className="flex min-h-dvh items-center justify-center bg-slate-950 px-4 py-12">
      <div className="w-full max-w-4xl">
        <header className="mb-8 text-center">
          <span className="inline-block rounded-full border border-violet-400/30 bg-violet-500/10 px-3 py-1 text-xs font-medium text-violet-300">
            Loan planner
          </span>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            EMI{' '}
            <span className="bg-linear-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
              Calculator
            </span>
          </h1>
          <p className="mt-3 text-slate-400">Know your monthly instalment and total interest in seconds.</p>
        </header>

        <EmiCalculator />
      </div>
    </main>
  )
}
