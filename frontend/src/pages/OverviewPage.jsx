import KpiCard from '../components/KpiCard'
import ChartCard from '../components/ChartCard'
import DataTable from '../components/DataTable'
import { BarChart, Bar, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis, PieChart, Pie, Cell } from 'recharts'

export default function OverviewPage({ data }) {
  if (!data) {
    return <EmptyState />
  }

  const { business_context, kpis, anomaly_trend, severity_breakdown, top_anomalies } = data

  return (
    <div className="space-y-6">
      <div>
        <h2 className="page-title">Executive Overview</h2>
        <p className="page-subtitle">Production-style anomaly monitoring designed for operations, analytics, and decision teams.</p>
      </div>

      <div className="card p-6">
        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-5 text-sm">
          <InfoItem title="Company Type" value={business_context.company_type} />
          <InfoItem title="Problem" value={business_context.problem} />
          <InfoItem title="Why It Matters" value={business_context.why_it_matters} />
          <InfoItem title="Detected Schema" value={business_context.dataset_summary} />
        </div>
      </div>

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
        <KpiCard title="Total Records" value={kpis.total_records} note="Validated through upload pipeline" />
        <KpiCard title="Anomalies Detected" value={kpis.anomalies_detected} note="Ranked for analyst triage" />
        <KpiCard title="Anomaly Rate" value={`${kpis.anomaly_rate}%`} note="Detected across uploaded data" />
        <KpiCard title="Manual Hours Saved" value={kpis.estimated_manual_hours_saved} note="Estimated analyst time reduction" />
        <KpiCard title="Risk Reduction" value={`${kpis.estimated_risk_reduction_pct}%`} note="Projected operations risk reduction" />
        <KpiCard title="Precision Proxy" value={`${kpis.model_precision_proxy}%`} note="Representative benchmark for anomaly triage" />
      </div>

      <div className="grid xl:grid-cols-2 gap-5">
        <ChartCard title="Anomaly Volume by Group" subtitle="Hotspots based on the detected grouping column">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={anomaly_trend}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="label" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Severity Breakdown" subtitle="High-severity items accelerate triage">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={severity_breakdown} dataKey="value" nameKey="label" innerRadius={70} outerRadius={110} paddingAngle={4}>
                {severity_breakdown.map((entry, index) => (
                  <Cell key={index} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <div>
        <h3 className="text-xl font-semibold text-slate-900 mb-3">Top Prioritized Anomalies</h3>
        <DataTable rows={top_anomalies} />
      </div>
    </div>
  )
}

function InfoItem({ title, value }) {
  return (
    <div>
      <p className="text-xs uppercase tracking-wide text-slate-400 mb-2">{title}</p>
      <p className="text-slate-800 leading-6">{value}</p>
    </div>
  )
}

function EmptyState() {
  return (
    <div className="card p-8">
      <h2 className="page-title">Executive Overview</h2>
      <p className="page-subtitle">Upload any CSV with at least 2 numeric columns in the AI Engine tab to generate metrics and insights.</p>
    </div>
  )
}
