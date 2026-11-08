export default function PlaceholderPage({ title }: { title: string }) {
  return (
    <section className="rounded-card border border-line bg-surface p-8">
      <h1 className="text-xl font-semibold text-content">{title}</h1>
      <p className="mt-2 text-sm text-muted">Módulo en construcción.</p>
    </section>
  );
}
