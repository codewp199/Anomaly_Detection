import { Activity, BarChart3, BrainCircuit, ShieldAlert } from 'lucide-react'
import { NavLink } from 'react-router-dom'

const items = [
  { to: '/', label: 'Executive Overview', icon: Activity },
  { to: '/insights', label: 'Insights & Analytics', icon: BarChart3 },
  { to: '/engine', label: 'AI Engine', icon: BrainCircuit },
]

export default function Sidebar() {
  return (
    <aside className="w-full lg:w-72">
      <div className="card p-5 sticky top-6">
        <div className="flex items-center gap-3 mb-8">
          <div className="h-11 w-11 rounded-2xl bg-slate-900 text-white flex items-center justify-center">
            <ShieldAlert size={20} />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-slate-400">Internal AI Platform</p>
            <h1 className="text-lg font-semibold">Ops Anomaly Radar</h1>
          </div>
        </div>
        <nav className="space-y-2">
          {items.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-4 py-3 text-sm transition ${
                  isActive ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
                }`
              }
            >
              <Icon size={18} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="mt-8 rounded-2xl bg-slate-50 border border-slate-200 p-4">
          <p className="text-xs uppercase tracking-wide text-slate-400 mb-2">Business Outcome</p>
          <p className="text-sm text-slate-700 leading-6">
            Reduced manual monitoring effort, accelerated anomaly triage, and improved operational risk visibility.
          </p>
        </div>
      </div>
    </aside>
  )
}
