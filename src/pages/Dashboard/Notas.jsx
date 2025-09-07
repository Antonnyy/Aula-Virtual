/* src/pages/Dashboard/Notas.jsx */
import { useMemo, useState } from "react";

/* ---------------- Mock data: cámbialo por tu fetch cuando conectes backend ---------------- */
const DATA = [
  {
    course: "Derecho Penal Avanzado",
    items: [
      { id: "p1", title: "Examen Parcial", subtitle: "Realizado el 15 de Septiembre", grade: 18.5, kind: "Examen" },
      { id: "p2", title: "Trabajo de Investigación", subtitle: "Entrega grupal", grade: 17.2, kind: "Trabajo" },
      { id: "p3", title: "Quiz 1", subtitle: "Unidad I", grade: 16.0, kind: "Quiz" },
    ],
  },
  {
    course: "Litigación Oral",
    items: [
      { id: "l1", title: "Participación en clase", subtitle: "Calificación continua", grade: 20.0, kind: "Práctica" },
      { id: "l2", title: "Simulación de Juicio", subtitle: "Exposición final", grade: 18.0, kind: "Práctica" },
    ],
  },
  {
    course: "Derecho Procesal Civil",
    items: [
      { id: "d1", title: "Examen Parcial", subtitle: "Realizado el 10 de Agosto", grade: 14.3, kind: "Examen" },
      { id: "d2", title: "Examen Final", subtitle: "Realizado el 25 de Septiembre", grade: 15.8, kind: "Examen" },
      { id: "d3", title: "Ensayo", subtitle: "Resolución de caso", grade: 16.7, kind: "Trabajo" },
    ],
  },
  {
    course: "Argumentación Jurídica",
    items: [
      { id: "a1", title: "Análisis de Jurisprudencia", subtitle: "Caso asignado", grade: 19.2, kind: "Trabajo" },
      { id: "a2", title: "Debate Evaluado", subtitle: "Módulo II", grade: 17.5, kind: "Práctica" },
      { id: "a3", title: "Quiz 1", subtitle: "Técnicas de argumentación", grade: 13.5, kind: "Quiz" },
    ],
  },
  {
    course: "Derecho Constitucional Aplicado",
    items: [
      { id: "c1", title: "Control Constitucional", subtitle: "Estudio de caso", grade: 18.8, kind: "Trabajo" },
      { id: "c2", title: "Examen Parcial", subtitle: "Capítulos I–III", grade: 16.1, kind: "Examen" },
    ],
  },
];

/* ---------------- Utils ---------------- */
const avg = (arr) => (arr.length ? arr.reduce((s, n) => s + n, 0) / arr.length : 0);
const courseAverage = (group) => avg(group.items.map((i) => i.grade));
const format = (n) => (Number.isFinite(n) ? n.toFixed(1) : "—");

function gradeTone(grade) {
  if (grade >= 18) return "text-emerald-700";
  if (grade >= 14) return "text-blue-700";
  if (grade >= 11) return "text-amber-700";
  return "text-red-700";
}
function gradeBg(grade) {
  if (grade >= 18) return "bg-emerald-50 ring-emerald-200";
  if (grade >= 14) return "bg-blue-50 ring-blue-200";
  if (grade >= 11) return "bg-amber-50 ring-amber-200";
  return "bg-red-50 ring-red-200";
}

/* ---------------- Icono ojo ---------------- */
const Eye = (p) => (
  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" {...p}>
    <path d="M12 5C5 5 2 12 2 12s3 7 10 7 10-7 10-7-3-7-10-7zm0 12a5 5 0 110-10 5 5 0 010 10z" />
  </svg>
);

/* ---------------- Row de evaluación ---------------- */
function GradeRow({ item, onView }) {
  return (
    <li className="rounded-lg bg-slate-50 px-4 py-3 ring-1 ring-slate-200">
      <div className="flex items-center gap-4">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <p className="truncate text-[15px] font-medium text-slate-900">{item.title}</p>
            {/* chip tipo */}
            <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] text-slate-600 ring-1 ring-slate-200">
              {item.kind}
            </span>
          </div>
          <p className="mt-0.5 text-[12px] text-slate-500">{item.subtitle}</p>
        </div>

        {/* Nota */}
        <div
          className={`w-16 text-right text-[15px] font-semibold tabular-nums ${gradeTone(
            item.grade
          )}`}
        >
          {format(item.grade)}
        </div>

        {/* Acción */}
        <button
          onClick={() => onView?.(item)}
          className="inline-flex items-center gap-2 rounded-md bg-brand-green px-3 py-2 text-[12px] font-semibold text-white shadow-sm hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-green/30"
        >
          <Eye /> Ver Resumen
        </button>
      </div>
    </li>
  );
}

