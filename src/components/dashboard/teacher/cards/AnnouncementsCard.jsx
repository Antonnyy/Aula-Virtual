// src/components/dashboard/teacher/cards/AnnouncementsCard.jsx
export default function AnnouncementsCard() {
  const info = [
    {
      type: "info",
      title: "Actualización de Políticas Académicas",
      date: "2024-07-28",
      text:
        "Se han actualizado las políticas sobre la entrega de trabajos. Por favor, revisar el documento en la sección de Materiales.",
    },
    {
      type: "warn",
      title: "Capacitación Docente Obligatoria",
      date: "2024-07-25",
      text:
        "La capacitación sobre nuevas herramientas digitales será el día 15 de Agosto a las 10:00 AM. El enlace de Zoom será enviado a sus correos.",
    },
  ];

  return (
    <section className="rounded-xl bg-white shadow-sm border border-slate-200">
      <header className="px-4 py-3 border-b border-slate-200">
        <h3 className="font-bold text-slate-800">Anuncios Recientes de Administración</h3>
      </header>

      <div className="p-4 space-y-3">
        {info.map((a, i) => (
          <div
            key={i}
            className={`rounded-md border ${
              a.type === "info"
                ? "bg-sky-50 border-sky-200"
                : "bg-amber-50 border-amber-200"
            }`}
          >
            <div className="px-3 py-2 text-sm">
              <div className="font-semibold text-slate-800">
                {a.title} <span className="font-normal text-slate-500">– Publicado: {a.date}</span>
              </div>
              <p className="mt-1 text-slate-700">{a.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
