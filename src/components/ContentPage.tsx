export default function ContentPage({ title, description }: { title: string; description: string }) {
  return (
    <section className="section-shell py-20">
      <h1 className="section-title">{title}</h1>
      <p className="section-subtitle">{description}</p>
      <div className="mt-12 rounded-xl border border-dashed border-line p-10 text-slate-500">
        MVP framework page. Add CMS content, images, and richer sections in next iteration.
      </div>
    </section>
  );
}
