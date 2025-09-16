import React from 'react'
import CountryCityBuilding from './components/CountryCityBuilding'

export default function App() {
  return (
    <div className="container">
      <header className="header">
        <h1 className="text-3xl font-bold">BuildPrax – Global Construction Costs</h1>
        <p className="text-slate-600 mt-2">Lookup building costs by city, building type and element. This is a React + Vite prototype.</p>
      </header>

      <main>
        <section className="hero">
          <h2 className="text-xl font-semibold mb-3">Cost Lookup</h2>
          <CountryCityBuilding />
        </section>

        <section className="my-6">
          <div className="card">
            <h3 className="text-lg font-semibold">Next steps</h3>
            <ul className="mt-2 list-disc list-inside text-slate-600">
              <li>Connect real data source (Airtable / Supabase / API)</li>
              <li>Upload drawings & implement quantity takeoff</li>
              <li>Build estimate & BOQ modules</li>
            </ul>
          </div>
        </section>
      </main>

      <footer className="mt-8 py-6 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} BuildPrax — Prototype
      </footer>
    </div>
  )
}
