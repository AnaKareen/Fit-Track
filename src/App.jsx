import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Heart from './components/Heart'
import WeightChart from './components/WeightChart'
import Workout from './pages/Workout'
import Nutrition from './pages/Nutrition'


export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gradient-to-b from-white to-[#f7faf9] flex">

        {/* Sidebar */}
        <aside className="w-72 p-8 hidden md:block">
          <div className="glass soft-shadow rounded-3xl p-6 h-full">
            <h2 className="text-2xl font-semibold text-gray-800">FitTrack</h2>

            <nav className="mt-10 space-y-6 text-gray-500">
              <Link to="/" className="block hover:text-accent">Dashboard</Link>
              <Link to="/workout" className="block hover:text-accent">Workouts</Link>
              <Link to="/nutrition" className="block hover:text-accent">Nutrition</Link>
            </nav>

          </div>
        </aside>

        {/* Main */}
        <main className="flex-1 p-10">
          <div className="max-w-7xl mx-auto space-y-10">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/workout" element={<Workout />} />
              <Route path="/nutrition" element={<Nutrition />} />
            </Routes>

          </div>
        </main>
      </div>
    </BrowserRouter>
  )
}

function Dashboard() {
  return (
    <>
      {/* Header */}
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-semibold text-gray-800">
            Welcome back, Ana 👋
          </h1>
          <p className="text-gray-400 mt-2">Your health overview</p>
        </div>

        <div className="w-14 h-14 rounded-full glass soft-shadow" />
      </header>

      {/* Dashboard */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8">

        {/* Left */}
        <div className="space-y-6">
          <Card title="Current Weight" value="72.5 kg" sub="Goal: 70kg" />
          <Card title="Workouts this week" value="4 sessions" sub="6h 20m" />
        </div>

        {/* Center */}
        <div className="flex justify-center items-center">
          <div className="w-96 h-96 rounded-full glass soft-shadow flex items-center justify-center">
            <Heart />
          </div>
        </div>

        {/* Right */}
        <div className="space-y-6">
          <Card title="Calories Today" value="2100 kcal" sub="400 remaining" />
          <Card title="Best Lift" value="Deadlift 140kg" sub="Personal Record" />
        </div>
      </section>

      {/* Chart */}
      <section>
        <WeightChart />
      </section>
    </>
  )
}

function Card({ title, value, sub }) {
  return (
    <div className="glass soft-shadow p-6 rounded-3xl hover:scale-[1.02] transition">
      <p className="text-gray-400 text-sm">{title}</p>
      <h2 className="text-3xl font-semibold text-gray-800 mt-2">{value}</h2>
      <p className="text-sm text-accent mt-2">{sub}</p>
    </div>
  )
}
