import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Landing from './pages/Landing'
import Dashboard from './pages/Dashboard'
import PlateBuilder from './pages/PlateBuilder'

export default function App(){
  return (
    <div className="min-h-screen">
      <header className="max-w-6xl mx-auto py-8 px-6 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold neon-text">NutriQuest</Link>
        <nav className="space-x-4">
          <Link to="/dashboard" className="px-4 py-2 rounded-full glass">Dashboard</Link>
          <Link to="/plate" className="px-4 py-2 rounded-full bg-gradient-to-r from-primary to-accent text-black">Play</Link>
        </nav>
      </header>

      <main className="max-w-6xl mx-auto px-6 pb-20">
        <Routes>
          <Route path="/" element={<Landing/>} />
          <Route path="/dashboard" element={<Dashboard/>} />
          <Route path="/plate" element={<PlateBuilder/>} />
        </Routes>
      </main>

      <footer className="max-w-6xl mx-auto px-6 py-8 text-sm opacity-70">
        <div className="flex justify-between">
          <div>© {new Date().getFullYear()} NutriQuest</div>
          <div>Built with React + Tailwind</div>
        </div>
      </footer>
    </div>
  )
}
