import React from 'react'
import { Link } from 'react-router-dom'

export default function Landing(){
  return (
    <section className="py-20">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div>
          <div className="inline-block px-4 py-2 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 text-black font-semibold">🚀 The Future of Learning</div>
          <h1 className="mt-8 text-6xl font-extrabold neon-text leading-tight">Welcome to
            <br/>NutriQuest</h1>
          <p className="mt-6 text-xl opacity-80">Master nutrition, save the planet, and level up through epic food adventures.</p>

          <div className="mt-8 flex items-center gap-4">
            <Link to="/plate" className="px-6 py-3 rounded-full bg-gradient-to-r from-primary to-accent text-black font-semibold">Start Your Quest</Link>
            <button className="px-6 py-3 rounded-full glass">Watch Demo</button>
          </div>

          <div className="mt-8 flex gap-6 text-sm opacity-80">
            <div>● 10,000+ Students</div>
            <div>● 500+ Schools</div>
          </div>
        </div>

        <div className="relative">
          <div className="w-full h-96 glass rounded-xl flex items-center justify-center">
            <div className="text-center">
              <div className="text-2xl neon-text font-bold">Level Up</div>
              <div className="mt-4 opacity-80">Interactive plate-building game & challenges</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
