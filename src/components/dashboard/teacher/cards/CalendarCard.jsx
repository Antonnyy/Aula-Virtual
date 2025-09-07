// src/components/dashboard/teacher/cards/CalendarCard.jsx
export default function CalendarCard() {
  const items = [
    {
      title: "Derecho Procesal Civil",
      time: "Hoy – 6:00 PM",
      cta: { label: "Unirse", kind: "join" },
    },
    {
      title: "Argumentación Jurídica",
      time: "Mañana – 7:00 PM",
      cta: { label: "Próximamente", kind: "soon" },
    },
    {
      title: "Derecho Penal Avanzado",
      time: "25/07 – 5:00 PM",
      cta: { label: "Próximamente", kind: "soon" },
    },
  ];

  return (
    <section className="rounded-xl bg-white shadow-sm border border-slate-200">
      <header className="px-4 py-3 border-b border-slate-200">
        <h3 className="font-bold text-slate-800">Calendario de clases</h3>
      </header>

      <ul className="p-4 space-y-3">
        {items.map((c, i) => (
          <li
            key={i}
            className="flex items-center justify-between rounded-md border border-slate-200 px-3 py-2"
          >
            <div>
              <div className="text-slate-800 font-medium">{c.title}</div>
              <div className="text-xs text-slate-500">{c.time}</div>
            </div>

            {c.cta.kind === "join" ? (
              <button
                className="inline-flex items-center gap-2 rounded-md bg-[#0e4b25] px-3 py-1.5 text-xs font-semibold text-white hover:opacity-95"
                type="button"
              >
                <span className="inline-block h-2 w-2 rounded-full bg-white/90" />
                {c.cta.label}
              </button>
            ) : (
              <div className="rounded-md bg-slate-100 px-3 py-1.5 text-xs text-slate-600">
                {c.cta.label}
              </div>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
