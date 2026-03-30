export default function ChartCard({ title, children, subtitle }) {
  return (
    <div className="card p-5">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
        {subtitle && <p className="text-sm text-slate-500 mt-1">{subtitle}</p>}
      </div>
      <div className="h-80">{children}</div>
    </div>
  )
}
