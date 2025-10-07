import React, { useState } from 'react'

const FOODS = ['Chicken','Rice','Broccoli','Apple','Milk','Fish','Pasta','Carrot','Banana','Cheese']

export default function PlateBuilder(){
  const [selected, setSelected] = useState<string[]>([])
  function toggle(food:string){
    if(selected.includes(food)) setSelected(s=>s.filter(f=>f!==food))
    else if(selected.length<5) setSelected(s=>[...s,food])
  }

  return (
    <section className="py-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="glass p-6 rounded-xl">
        <h3 className="text-xl font-semibold">Available Foods</h3>
        <div className="mt-4 grid grid-cols-2 gap-4">
          {FOODS.map(f=> (
            <button key={f} onClick={()=>toggle(f)} className={`p-4 rounded-lg text-left ${selected.includes(f)?'ring-2 ring-accent':''}`}>
              <div className="font-semibold">{f}</div>
            </button>
          ))}
        </div>
      </div>

      <div className="glass p-6 rounded-xl flex flex-col items-center justify-center">
        <div className="w-64 h-64 rounded-full border-4 border-dashed border-purple-700 flex items-center justify-center"> 
          {selected.length===0 ? <div className="opacity-60">Drag foods here to build your plate</div> : (
            <ul className="text-center">
              {selected.map(s=> <li key={s} className="my-1">{s}</li>)}
            </ul>
          )}
        </div>

        <div className="w-full mt-6">
          <div className="text-center opacity-80">{selected.length}/5 foods selected</div>
          <div className="mt-3 bg-gray-800 h-3 rounded-full overflow-hidden">
            <div style={{width:`${(selected.length/5)*100}%`}} className="h-3 bg-gradient-to-r from-primary to-accent"></div>
          </div>
        </div>

        <button className="mt-6 px-8 py-3 rounded-full bg-gradient-to-r from-primary to-neon text-black font-semibold">Check Balance</button>
      </div>
    </section>
  )
}
