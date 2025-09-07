/* src/pages/Dashboard/Materiales.jsx */
import { useMemo, useState } from "react";

/* ------------------ Iconitos inline (sin librerías) ------------------ */
const PdfIcon = (p) => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" {...p}>
    <path d="M19 2H8a2 2 0 00-2 2v2H5a2 2 0 00-2 2v10a2 2 0 002 2h11a2 2 0 002-2v-2h1a2 2 0 002-2V4a2 2 0 00-2-2zm-3 16H5V8h11zM20 4v10h-1V4z" />
  </svg>
);
const VideoIcon = (p) => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" {...p}>
    <path d="M15 10.5V8a2 2 0 00-2-2H4a2 2 0 00-2 2v8a2 2 0 002 2h9a2 2 0 002-2v-2.5l6 3v-9l-6 3z" />
  </svg>
);
const DocIcon = (p) => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" {...p}>
    <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12V8z" />
    <path d="M14 2v6h6" />
  </svg>
);
const PptIcon = (p) => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" {...p}>
    <path d="M4 4h16v16H4z" />
    <path d="M7 8h5a3 3 0 110 6H7z" fill="#000" opacity=".15" />
  </svg>
);
const DownloadIcon = (p) => (
  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" {...p}>
    <path d="M12 3v10.17l3.59-3.58L17 11l-5 5-5-5 1.41-1.41L11 13.17V3zM5 19h14v2H5z" />
  </svg>
);
const EyeIcon = (p) => (
  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" {...p}>
    <path d="M12 5c-7 0-10 7-10 7s3 7 10 7 10-7 10-7-3-7-10-7zm0 12a5 5 0 110-10 5 5 0 010 10z" />
  </svg>
);

/* ------------------ Helpers ------------------ */
function typeMeta(t) {
  switch ((t || "").toLowerCase()) {
    case "pdf":
      return { label: "PDF", icon: PdfIcon, chip: "bg-red-50 text-red-700 ring-red-200" };
    case "video":
      return { label: "Video", icon: VideoIcon, chip: "bg-blue-50 text-blue-700 ring-blue-200" };
    case "documento":
      return { label: "Documento", icon: DocIcon, chip: "bg-amber-50 text-amber-700 ring-amber-200" };
    case "presentación":
    case "presentacion":
      return { label: "Presentación", icon: PptIcon, chip: "bg-purple-50 text-purple-700 ring-purple-200" };
    default:
      return { label: "Recurso", icon: DocIcon, chip: "bg-slate-50 text-slate-700 ring-slate-200" };
  }
}

/* ------------------ Item ------------------ */
function MaterialRow({ item, onView, onDownload }) {
  const meta = typeMeta(item.type);
  const Icon = meta.icon;

  return (
    <li className="flex items-center gap-4 rounded-lg border border-slate-200 bg-white px-4 py-3 shadow-card">
      {/* icono grande */}
      <div className="grid h-10 w-10 place-items-center rounded-lg bg-slate-100 text-slate-600">
        <Icon />
      </div>

      {/* texto */}
      <div className="min-w-0 flex-1">
        <p className="truncate text-[15px] font-medium text-slate-900">{item.title}</p>
        <div className="mt-1 flex items-center gap-2">
          <span
            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] ring-1 ${meta.chip}`}
          >
            {meta.label}
          </span>
          {item.size && (
            <span className="text-[11px] text-slate-500">• {item.size}</span>
          )}
        </div>
      </div>

      {/* acciones */}
      <div className="flex items-center gap-2">
        {item.download && (
          <button
            onClick={() => onDownload?.(item)}
            className="inline-flex items-center gap-2 rounded-md bg-white px-3 py-2 text-[12px] font-semibold text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-green/30"
          >
            <DownloadIcon /> Descargar
          </button>
        )}
        {item.view && (
          <button
            onClick={() => onView?.(item)}
            className="inline-flex items-center gap-2 rounded-md bg-brand-green px-3 py-2 text-[12px] font-semibold text-white shadow-sm hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-green/30"
          >
            <EyeIcon /> Ver
          </button>
        )}
      </div>
    </li>
  );
}

/* ------------------ Sección por curso ------------------ */
function CourseSection({ course, items, onView, onDownload }) {
  return (
    <section className="rounded-xl border border-slate-200 bg-slate-50 p-4 shadow-sm">
      <h3 className="px-1 pb-3 text-[15px] font-semibold text-slate-900">
        Curso: {course}
      </h3>
      <ul className="space-y-3">
        {items.map((it) => (
          <MaterialRow
            key={it.id}
            item={it}
            onView={onView}
            onDownload={onDownload}
          />
        ))}
      </ul>
    </section>
  );
}

/* ------------------ Mock data (reemplaza con backend luego) ------------------ */
const DATA = [
  {
    course: "Fundamentos de Marketing Digital",
    items: [
      { id: "m1", title: "Introducción al Curso", type: "PDF", size: "1.2 MB", download: true },
      { id: "m2", title: "Lección 1: Fundamentos", type: "Video", view: true },
      { id: "m3", title: "Guía de Estudio", type: "Documento", download: true },
      { id: "m4", title: "Diapositivas de la Clase", type: "Presentación", view: true },
    ],
  },
  {
    course: "Estrategias Avanzadas de Marketing",
    items: [
      { id: "m5", title: "Materiales Adicionales", type: "PDF", download: true },
      { id: "m6", title: "Lección 2: Avanzado", type: "Video", view: true },
    ],
  },
];

/* ------------------ Página ------------------ */
export default function Materiales() {
  const [q, setQ] = useState("");
  const [type, setType] = useState("todos"); // todos | pdf | video | documento | presentacion

  const filtered = useMemo(() => {
    const t = q.trim().toLowerCase();
    const normalize = (s) => (s || "").toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "");

    return DATA.map((group) => {
      const items = group.items.filter((it) => {
        const byText =
          !t ||
          normalize(it.title).includes(normalize(t)) ||
          normalize(group.course).includes(normalize(t));

        const itType = (it.type || "").toLowerCase();
        const byType =
          type === "todos" ||
          itType === type ||
          (type === "presentacion" && (itType === "presentación" || itType === "presentacion"));

        return byText && byType;
      });

      return { ...group, items };
    }).filter((g) => g.items.length > 0);
  }, [q, type]);

  const handleView = (item) => {
    // TODO: abrir modal o nueva pestaña con el recurso
    console.log("Ver:", item.id);
  };

  const handleDownload = (item) => {
    // TODO: forzar descarga (fetch + blob o link directo)
    console.log("Descargar:", item.id);
  };

  return (
    <div className="p-4 md:p-6 space-y-4">
      {/* Header + filtros */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-semibold text-slate-900">Materiales</h2>

        <div className="flex flex-wrap items-center gap-2">
          {/* filtro tipo */}
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-green/30"
          >
            <option value="todos">Todos los tipos</option>
            <option value="pdf">PDF</option>
            <option value="video">Video</option>
            <option value="documento">Documento</option>
            <option value="presentacion">Presentación</option>
          </select>

          {/* buscador */}
          <div className="relative">
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Buscar material o curso…"
              className="w-[260px] rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-green/30"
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

      {/* Grupos */}
      <div className="space-y-5">
        {filtered.map((g) => (
          <CourseSection
            key={g.course}
            course={g.course}
            items={g.items}
            onView={handleView}
            onDownload={handleDownload}
          />
        ))}

        {filtered.length === 0 && (
          <div className="rounded-xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-500">
            No se encontraron materiales para tu búsqueda.
          </div>
        )}
      </div>
    </div>
  );
}
