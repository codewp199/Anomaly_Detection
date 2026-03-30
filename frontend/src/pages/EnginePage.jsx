import { useState } from 'react'
import { Upload, Sparkles, FileBarChart2 } from 'lucide-react'
import { analyzeOperationsFile } from '../lib/api'

export default function EnginePage({ onData }) {
  const [file, setFile] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!file) {
      setError('Please choose a CSV file first.')
      return
    }

    try {
      setLoading(true)
      setError('')
      const response = await analyzeOperationsFile(file)
      onData(response)
      setSuccess('Analysis completed successfully. Dashboard refreshed with the latest results.')
    } catch (err) {
      console.error('Upload error:', err)
      const message =
        err?.response?.data?.detail ||
        err?.message ||
        JSON.stringify(err?.response?.data) ||
        'Unable to process the file right now.'
      setError(message)
      setSuccess('')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="page-title">AI Engine</h2>
        <p className="page-subtitle">Upload any CSV with at least 2 numeric columns to run anomaly scoring, business impact estimation, and executive reporting.</p>
      </div>

      <div className="grid xl:grid-cols-[1.2fr_0.8fr] gap-5">
        <div className="card p-6">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
              <div className="mx-auto mb-4 h-14 w-14 rounded-2xl bg-white border border-slate-200 flex items-center justify-center">
                <Upload size={24} />
              </div>
              <p className="text-lg font-medium text-slate-900">Upload CSV</p>
              <p className="text-sm text-slate-500 mt-2">Works with any dataset that has at least 2 numeric columns. Optional text columns are used for record IDs and grouping.</p>
              <input
                type="file"
                accept=".csv"
                onChange={(e) => setFile(e.target.files?.[0] ?? null)}
                className="mt-5 block w-full text-sm text-slate-500 file:mr-4 file:rounded-xl file:border-0 file:bg-slate-900 file:px-4 file:py-2 file:text-white"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-white disabled:opacity-60"
            >
              <Sparkles size={18} />
              {loading ? 'Running anomaly analysis...' : 'Run AI Analysis'}
            </button>

            {error && <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 whitespace-pre-wrap">{error}</div>}
            {success && <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{success}</div>}
          </form>
        </div>

        <div className="space-y-5">
          <div className="card p-5">
            <div className="flex items-start gap-3">
              <div className="mt-1"><FileBarChart2 size={18} /></div>
              <div>
                <h3 className="font-semibold text-slate-900">How this feels real</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  This platform now supports flexible CSV uploads, so it can analyze operational, financial, transactional, support, or product datasets without hardcoded test schemas.
                </p>
              </div>
            </div>
          </div>

          <div className="card p-5">
            <h3 className="font-semibold text-slate-900">Suggested demo flow</h3>
            <ol className="mt-3 space-y-3 text-sm text-slate-600 list-decimal list-inside leading-6">
              <li>Upload any CSV with multiple numeric metrics.</li>
              <li>Review KPI movement and group-level anomaly hotspots.</li>
              <li>Explain how analysts prioritize top anomalies from the ranked table.</li>
              <li>Connect the platform to business outcomes like faster triage and lower manual review effort.</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  )
}