/* ---------------- Bloque por curso (colapsable) ---------------- */
function CourseBlock({ group, collapsed, onToggle, onView }) {
  const avgVal = courseAverage(group);

  return (
    <section className="rounded-xl border border-slate-200 bg-white shadow-card">
      {/* Header */}
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left"
      >
        <div className="flex items-center gap-3">
          <h3 className="text-[16px] font-semibold text-slate-900">{group.course}</h3>
          {/* promedio curso */}
          <span
            className={`rounded-full px-2.5 py-0.5 text-[11px] ring-1 ${gradeBg(avgVal)} ${gradeTone(avgVal)}`}
          >
            Promedio: {format(avgVal)}
          </span>
        </div>
        <svg
          viewBox="0 0 24 24"
          className={`h-4 w-4 text-slate-500 transition-transform ${collapsed ? "-rotate-90" : "rotate-0"}`}
          fill="currentColor"
        >
          <path d="M7 10l5 5 5-5z" />
        </svg>
      </button>

      {/* Divider */}
      <div className="h-px bg-slate-200 mx-4" />

      {/* Listado */}
      {!collapsed && (
        <ul className="space-y-3 p-4">
          {group.items.map((it) => (
            <GradeRow key={it.id} item={it} onView={onView} />
          ))}
        </ul>
      )}
    </section>
  );
}

/* ---------------- Resumen general ---------------- */
function OverallSummary({ data }) {
  const allGrades = data.flatMap((g) => g.items.map((i) => i.grade));
  const globalAvg = avg(allGrades);
  const aprobadas = allGrades.filter((n) => n >= 11).length;
  const desaprobadas = allGrades.length - aprobadas;

  return (
    <div className="grid gap-3 md:grid-cols-3">
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-card">
        <p className="text-[12px] text-slate-500">Promedio General</p>
        <p className={`mt-1 text-2xl font-bold ${gradeTone(globalAvg)}`}>{format(globalAvg)}</p>
      </div>
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-card">
        <p className="text-[12px] text-slate-500">Evaluaciones Aprobadas</p>
        <p className="mt-1 text-2xl font-bold text-emerald-700">{aprobadas}</p>
      </div>
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-card">
        <p className="text-[12px] text-slate-500">Evaluaciones Desaprobadas</p>
        <p className="mt-1 text-2xl font-bold text-red-700">{desaprobadas}</p>
      </div>
    </div>
  );
}

/* ---------------- Página Notas ---------------- */
export default function Notas() {
  const [q, setQ] = useState("");
  const [type, setType] = useState("todos"); // todos | Examen | Trabajo | Quiz | Práctica
  const [status, setStatus] = useState("todos"); // todos | aprobadas | desaprobadas
  const [collapsed, setCollapsed] = useState({}); // {course: bool}

  const filtered = useMemo(() => {
    const t = q.trim().toLowerCase();

    const byType = (it) =>
      type === "todos" || (it.kind || "").toLowerCase() === type.toLowerCase();

    const byStatus = (it) =>
      status === "todos" ||
      (status === "aprobadas" && it.grade >= 11) ||
      (status === "desaprobadas" && it.grade < 11);

    return DATA.map((g) => {
      const items = g.items.filter(
        (i) =>
          (!t ||
            i.title.toLowerCase().includes(t) ||
            i.subtitle.toLowerCase().includes(t) ||
            g.course.toLowerCase().includes(t)) &&
          byType(i) &&
          byStatus(i)
      );
      return { ...g, items };
    }).filter((g) => g.items.length > 0);
  }, [q, type, status]);

  const onView = (item) => {
    // TODO: modal o navegación a detalle de evaluación
    console.log("Ver resumen de:", item.id);
  };

  return (
    <div className="p-4 md:p-6 space-y-4">
      {/* Header + filtros */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-semibold text-slate-900">Notas</h2>

        <div className="flex flex-wrap items-center gap-2">
          {/* Filtro tipo */}
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-green/30"
          >
            <option value="todos">Todos los tipos</option>
            <option value="Examen">Examen</option>
            <option value="Trabajo">Trabajo</option>
            <option value="Quiz">Quiz</option>
            <option value="Práctica">Práctica</option>
          </select>

          {/* Filtro estado */}
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-green/30"
          >
            <option value="todos">Todas</option>
            <option value="aprobadas">Aprobadas</option>
            <option value="desaprobadas">Desaprobadas</option>
          </select>

          {/* buscador */}
          <div className="relative">
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Buscar evaluación o curso…"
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

      {/* Resumen general */}
      <OverallSummary data={filtered} />

      {/* Secciones */}
      <div className="space-y-5">
        {filtered.map((g) => (
          <CourseBlock
            key={g.course}
            group={g}
            collapsed={!!collapsed[g.course]}
            onToggle={() =>
              setCollapsed((s) => ({ ...s, [g.course]: !s[g.course] }))
            }
            onView={onView}
          />
        ))}

        {filtered.length === 0 && (
          <div className="rounded-xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-500">
            No se encontraron notas para tu búsqueda.
          </div>
        )}
      </div>
    </div>
  );
}
