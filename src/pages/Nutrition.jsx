import { useState, useEffect } from 'react'

export default function Nutrition() {
  const [meals, setMeals] = useState([])
  const [form, setForm] = useState({
    food: '',
    calories: '',
    date: new Date().toISOString().slice(0, 10),
  })

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('meals')) || []
    setMeals(saved)
  }, [])

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function addMeal() {
    if (!form.food || !form.calories || !form.date) return

    const newMeal = {
      ...form,
      id: Date.now(),
      calories: Number(form.calories),
    }

    const updated = [newMeal, ...meals]
    setMeals(updated)
    localStorage.setItem('meals', JSON.stringify(updated))

    setForm({
      food: '',
      calories: '',
      date: new Date().toISOString().slice(0, 10),
    })
  }

  // Total de calorías del día seleccionado
  const totalToday = meals
    .filter(m => m.date === form.date)
    .reduce((sum, m) => sum + m.calories, 0)

  return (
    <div className="space-y-10">

      {/* Header */}
      <div>
        <h1 className="text-3xl font-semibold text-gray-800">Nutrition</h1>
        <p className="text-gray-400">Track your daily calories</p>
      </div>

      {/* Métrica principal */}
      <div className="glass soft-shadow p-6 rounded-3xl text-center">
        <p className="text-gray-400 text-sm">Total calories for {form.date}</p>
        <p className="text-4xl font-semibold text-gray-800 mt-2">
          {totalToday} kcal
        </p>
      </div>

      {/* Formulario */}
      <div className="glass soft-shadow p-8 rounded-3xl space-y-6">
        <h2 className="text-xl font-semibold text-gray-800">Add meal</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            name="food"
            value={form.food}
            onChange={handleChange}
            placeholder="Food (e.g. Oatmeal)"
            className="p-4 rounded-2xl bg-white/60 border border-white focus:outline-none"
          />

          <input
            name="calories"
            type="number"
            value={form.calories}
            onChange={handleChange}
            placeholder="Calories"
            className="p-4 rounded-2xl bg-white/60 border border-white focus:outline-none"
          />

          <input
            name="date"
            type="date"
            value={form.date}
            onChange={handleChange}
            className="p-4 rounded-2xl bg-white/60 border border-white focus:outline-none"
          />
        </div>

        <button
          onClick={addMeal}
          className="px-6 py-3 rounded-2xl bg-accent text-white font-medium hover:opacity-90 transition"
        >
          Add meal
        </button>
      </div>

      {/* Historial */}
      <div className="glass soft-shadow p-8 rounded-3xl space-y-4">
        <h2 className="text-xl font-semibold text-gray-800">History</h2>

        {meals.length === 0 && (
          <p className="text-gray-400">No meals registered yet.</p>
        )}

        {meals.map(m => (
          <div
            key={m.id}
            className="flex justify-between bg-white/60 p-4 rounded-2xl"
          >
            <div>
              <p className="font-medium text-gray-800">{m.food}</p>
              <p className="text-sm text-gray-400">{m.date}</p>
            </div>
            <span className="text-gray-600">{m.calories} kcal</span>
          </div>
        ))}
      </div>
    </div>
  )
}
