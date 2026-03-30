import ChartCard from '../components/ChartCard'
import DataTable from '../components/DataTable'
import { BarChart, Bar, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis, LineChart, Line } from 'recharts'

export default function InsightsPage({ data }) {
  if (!data) {
    return (
      <div className="card p-8">
        <h2 className="page-title">Insights & Analytics</h2>
        <p className="page-subtitle">Run an analysis to unlock modeled drivers and anomaly distribution insights.</p>
      </div>
    )
  }

  const firstLabelKey = data.records_preview?.length ? Object.keys(data.records_preview[0])[0] : 'record'
  const lineData = data.records_preview.slice(0, 12).map((row) => ({
    label: row[firstLabelKey],
    value: row.anomaly_score,
  }))

  return (
    <div className="space-y-6">
      <div>
        <h2 className="page-title">Insights & Analytics</h2>
        <p className="page-subtitle">Transparent analytics layer for anomaly prioritization across flexible datasets.</p>
      </div>

      <div className="grid xl:grid-cols-2 gap-5">
        <ChartCard title="Feature Signal Strength" subtitle="Correlation-based proxy for anomaly influence">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data.feature_importance_proxy} layout="vertical" margin={{ left: 20 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis dataKey="label" type="category" width={160} />
              <Tooltip />
              <Bar dataKey="value" radius={[0, 8, 8, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Top Anomaly Score Curve" subtitle="Most critical records ranked by model score">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={lineData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="label" hide />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="value" strokeWidth={3} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <div>
        <h3 className="text-xl font-semibold text-slate-900 mb-3">Scored Record Preview</h3>
        <DataTable rows={data.records_preview} />
      </div>
    </div>
  )
}
