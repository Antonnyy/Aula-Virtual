import { useMemo, useState } from "react";
import { useParams } from "react-router-dom";

/**
 * Reportes de Avance – Docente
 * - Filtros por rango de fechas y métrica
 * - Tarjetas de resumen (nota, asistencia, tareas, riesgo)
 * - Mini gráfico SVG (tendencia semanal)
 * - Tabla por alumno con barras de progreso y estado
 * - Paginación y exportación CSV
 *
 * Colores de marca:
 *  - Verde:  #0e4b25
 *  - Amarillo: #e4a041
 */

const BRAND = {
  green: "#0e4b25",
  yellow: "#e4a041",
};

// =========================
// MOCK DATA (listo para backend)
// =========================
const MOCK_STUDENTS = [
  {
    id: "s-01",
    name: "Aguilar, Juan",
    email: "juan.aguilar@email.com",
    grade: 18,
    attendance: 0.86,
    tasks: 0.9,
    weekly: [0.75, 0.78, 0.82, 0.85, 0.88],
  },
  {
    id: "s-02",
    name: "Benavides, María",
    email: "maria.benavides@email.com",
    grade: 15,
    attendance: 0.92,
    tasks: 0.7,
    weekly: [0.5, 0.58, 0.66, 0.72, 0.7],
  },
  {
    id: "s-03",
    name: "Castañeda, Luis",
    email: "luis.castaneda@email.com",
    grade: 12,
    attendance: 0.6,
    tasks: 0.55,
    weekly: [0.35, 0.42, 0.5, 0.48, 0.52],
  },
  {
    id: "s-04",
    name: "Domínguez, Ana",
    email: "ana.dominguez@email.com",
    grade: 19,
    attendance: 0.95,
    tasks: 0.98,
    weekly: [0.9, 0.92, 0.95, 0.97, 0.98],
  },
  {
    id: "s-05",
    name: "Fernández, Luis",
    email: "luis.fernandez@email.com",
    grade: 16,
    attendance: 0.8,
    tasks: 0.76,
    weekly: [0.7, 0.72, 0.78, 0.75, 0.76],
  },
  {
    id: "s-06",
    name: "García, Pedro",
    email: "pedro.garcia@email.com",
    grade: 13,
    attendance: 0.7,
    tasks: 0.6,
    weekly: [0.4, 0.45, 0.5, 0.58, 0.6],
  },
];

// Utilidades
const avg = (arr) => (arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : 0);

const percent = (v) => `${Math.round(v * 100)}%`;

const riskLevel = (s) => {
  // Una regla simple: riesgo si asistencia < 70% o nota < 14 o tareas < 60%
  const lowAttendance = s.attendance < 0.7;
  const lowGrade = s.grade < 14;
  const lowTasks = s.tasks < 0.6;
  if (lowAttendance || lowGrade || lowTasks) return "Riesgo";
  if (s.grade >= 17 && s.attendance >= 0.9) return "Excelente";
  return "Estable";
};

const statusChipClass = (status) => {
  switch (status) {
    case "Riesgo":
      return "bg-red-100 text-red-700";
    case "Excelente":
      return "bg-emerald-100 text-emerald-700";
    default:
      return "bg-slate-100 text-slate-700";
  }
};

// Exportación CSV
function exportCSV(rows, filename = "reporte_avance.csv") {
  const header = ["Alumno", "Correo", "Nota", "Asistencia", "Tareas", "Estado"];
  const data = rows.map((s) => [
    s.name,
    s.email,
    s.grade,
    percent(s.attendance),
    percent(s.tasks),
    riskLevel(s),
  ]);
  const csv = [header, ...data]
    .map((r) => r.map((c) => `"${String(c).replaceAll('"', '""')}"`).join(","))
    .join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
}

// Mini gráfico SVG (sparkline)
function Sparkline({ values, width = 180, height = 60, color = BRAND.green }) {
  if (!values?.length) return null;
  const max = Math.max(...values, 1);
  const min = Math.min(...values, 0);
  const stepX = width / (values.length - 1 || 1);
  const norm = (v) =>
    height - ((v - min) / (max - min || 1)) * (height - 8) - 4; // padding vertical

  const points = values.map((v, i) => [i * stepX, norm(v)]);
  const path = points.map(([x, y]) => `${x},${y}`).join(" ");

  return (
    <svg width={width} height={height} className="overflow-visible">
      {/* Línea base */}
      <line x1="0" y1={height - 1} x2={width} y2={height - 1} stroke="#e5e7eb" />
      {/* Sombra */}
      <polyline points={path} fill="none" stroke="#00000020" strokeWidth="4" />
      {/* Línea */}
      <polyline points={path} fill="none" stroke={color} strokeWidth="3" />
      {/* Punto final */}
      {points.length > 0 && (
        <circle
          cx={points[points.length - 1][0]}
          cy={points[points.length - 1][1]}
          r="4"
          fill={BRAND.yellow}
          stroke={color}
          strokeWidth="2"
        />
      )}
    </svg>
  );
}

