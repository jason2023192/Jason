'use client';

import { scenarioQuestions } from '@/data/workerQuestions';

export default function WorkerForm() {
  return (
    <form className="space-y-8">
      <section className="form-card">
        <h2 className="text-xl font-semibold">Basic Information</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {['Full Name', 'Age', 'Height', 'Weight', 'Phone', 'Nationality', 'English Level', 'Cantonese Level', 'Education', 'Passport Number', 'Visa Expiry Date'].map((field) => (
            <label key={field} className="text-sm">
              <span className="mb-1 block text-slate-600">{field}</span>
              <input className="w-full rounded border border-line px-3 py-2" placeholder={field} />
            </label>
          ))}
        </div>
      </section>

      <section className="form-card">
        <h2 className="text-xl font-semibold">Work Experience</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {['Previous employer details', 'Contract completion date', 'Reason for leaving', 'Working region'].map((field) => (
            <label key={field} className="text-sm">
              <span className="mb-1 block text-slate-600">{field}</span>
              <input className="w-full rounded border border-line px-3 py-2" placeholder={field} />
            </label>
          ))}
        </div>
      </section>

      <section className="form-card">
        <h2 className="text-xl font-semibold">Lifestyle</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {['Religion', 'Need prayer time', 'Vegetarian', 'Can cook meat', 'Sleeping preference', 'Smoking'].map((field) => (
            <label key={field} className="text-sm">
              <span className="mb-1 block text-slate-600">{field}</span>
              <input className="w-full rounded border border-line px-3 py-2" placeholder={field} />
            </label>
          ))}
        </div>
      </section>

      <section className="form-card">
        <h2 className="text-xl font-semibold">Health / Finance / Social</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {['Health declaration', 'Any debt', 'Facebook', 'Instagram'].map((field) => (
            <label key={field} className="text-sm">
              <span className="mb-1 block text-slate-600">{field}</span>
              <input className="w-full rounded border border-line px-3 py-2" placeholder={field} />
            </label>
          ))}
          <label className="text-sm md:col-span-2">
            <span className="mb-1 block text-slate-600">Profile photo upload (max 10MB)</span>
            <input type="file" className="w-full rounded border border-line px-3 py-2" />
          </label>
        </div>
      </section>

      <section className="form-card">
        <h2 className="text-xl font-semibold">Values Questionnaire (20 scenario questions)</h2>
        <div className="mt-4 space-y-4">
          {scenarioQuestions.map((question, index) => (
            <label key={question} className="block text-sm">
              <span className="mb-1 block text-slate-600">{index + 1}. {question}</span>
              <textarea className="min-h-20 w-full rounded border border-line px-3 py-2" />
            </label>
          ))}
        </div>
      </section>

      <button type="submit" className="rounded bg-navy px-6 py-3 text-sm font-medium text-white">Submit Worker Application</button>
    </form>
  );
}
