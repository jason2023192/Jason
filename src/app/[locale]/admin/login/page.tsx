import Link from 'next/link';

export default function AdminLoginPage({ params }: { params: { locale: string } }) {
  return (
    <section className="section-shell py-20">
      <div className="mx-auto max-w-lg form-card">
        <h1 className="text-3xl font-semibold text-navy">Admin Login</h1>
        <p className="mt-3 text-slate-600">Supabase Auth email/password entry point for agency consultants.</p>
        <form className="mt-6 space-y-4">
          <label className="text-sm">
            <span className="mb-1 block text-slate-600">Email</span>
            <input type="email" className="w-full rounded border border-line px-3 py-2" />
          </label>
          <label className="text-sm">
            <span className="mb-1 block text-slate-600">Password</span>
            <input type="password" className="w-full rounded border border-line px-3 py-2" />
          </label>
          <button className="w-full rounded bg-navy px-4 py-3 text-white">Login</button>
        </form>
        <Link href={`/${params.locale}/admin/dashboard`} className="mt-4 inline-block text-sm text-navy underline">
          Go to dashboard framework
        </Link>
      </div>
    </section>
  );
}