export default function ProgressReportsTeacher() {
  const { courseId } = useParams(); // para cuando conectes a backend
  const [filters, setFilters] = useState({
    from: "",
    to: "",
    metric: "global", // global | asistencia | notas | tareas
    search: "",
  });

  // Paginación simple
  const [page, setPage] = useState(1);
  const perPage = 5;

  // Filtrado básico local
  const filtered = useMemo(() => {
    const q = filters.search.trim().toLowerCase();
    let rows = [...MOCK_STUDENTS];

    if (q) {
      rows = rows.filter(
        (s) =>
          s.name.toLowerCase().includes(q) || s.email.toLowerCase().includes(q)
      );
    }
    return rows;
  }, [filters.search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const pageRows = filtered.slice((page - 1) * perPage, page * perPage);

  // KPIs
  const kpis = useMemo(() => {
    const gAvg = avg(filtered.map((s) => s.grade));
    const aAvg = avg(filtered.map((s) => s.attendance));
    const tAvg = avg(filtered.map((s) => s.tasks));
    const risk = filtered.filter((s) => riskLevel(s) === "Riesgo").length;
    return {
      gradeAvg: gAvg,
      attendanceAvg: aAvg,
      tasksAvg: tAvg,
      risk,
    };
  }, [filtered]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="sticky top-0 z-20 border-b bg-white">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900">
              Reportes de Avance
            </h1>
            <p className="text-sm text-slate-500">
              Curso: <span className="font-medium">{courseId || "—"}</span>
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => exportCSV(filtered)}
              className="rounded-md bg-[--brand-green] px-4 py-2 text-sm font-semibold text-white hover:opacity-90"
              style={{ ["--brand-green"]: BRAND.green }}
            >
              Exportar CSV
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6 space-y-6">
        {/* Filtros */}
        <section className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
          <div className="bg-white rounded-xl border shadow-sm p-3">
            <label className="text-xs text-slate-500">Desde</label>
            <input
              type="date"
              className="mt-1 w-full rounded-md border px-3 py-2 text-sm"
              value={filters.from}
              onChange={(e) => setFilters((f) => ({ ...f, from: e.target.value }))}
            />
          </div>

          <div className="bg-white rounded-xl border shadow-sm p-3">
            <label className="text-xs text-slate-500">Hasta</label>
            <input
              type="date"
              className="mt-1 w-full rounded-md border px-3 py-2 text-sm"
              value={filters.to}
              onChange={(e) => setFilters((f) => ({ ...f, to: e.target.value }))}
            />
          </div>

          <div className="bg-white rounded-xl border shadow-sm p-3">
            <label className="text-xs text-slate-500">Métrica</label>
            <select
              className="mt-1 w-full rounded-md border px-3 py-2 text-sm"
              value={filters.metric}
              onChange={(e) =>
                setFilters((f) => ({ ...f, metric: e.target.value }))
              }
            >
              <option value="global">Global</option>
              <option value="asistencia">Asistencia</option>
              <option value="notas">Notas</option>
              <option value="tareas">Tareas</option>
            </select>
          </div>

          <div className="bg-white rounded-xl border shadow-sm p-3">
            <label className="text-xs text-slate-500">Buscar alumno</label>
            <input
              type="text"
              placeholder="Nombre o correo…"
              className="mt-1 w-full rounded-md border px-3 py-2 text-sm"
              value={filters.search}
              onChange={(e) =>
                setFilters((f) => ({ ...f, search: e.target.value }))
              }
            />
          </div>
        </section>

        {/* KPIs */}
        <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <KpiCard
            title="Promedio de nota"
            value={kpis.gradeAvg.toFixed(1)}
            hint="/ 20"
          />
          <KpiCard
            title="Asistencia promedio"
            value={percent(kpis.attendanceAvg)}
          />
          <KpiCard title="Tareas completadas" value={percent(kpis.tasksAvg)} />
          <KpiCard
            title="Alumnos en riesgo"
            value={kpis.risk}
            tint="red"
            hint={`de ${filtered.length}`}
          />
        </section>

        {/* Tendencia general */}
        <section className="bg-white rounded-xl border shadow-sm p-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold text-slate-900">
              Tendencia semanal (índice de avance)
            </h3>
            <div className="text-xs text-slate-500">
              Valores normalizados 0–1
            </div>
          </div>
          <div className="mt-2">
            <Sparkline
              values={[
                // promedio semanal de todos
                ...[0, 1, 2, 3, 4].map(
                  (i) => avg(MOCK_STUDENTS.map((s) => s.weekly[i] ?? 0)) || 0
                ),
              ]}
              width={640}
              height={90}
              color={BRAND.green}
            />
          </div>
        </section>

        {/* Tabla */}
        <section className="bg-white rounded-xl border shadow-sm">
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="text-left bg-slate-50">
                  <Th>Alumno</Th>
                  <Th>Correo</Th>
                  <Th className="w-40">Nota (0–20)</Th>
                  <Th className="w-48">Asistencia</Th>
                  <Th className="w-48">Tareas</Th>
                  <Th className="w-28">Estado</Th>
                  <Th className="w-48">Tendencia</Th>
                </tr>
              </thead>
              <tbody>
                {pageRows.map((s) => {
                  const status = riskLevel(s);
                  return (
                    <tr key={s.id} className="border-t">
                      <Td>
                        <div className="font-medium text-slate-900">{s.name}</div>
                      </Td>
                      <Td>
                        <div className="text-slate-600">{s.email}</div>
                      </Td>

                      <Td>
                        <BadgeNumber value={s.grade} />
                      </Td>

                      <Td>
                        <ProgressBar value={s.attendance} color={BRAND.green} />
                      </Td>

                      <Td>
                        <ProgressBar value={s.tasks} color={BRAND.yellow} />
                      </Td>

                      <Td>
                        <span
                          className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold ${statusChipClass(
                            status
                          )}`}
                        >
                          {status}
                        </span>
                      </Td>

                      <Td>
                        <Sparkline values={s.weekly} width={160} height={46} />
                      </Td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Paginación */}
          <div className="flex items-center justify-between px-4 py-3 border-t">
            <span className="text-xs text-slate-500">
              Mostrando {pageRows.length} de {filtered.length}
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="rounded-md border px-3 py-1.5 text-sm hover:bg-slate-50 disabled:opacity-50"
                disabled={page === 1}
              >
                Anterior
              </button>
              <span className="text-sm">
                {page} / {totalPages}
              </span>
              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="rounded-md border px-3 py-1.5 text-sm hover:bg-slate-50 disabled:opacity-50"
                disabled={page === totalPages}
              >
                Siguiente
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

/* ---------- UI helpers ---------- */

function Th({ children, className = "" }) {
  return (
    <th
      className={`px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-600 ${className}`}
    >
      {children}
    </th>
  );
}
function Td({ children, className = "" }) {
  return <td className={`px-4 py-3 align-middle ${className}`}>{children}</td>;
}

function KpiCard({ title, value, hint, tint = "green" }) {
  const color =
    tint === "red"
      ? "bg-red-50 text-red-700"
      : "bg-emerald-50 text-emerald-700";

  return (
    <div className="bg-white rounded-xl border shadow-sm p-4">
      <div className="text-sm text-slate-500">{title}</div>
      <div className="mt-2 flex items-end gap-2">
        <div className="text-2xl font-extrabold text-slate-900">{value}</div>
        {hint && <div className="text-xs text-slate-500">{hint}</div>}
      </div>
      <div className={`mt-3 inline-flex rounded-md px-2 py-1 text-xs font-semibold ${color}`}>
        {tint === "red" ? "Vigilar" : "Saludable"}
      </div>
    </div>
  );
}

function ProgressBar({ value, color }) {
  const pct = Math.max(0, Math.min(1, value));
  return (
    <div className="h-2.5 w-full rounded-full bg-slate-200">
      <div
        className="h-2.5 rounded-full"
        style={{
          width: `${pct * 100}%`,
          background: color,
        }}
      />
      <div className="mt-1 text-xs text-slate-600">{percent(pct)}</div>
    </div>
  );
}

function BadgeNumber({ value }) {
  let tone = "bg-emerald-100 text-emerald-700";
  if (value < 14) tone = "bg-red-100 text-red-700";
  else if (value < 17) tone = "bg-amber-100 text-amber-700";

  return (
    <span className={`inline-flex rounded-md px-2 py-1 text-xs font-semibold ${tone}`}>
      {value}
    </span>
  );
}
