const sampleRows = [
  { id: 'W-001', type: 'Worker', name: 'Siti Nur', status: 'New', submittedAt: '2026-02-12' },
  { id: 'E-002', type: 'Employer', name: 'Chan Family', status: 'Reviewed', submittedAt: '2026-02-11' }
];

export default function AdminDashboardPage() {
  return (
    <section className="section-shell py-16">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="section-title">Admin Dashboard</h1>
          <p className="section-subtitle">View latest submissions and export CSV for operations workflow.</p>
        </div>
        <button className="rounded border border-navy px-4 py-2 text-sm font-medium text-navy">Export CSV</button>
      </div>

      <div className="mt-8 overflow-hidden rounded-xl border border-line">
        <table className="w-full border-collapse text-left text-sm">
          <thead className="bg-mist text-slate-600">
            <tr>
              <th className="px-4 py-3">ID</th>
              <th className="px-4 py-3">Type</th>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Submitted</th>
            </tr>
          </thead>
          <tbody>
            {sampleRows.map((row) => (
              <tr key={row.id} className="border-t border-line">
                <td className="px-4 py-3">{row.id}</td>
                <td className="px-4 py-3">{row.type}</td>
                <td className="px-4 py-3">{row.name}</td>
                <td className="px-4 py-3">{row.status}</td>
                <td className="px-4 py-3">{row.submittedAt}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
