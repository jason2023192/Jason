import WorkerForm from '@/components/WorkerForm';

export default function WorkerFormPage() {
  return (
    <section className="section-shell py-16">
      <h1 className="section-title">Worker Application Form（中 / EN / ID）</h1>
      <p className="section-subtitle">MVP UI for importing Tally questions and storing submissions in Supabase.</p>
      <div className="mt-8">
        <WorkerForm />
      </div>
    </section>
  );
}
