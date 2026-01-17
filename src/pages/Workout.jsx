import { useState, useEffect } from 'react'

export default function Workout() {
    const [workouts, setWorkouts] = useState([])
    const [form, setForm] = useState({
        exercise: '',
        sets: '',
        reps: '',
        weight: '',
    })

    useEffect(() => {
        const saved = JSON.parse(localStorage.getItem('workouts')) || []
        setWorkouts(saved)
    }, [])

    function handleChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    function addWorkout() {
        console.log("Intentando guardar:", form)

        if (
            form.exercise.trim() === '' ||
            form.sets === '' ||
            form.reps === '' ||
            form.weight === ''
        ) {
            alert("Completa todos los campos")
            return
        }

        const newWorkout = {
            ...form,
            id: Date.now(),
            date: new Date().toLocaleDateString('es-MX'),
        }

        const updated = [newWorkout, ...workouts]

        setWorkouts(updated)
        localStorage.setItem('workouts', JSON.stringify(updated))

        setForm({ exercise: '', sets: '', reps: '', weight: '' })
    }


    // --------------------
    // MÉTRICAS INTELIGENTES
    // --------------------

    // Total workouts
    const totalWorkouts = workouts.length

    // Volumen total
    const totalVolume = workouts.reduce((sum, w) => {
        return sum + w.sets * w.reps * w.weight
    }, 0)

    // PR por ejercicio
    const prs = {}
    workouts.forEach(w => {
        if (!prs[w.exercise] || Number(w.weight) > prs[w.exercise]) {
            prs[w.exercise] = Number(w.weight)
        }
    })

    return (
        <div className="space-y-10">

            {/* HEADER */}
            <div>
                <h1 className="text-3xl font-semibold text-gray-800">Workouts</h1>
                <p className="text-gray-400">Track your training with real metrics</p>
            </div>

            {/* MÉTRICAS */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Stat title="Total workouts" value={totalWorkouts} />
                <Stat title="Total volume" value={totalVolume.toLocaleString()} unit="kg" />
                <Stat title="Exercises tracked" value={Object.keys(prs).length} />
            </div>

            {/* FORM */}
            <div className="glass soft-shadow p-8 rounded-3xl space-y-6">
                <h2 className="text-xl font-semibold text-gray-800">Add workout</h2>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <input name="exercise" value={form.exercise} onChange={handleChange}
                        placeholder="Exercise"
                        className="p-4 rounded-2xl bg-white/60 border border-white focus:outline-none" />

                    <input name="sets" value={form.sets} onChange={handleChange}
                        placeholder="Sets" type="number"
                        className="p-4 rounded-2xl bg-white/60 border border-white focus:outline-none" />

                    <input name="reps" value={form.reps} onChange={handleChange}
                        placeholder="Reps" type="number"
                        className="p-4 rounded-2xl bg-white/60 border border-white focus:outline-none" />

                    <input name="weight" value={form.weight} onChange={handleChange}
                        placeholder="Weight (kg)" type="number"
                        className="p-4 rounded-2xl bg-white/60 border border-white focus:outline-none" />
                </div>

                <button
                    onClick={addWorkout}
                    className="px-6 py-3 rounded-2xl bg-accent text-white font-medium hover:opacity-90 transition"
                >
                    Add workout
                </button>
            </div>

            {/* PERSONAL RECORDS */}
            <div className="glass soft-shadow p-8 rounded-3xl space-y-4">
                <h2 className="text-xl font-semibold text-gray-800">🏆 Personal Records</h2>

                {Object.keys(prs).length === 0 && (
                    <p className="text-gray-400">No PRs yet.</p>
                )}

                {Object.entries(prs).map(([exercise, weight]) => (
                    <div key={exercise} className="flex justify-between bg-white/60 p-4 rounded-2xl">
                        <span className="font-medium text-gray-800">{exercise}</span>
                        <span className="text-gray-500">{weight} kg</span>
                    </div>
                ))}
            </div>

            {/* HISTORIAL */}
            <div className="glass soft-shadow p-8 rounded-3xl space-y-4">
                <h2 className="text-xl font-semibold text-gray-800">History</h2>

                {workouts.length === 0 && (
                    <p className="text-gray-400">No workouts yet.</p>
                )}

                {workouts.map(w => (
                    <div key={w.id} className="flex justify-between bg-white/60 p-4 rounded-2xl">
                        <div>
                            <p className="font-medium text-gray-800">{w.exercise}</p>
                            <p className="text-sm text-gray-400">
                                {w.sets} sets · {w.reps} reps · {w.weight} kg
                            </p>
                        </div>
                        <span className="text-sm text-gray-400">{w.date}</span>
                    </div>
                ))}
            </div>
        </div>
    )
}

function Stat({ title, value, unit }) {
    return (
        <div className="glass soft-shadow p-6 rounded-3xl text-center">
            <p className="text-sm text-gray-400">{title}</p>
            <p className="text-3xl font-semibold text-gray-800">
                {value} {unit && <span className="text-sm text-gray-400">{unit}</span>}
            </p>
        </div>
    )
}
