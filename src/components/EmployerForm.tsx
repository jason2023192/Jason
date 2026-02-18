'use client';

export default function EmployerForm() {
  return (
    <form className="form-card space-y-4">
      <h2 className="text-xl font-semibold">Employer Requirement Form</h2>
      <div className="grid gap-4 md:grid-cols-2">
        {[
          'Employer name',
          'Contact number',
          'Email',
          'Home district',
          'Family size',
          'Children / Elderly info',
          'Main duties',
          'Preferred nationality',
          'Preferred language',
          'Budget range',
          'Expected start date'
        ].map((field) => (
          <label key={field} className="text-sm">
            <span className="mb-1 block text-slate-600">{field}</span>
            <input className="w-full rounded border border-line px-3 py-2" placeholder={field} />
          </label>
        ))}
      </div>
      <label className="block text-sm">
        <span className="mb-1 block text-slate-600">Additional notes</span>
        <textarea className="min-h-28 w-full rounded border border-line px-3 py-2" />
      </label>
      <button type="submit" className="rounded bg-navy px-6 py-3 text-sm font-medium text-white">Submit Employer Request</button>
    </form>
  );
}
