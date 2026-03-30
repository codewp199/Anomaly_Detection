export default function DataTable({ rows }) {
  if (!rows?.length) {
    return <div className="card p-6 text-sm text-slate-500">No anomaly records available yet.</div>
  }

  const headers = Object.keys(rows[0])

  return (
    <div className="card overflow-hidden">
      <div className="overflow-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              {headers.map((header) => (
                <th key={header} className="px-4 py-3 text-left font-medium text-slate-500 whitespace-nowrap">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, idx) => (
              <tr key={idx} className="border-b border-slate-100 last:border-b-0 hover:bg-slate-50">
                {headers.map((header) => (
                  <td key={header} className="px-4 py-3 whitespace-nowrap text-slate-700">
                    {String(row[header])}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
