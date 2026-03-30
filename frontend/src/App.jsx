import { Routes, Route } from 'react-router-dom'
import { useEffect, useState } from 'react'
import Sidebar from './components/Sidebar'
import OverviewPage from './pages/OverviewPage'
import InsightsPage from './pages/InsightsPage'
import EnginePage from './pages/EnginePage'

export default function App() {
  const [data, setData] = useState(null)

  useEffect(() => {
    document.title = 'Ops Anomaly Radar'
  }, [])

  return (
    <div className="min-h-screen p-4 lg:p-6">
      <div className="mx-auto max-w-7xl flex flex-col lg:flex-row gap-6">
        <Sidebar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<OverviewPage data={data} />} />
            <Route path="/insights" element={<InsightsPage data={data} />} />
            <Route path="/engine" element={<EnginePage onData={setData} />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}
