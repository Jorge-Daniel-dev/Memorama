import { useState, useEffect } from 'react'
import './App.css'

const CARTAS = ['⚛️','🎨','🚀','🔥','🎮','⚡']
const crearBaraja = () =>
  [...CARTAS, ...CARTAS]
    .map((content, i) => ({ id: i, content, isFlipped: false, isMatched: false }))
    .sort(() => Math.random() - 0.5)

function App() {
  const [tarjetas, setTarjetas] = useState(crearBaraja)
  const [seleccionadas, setSeleccionadas] = useState([])
  const [clicks, setClicks] = useState(0)
  const [tiempo, setTiempo] = useState(0)

  const ganaste = tarjetas.every(c => c.isMatched)

  useEffect(() => {
    if (ganaste || clicks === 0) return
    const id = setInterval(() => setTiempo(t => t + 1), 1000)
    return () => clearInterval(id)
  }, [clicks, ganaste])

  const voltear = (id) => {
    const carta = tarjetas.find(c => c.id === id)
    if (carta.isFlipped || carta.isMatched || seleccionadas.length === 2) return

    const nuevas = tarjetas.map(c => c.id === id ? { ...c, isFlipped: true } : c)
    setTarjetas(nuevas)
    setClicks(c => c + 1)

    const sel = [...seleccionadas, id]
    if (sel.length < 2) return setSeleccionadas(sel)

    // Comparar par
    const [c1, c2] = sel.map(sid => nuevas.find(c => c.id === sid))
    if (c1.content === c2.content) {
      setTarjetas(prev => prev.map(c => sel.includes(c.id) ? { ...c, isMatched: true } : c))
      setSeleccionadas([])
    } else {
      setTimeout(() => {
        setTarjetas(prev => prev.map(c => sel.includes(c.id) ? { ...c, isFlipped: false } : c))
        setSeleccionadas([])
      }, 1000)
    }
  }

  const reiniciar = () => {
    setTarjetas(crearBaraja())
    setSeleccionadas([])
    setClicks(0)
    setTiempo(0)
  }

  const fmt = s => `${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`

  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-2xl bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 shadow-2xl">
        
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-extrabold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
            Memorama
          </h1>
          <div className="flex gap-4">
            {[['Movimientos', clicks, 'text-purple-400'], ['Tiempo', fmt(tiempo), 'text-pink-400']].map(([label, val, color]) => (
              <div key={label} className="bg-slate-800/80 border border-slate-700/50 px-4 py-2 rounded-xl text-center min-w-[90px]">
                <span className="block text-xs text-slate-400 uppercase tracking-wider">{label}</span>
                <span className={`text-xl font-bold ${color}`}>{val}</span>
              </div>
            ))}
          </div>
        </div>

        {ganaste && (
          <div className="text-center mb-6 p-4 bg-purple-500/20 border border-purple-400/30 rounded-2xl">
            <p className="text-2xl font-bold text-purple-300">🎉 ¡Ganaste en {clicks} movimientos!</p>
          </div>
        )}

        <div className="grid grid-cols-4 gap-4 mb-8">
          {tarjetas.map(card => (
            <div key={card.id} onClick={() => voltear(card.id)}
              className={`h-28 rounded-2xl border flex items-center justify-center text-4xl cursor-pointer select-none transition-all duration-300
                ${card.isMatched ? 'bg-green-800/50 border-green-500/50'
                : card.isFlipped ? 'bg-slate-800 border-pink-500/50'
                : 'bg-gradient-to-br from-purple-600 to-indigo-700 border-purple-400/30 text-2xl text-white/40 hover:scale-105'}`}
            >
              {card.isFlipped || card.isMatched ? card.content : '?'}
            </div>
          ))}
        </div>

        <div className="flex justify-center">
          <button onClick={reiniciar}
            className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold rounded-xl transition-all duration-200 hover:-translate-y-0.5">
            Reiniciar Juego
          </button>
        </div>

      </div>
    </div>
  )
}

export default App