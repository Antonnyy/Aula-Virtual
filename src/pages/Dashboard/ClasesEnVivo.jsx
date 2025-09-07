/* src/pages/Dashboard/ClasesEnVivo.jsx */

import { useMemo, useState } from "react";

/* Iconitos inline (sin dependencias) */
const TvIcon = (props) => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" {...props}>
    <path d="M20 6H4a2 2 0 00-2 2v7a2 2 0 002 2h5l-2 2h10l-2-2h5a2 2 0 002-2V8a2 2 0 00-2-2z" />
  </svg>
);
const ClockIcon = (props) => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" {...props}>
    <path d="M12 1.75A10.25 10.25 0 112 12 10.26 10.26 0 0112 1.75zm.75 5.5a.75.75 0 00-1.5 0v5l4 2a.75.75 0 10.66-1.34l-3.16-1.58z" />
  </svg>
);
const CamIcon = (props) => (
  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" {...props}>
    <path d="M15 10.5V8a2 2 0 00-2-2H4a2 2 0 00-2 2v8a2 2 0 002 2h9a2 2 0 002-2v-2.5l6 3v-9l-6 3z" />
  </svg>
);

/* Etiquetas de estado */
function StatusPill({ status }) {
  if (status === "live")
    return (
      <span className="inline-flex items-center gap-2 rounded-full bg-red-50 px-3 py-1 text-[12px] font-semibold text-red-600 ring-1 ring-red-200">
        <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
        En vivo
      </span>
    );
  if (status === "upcoming")
    return (
      <span className="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-[12px] font-medium text-slate-700 ring-1 ring-slate-200">
        Próximamente
      </span>
    );
  return (
    <span className="inline-flex items-center rounded-full bg-slate-50 px-3 py-1 text-[12px] font-medium text-slate-500 ring-1 ring-slate-200">
      Finalizado
    </span>
  );
}

/* Item de clase */
function LiveClassItem({ item, onJoin }) {
  return (
    <li className="rounded-xl border border-slate-200 bg-white shadow-card">
      <div className="flex items-center gap-4 p-4">
        <div
          className={`grid h-10 w-10 place-items-center rounded-full ${
            item.status === "live" ? "bg-red-100 text-red-600" : "bg-slate-100 text-slate-600"
          }`}
        >
          {item.status === "live" ? <TvIcon /> : <ClockIcon />}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-3">
            <h3 className="truncate text-[15px] font-semibold text-slate-900">
              {item.title}
            </h3>
            <StatusPill status={item.status} />
          </div>
          <p className="mt-1 text-[12px] text-slate-600">{item.subtitle}</p>
        </div>

        {item.status === "live" ? (
          <button
            onClick={() => onJoin?.(item)}
            className="inline-flex items-center gap-2 rounded-md bg-brand-green px-4 py-2 text-[13px] font-semibold text-white shadow-sm hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-green/30"
          >
            <CamIcon />
            Unirse a la clase
          </button>
        ) : (
          <button
            disabled
            className="inline-flex cursor-not-allowed items-center rounded-md bg-slate-100 px-4 py-2 text-[13px] font-medium text-slate-600 ring-1 ring-slate-200"
          >
            Próximamente
          </button>
        )}
      </div>
    </li>
  );
}

/* Datos mock (cámbialos por tu backend cuando toque) */
const MOCK = [
  {
    id: "c1",
    title: "Derecho Penal Avanzado",
    subtitle: "Hoy, 10:00 AM – 12:00 PM",
    status: "live",
  },
  {
    id: "c2",
    title: "Litigación Oral",
    subtitle: "Hoy, 2:00 PM – 4:00 PM",
    status: "upcoming",
  },
  {
    id: "c3",
    title: "Derecho Procesal Civil",
    subtitle: "Mañana, 9:00 AM – 11:00 AM",
    status: "upcoming",
  },
  {
    id: "c4",
    title: "Argumentación Jurídica",
    subtitle: "Mañana, 1:00 PM – 3:00 PM",
    status: "upcoming",
  },
];

/* Top filters + listado */
export default function ClasesEnVivo() {
  const [q, setQ] = useState("");
  const [tab, setTab] = useState("todos"); // todos | hoy | mañana | en_vivo

  const filtered = useMemo(() => {
    const t = q.trim().toLowerCase();
    return MOCK.filter((c) => {
      const textMatch =
        !t ||
        c.title.toLowerCase().includes(t) ||
        c.subtitle.toLowerCase().includes(t);

      let tabMatch = true;
      if (tab === "en_vivo") tabMatch = c.status === "live";
      if (tab === "hoy") tabMatch = c.subtitle.toLowerCase().startsWith("hoy");
      if (tab === "mañana") tabMatch = c.subtitle.toLowerCase().startsWith("mañana");
      return textMatch && tabMatch;
    });
  }, [q, tab]);

  const join = (item) => {
    // TODO: aquí navegas a tu sala (zoom/meet/bbb) o abres modal
    // e.g., window.open(item.link, "_blank")
    console.log("Unirse a:", item.id);
  };

  return (
    <div className="p-4 md:p-6 space-y-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-semibold text-slate-900">Clases en Vivo</h2>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setTab("todos")}
            className={`rounded-md px-3 py-2 text-sm font-medium ring-1 ${
              tab === "todos"
                ? "bg-brand-green text-white ring-brand-green"
                : "bg-white text-slate-700 ring-slate-200 hover:bg-slate-50"
            }`}
          >
            Todas
          </button>
          <button
            onClick={() => setTab("en_vivo")}
            className={`rounded-md px-3 py-2 text-sm font-medium ring-1 ${
              tab === "en_vivo"
                ? "bg-red-600 text-white ring-red-600"
                : "bg-white text-slate-700 ring-slate-200 hover:bg-slate-50"
            }`}
          >
            En vivo
          </button>
          <button
            onClick={() => setTab("hoy")}
            className={`rounded-md px-3 py-2 text-sm font-medium ring-1 ${
              tab === "hoy"
                ? "bg-brand-yellow text-white ring-brand-yellow"
                : "bg-white text-slate-700 ring-slate-200 hover:bg-slate-50"
            }`}
          >
            Hoy
          </button>
          <button
            onClick={() => setTab("mañana")}
            className={`rounded-md px-3 py-2 text-sm font-medium ring-1 ${
              tab === "mañana"
                ? "bg-slate-800 text-white ring-slate-800"
                : "bg-white text-slate-700 ring-slate-200 hover:bg-slate-50"
            }`}
          >
            Mañana
          </button>

          <div className="relative ml-2">
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Buscar clase..."
              className="w-[220px] rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-green/30"
            />
            <svg
              viewBox="0 0 24 24"
              className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              fill="currentColor"
            >
              <path d="M10 2a8 8 0 105.29 14.29l4.7 4.7 1.41-1.41-4.7-4.7A8 8 0 0010 2zm0 2a6 6 0 110 12A6 6 0 0110 4z" />
            </svg>
          </div>
        </div>
      </div>

      {/* Lista */}
      <ul className="space-y-3">
        {filtered.map((item) => (
          <LiveClassItem key={item.id} item={item} onJoin={join} />
        ))}
        {filtered.length === 0 && (
          <li className="rounded-xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-500">
            No hay clases que coincidan con tu búsqueda.
          </li>
        )}
      </ul>
    </div>
  );
}
