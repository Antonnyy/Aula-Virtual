/* src/pages/Dashboard/Pagos.jsx */
import { useMemo, useState } from "react";

/* === Badges por estado === */
const STATUS_META = {
  pagado: {
    text: "Pagado",
    chip: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    button: { label: "Ver curso", style: "bg-brand-green text-white hover:brightness-110" },
  },
  pendiente: {
    text: "Pendiente",
    chip: "bg-rose-50 text-rose-700 ring-rose-200",
    button: { label: "Pagar ahora", style: "bg-brand-yellow text-white hover:brightness-110" },
  },
  vencido: {
    text: "Vencido",
    chip: "bg-amber-50 text-amber-800 ring-amber-200",
    button: { label: "Renovar", style: "bg-slate-800 text-white hover:brightness-110" },
  },
};

function StatusBadge({ status }) {
  const meta = STATUS_META[status] ?? STATUS_META.pendiente;
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[12px] ring-1 ${meta.chip}`}>
      {meta.text}
    </span>
  );
}

/* === Tarjeta de curso === */
function CoursePayCard({ course, onPrimary }) {
  const meta = STATUS_META[course.status] ?? STATUS_META.pendiente;

  return (
    <article className="group card overflow-hidden transition-shadow hover:shadow-lg">
      {/* Imagen / cover */}
      <div className="relative h-36 w-full overflow-hidden bg-slate-200">
        <img
          src={course.cover}
          alt={course.title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          onError={(e) => (e.currentTarget.style.display = "none")}
        />
        {/* sombra superior suave */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/10 via-black/0" />
      </div>

      {/* Contenido */}
      <div className="p-4">
        <h3 className="line-clamp-1 text-[16px] font-semibold text-slate-900">{course.title}</h3>
        <p className="mt-1 line-clamp-2 text-[13px] text-slate-600">{course.description}</p>

        {/* Estado + CTA */}
        <div className="mt-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-[12px] text-slate-500">Estado:</span>
            <StatusBadge status={course.status} />
          </div>

          <button
            onClick={() => onPrimary?.(course)}
            className={`rounded-md px-3 py-2 text-[12px] font-semibold shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-green/30 ${meta.button.style}`}
          >
            {meta.button.label}
          </button>
        </div>

        {/* Info secundaria */}
        <div className="mt-3 flex flex-wrap items-center gap-3 text-[12px] text-slate-500">
          {course.due && (
            <span className="rounded-md bg-slate-100 px-2 py-1">Vencimiento: {course.due}</span>
          )}
          {course.amount && (
            <span className="rounded-md bg-slate-100 px-2 py-1">Importe: S/ {course.amount.toFixed(2)}</span>
          )}
        </div>
      </div>
    </article>
  );
}

/* === Datos mock: sustituye por fetch cuando conectes backend === */
const COURSES = [
  {
    id: "c1",
    title: "Derecho Penal Avanzado",
    description:
      "Actualizaciones sobre doctrina y jurisprudencia penal con enfoque práctico.",
    cover:
      "https://images.unsplash.com/photo-1547586696-ea22b4d4235d?q=80&w=1600&auto=format&fit=crop",
    status: "pagado",
    amount: 0,
  },
  {
    id: "c2",
    title: "Contratos Civiles y Comerciales",
    description:
      "Teoría general del contrato y principales aplicaciones en la práctica.",
    cover:
      "https://images.unsplash.com/photo-1481277542470-605612bd2d61?q=80&w=1600&auto=format&fit=crop",
    status: "pendiente",
    due: "30 de Septiembre",
    amount: 150.0,
  },
  {
    id: "c3",
    title: "Derecho Laboral y Seguridad Social",
    description:
      "Relaciones laborales individuales y colectivas. Seguridad social.",
    cover:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1600&auto=format&fit=crop",
    status: "pagado",
    amount: 0,
  },
  {
    id: "c4",
    title: "Procedimiento Administrativo",
    description:
      "Herramientas para litigar ante la administración pública.",
    cover:
      "https://images.unsplash.com/photo-1496307653780-42ee777d4833?q=80&w=1600&auto=format&fit=crop",
    status: "vencido",
    due: "15 de Agosto",
    amount: 150.0,
  },
  {
    id: "c5",
    title: "Derecho Constitucional Aplicado",
    description:
      "Control constitucional y procesos constitucionales con casuística.",
    cover:
      "https://images.unsplash.com/photo-1524578271613-d550eacf6090?q=80&w=1600&auto=format&fit=crop",
    status: "pendiente",
    due: "10 de Octubre",
    amount: 180.0,
  },
  {
    id: "c6",
    title: "Litigación Oral",
    description: "Técnicas para audiencias y juicio oral.",
    cover:
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1600&auto=format&fit=crop",
    status: "pagado",
  },
];

/* === Página === */
export default function Pagos() {
  const [q, setQ] = useState("");
  const [tab, setTab] = useState("todos"); // todos | pagado | pendiente | vencido

  const filtered = useMemo(() => {
    const t = q.trim().toLowerCase();
    return COURSES.filter((c) => {
      const matchText =
        !t ||
        c.title.toLowerCase().includes(t) ||
        c.description.toLowerCase().includes(t);
      const matchTab = tab === "todos" ? true : c.status === tab;
      return matchText && matchTab;
    });
  }, [q, tab]);

  const onPrimary = (course) => {
    if (course.status === "pagado") {
      // Navegar al curso
      console.log("Ir al curso:", course.id);
    } else if (course.status === "pendiente") {
      // Flujo de pago
      console.log("Pagar ahora:", course.id);
    } else {
      // Renovar
      console.log("Renovar:", course.id);
    }
  };

  return (
    <div className="p-4 md:p-6 space-y-4">
      {/* Header + filtros */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-semibold text-slate-900">Pagos</h2>

        <div className="flex flex-wrap items-center gap-2">
          {/* Tabs */}
          {["todos", "pagado", "pendiente", "vencido"].map((k) => (
            <button
              key={k}
              onClick={() => setTab(k)}
              className={`rounded-md px-3 py-2 text-sm font-medium ring-1 transition ${
                tab === k
                  ? k === "pagado"
                    ? "bg-emerald-600 text-white ring-emerald-600"
                    : k === "pendiente"
                    ? "bg-brand-yellow text-white ring-brand-yellow"
                    : k === "vencido"
                    ? "bg-slate-800 text-white ring-slate-800"
                    : "bg-brand-green text-white ring-brand-green"
                  : "bg-white text-slate-700 ring-slate-200 hover:bg-slate-50"
              }`}
            >
              {k === "todos" ? "Todos" : k[0].toUpperCase() + k.slice(1)}
            </button>
          ))}

          {/* Buscador */}
          <div className="relative ml-1">
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Buscar curso…"
              className="w-[240px] rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-green/30"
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

      {/* Grid */}
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {filtered.map((c) => (
          <CoursePayCard key={c.id} course={c} onPrimary={onPrimary} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="rounded-xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-500">
          No hay cursos que coincidan con tu búsqueda o filtro.
        </div>
      )}
    </div>
  );
}
