//src/app/router/pages/PlaceholderPage.tsx
//funcion PlaceholderPage: Componente de pantalla de marcador de posición que muestra 
//un título y un mensaje
//indicando que el módulo está en construcción. Se utiliza para indicar a los usuarios 
//que la funcionalidad aún no está disponible.
export default function PlaceholderPage({ title }: { title: string }) {
  return (
    <section className="rounded-card border border-line bg-surface p-8">
      <h1 className="text-xl font-semibold text-content">{title}</h1>
      <p className="mt-2 text-sm text-muted">Módulo en construcción.</p>
    </section>
  );
}
