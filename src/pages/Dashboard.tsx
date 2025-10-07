import React from 'react'

function StatCard({title, value}:{title:string,value:React.ReactNode}){
  return (
    <div className="glass p-6 rounded-xl">
      <div className="text-sm opacity-70">{title}</div>
      <div className="text-2xl font-bold mt-2">{value}</div>
    </div>
  )
}

export default function Dashboard(){
  return (
    <section className="py-8">
      <h2 className="text-4xl font-extrabold neon-text">Welcome back, Explorer!</h2>
      <p className="mt-2 opacity-80">Ready to level up your nutrition knowledge?</p>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-6 mt-8">
        <StatCard title="Streak" value={<><div className="text-3xl font-bold">7 days</div></>} />
        <StatCard title="Eco Score" value={<div className="text-3xl font-bold">850</div>} />
        <StatCard title="Level" value={<div className="text-3xl font-bold">12</div>} />
        <StatCard title="Badges" value={<div className="text-3xl font-bold">2/4</div>} />
      </div>

      <div className="mt-8 glass p-6 rounded-xl">
        <div className="flex justify-between items-center">
          <div>Level Progress</div>
          <div className="opacity-70">2400 / 3000 XP</div>
        </div>
        <div className="mt-4 bg-gray-800 h-3 rounded-full overflow-hidden">
          <div style={{width:'80%'}} className="h-3 bg-gradient-to-r from-primary to-accent"></div>
        </div>
      </div>

      <div className="mt-8 glass p-6 rounded-xl">
        <h3 className="text-xl font-semibold">Your Badges</h3>
        <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="p-6 rounded-lg bg-gradient-to-br from-purple-800 to-purple-700">Zero Waste Hero</div>
          <div className="p-6 rounded-lg bg-gradient-to-br from-purple-700 to-pink-700">Plate Master</div>
          <div className="p-6 rounded-lg bg-gray-900 opacity-60">Nutrition Ninja</div>
          <div className="p-6 rounded-lg bg-gray-900 opacity-60">Eco Champion</div>
        </div>
      </div>
    </section>
  )
}
