import EmployerForm from '@/components/EmployerForm';

export default function EmployerFormPage() {
  return (
    <section className="section-shell py-16">
      <h1 className="section-title">Employer Form</h1>
      <p className="section-subtitle">Collect hiring criteria and sync submissions into Supabase table: employer_submissions.</p>
      <div className="mt-8">
        <EmployerForm />
      </div>
    </section>
  );
}
