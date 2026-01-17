import { useState, useEffect } from 'react'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

export default function WeightChart() {
  const [data, setData] = useState([])
  const [weight, setWeight] = useState('')

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('weights')) || []
    setData(saved)
  }, [])

  function addWeight() {
    if (!weight) return

    const newEntry = {
      date: new Date().toLocaleDateString('es-MX', { day: '2-digit', month: 'short' }),
      weight: Number(weight),
    }

    const updated = [...data, newEntry]
    setData(updated)
    localStorage.setItem('weights', JSON.stringify(updated))
    setWeight('')
  }

  // ---- MÉTRICAS INTELIGENTES ----
  const current = data.length ? data[data.length - 1].weight : '--'
  const best = data.length ? Math.min(...data.map(d => d.weight)) : '--'
  const avg = data.length
    ? (data.reduce((sum, d) => sum + d.weight, 0) / data.length).toFixed(1)
    : '--'
  const progress =
    data.length > 1
      ? (data[data.length - 1].weight - data[0].weight).toFixed(1)
      : '--'

  return (
    <div className="glass soft-shadow p-8 rounded-3xl space-y-8">

      {/* MÉTRICAS */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <Metric title="Current" value={current} unit="kg" />
        <Metric title="Average" value={avg} unit="kg" />
        <Metric title="Best" value={best} unit="kg" />
        <Metric title="Progress" value={progress} unit="kg" />
      </div>

      {/* INPUT */}
      <div className="flex gap-4">
        <input
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
          placeholder="Enter weight"
          className="flex-1 p-4 rounded-2xl bg-white/60 backdrop-blur border border-white focus:outline-none focus:ring-2 focus:ring-accent"
        />
        <button
          onClick={addWeight}
          className="px-6 rounded-2xl bg-accent text-white font-medium hover:opacity-90 transition"
        >
          Add
        </button>
      </div>

      {/* CHART */}
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorWeight" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#7BDCB5" stopOpacity={0.4} />
                <stop offset="100%" stopColor="#7BDCB5" stopOpacity={0} />
              </linearGradient>
            </defs>

            <XAxis dataKey="date" axisLine={false} tickLine={false} />
            <YAxis axisLine={false} tickLine={false} />
            <Tooltip />

            <Area
              type="monotone"
              dataKey="weight"
              stroke="#7BDCB5"
              strokeWidth={3}
              fill="url(#colorWeight)"
              dot={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

function Metric({ title, value, unit }) {
  return (
    <div className="glass soft-shadow p-5 rounded-2xl text-center">
      <p className="text-sm text-gray-400">{title}</p>
      <p className="text-2xl font-semibold text-gray-800 mt-1">
        {value} <span className="text-sm text-gray-400">{unit}</span>
      </p>
    </div>
  )
}
