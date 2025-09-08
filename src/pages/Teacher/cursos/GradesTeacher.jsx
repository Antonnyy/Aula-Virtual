import { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

// Colores corporativos
const GREEN = "#0e4b25";

// ─────────────────────────────────────────────
// MOCK: en producción reemplaza por llamadas a tu API
// ─────────────────────────────────────────────
function useGrades(courseId) {
  const COURSES = {
    "penal-avanzado": "Derecho Penal Avanzado",
    "litigacion-oral": "Litigación Oral",
    "procesal-civil": "Derecho Procesal Civil",
    "argumentacion-juridica": "Argumentación Jurídica",
  };

  const DATA = {
    "penal-avanzado": [
      { id: 1, name: "Aguilar, Juan Carlos", email: "juan.aguilar@email.com", grade: 18 },
      { id: 2, name: "Benavides, María Fernanda", email: "maria.benavides@email.com", grade: 15 },
      { id: 3, name: "Castañeda, Luis Alberto", email: "luis.castaneda@email.com", grade: 20 },
      { id: 4, name: "Díaz, Sofía Valentina", email: "sofia.diaz@email.com", grade: 12 },
      { id: 5, name: "Espinoza, Ricardo", email: "ricardo.espinoza@email.com", grade: 16 },
      // añade más para probar paginación
    ],
    "litigacion-oral": [],
    "procesal-civil": [],
    "argumentacion-juridica": [],
  };

  return {
    courseName: COURSES[courseId] || "Curso",
    rows: DATA[courseId] || [],
  };
}

// util: normalizar y validar nota (0..20, con . o ,)
function parseGrade(v) {
  if (v === "" || v === null || v === undefined) return null;
  const n = Number(String(v).replace(",", "."));
  if (Number.isNaN(n)) return null;
  return Math.min(20, Math.max(0, n));
}

export default function GradesTeacher() {
  const navigate = useNavigate();
  const { courseId } = useParams();
  const { courseName, rows } = useGrades(courseId);

  // estado local editable
  const [localRows, setLocalRows] = useState(rows);
  const [editingId, setEditingId] = useState(null);
  const [dirtyMap, setDirtyMap] = useState({}); // { studentId: true }
  const [saving, setSaving] = useState(false);

  // paginación
  const [page, setPage] = useState(1);
  const PAGE_SIZE = 10;

  const total = localRows.length;
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const slice = useMemo(
    () => localRows.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
    [localRows, page]
  );

  const startEdit = (id) => {
    setEditingId(id);
  };

  const commitGrade = (id, value) => {
    const newVal = parseGrade(value);
    if (newVal === null) {
      // si inválido, no cambia
      setEditingId(null);
      return;
    }
    setLocalRows((prev) =>
      prev.map((r) => (r.id === id ? { ...r, grade: newVal } : r))
    );
    setDirtyMap((m) => ({ ...m, [id]: true }));
    setEditingId(null);
  };

  const cancelEdit = () => setEditingId(null);

  const prevPage = () => setPage((p) => Math.max(1, p - 1));
  const nextPage = () => setPage((p) => Math.min(pages, p + 1));
  const goToPage = (n) => setPage(Math.min(pages, Math.max(1, n)));

  // payload de cambios
  const changes = useMemo(() => {
    const ids = Object.keys(dirtyMap).map((k) => Number(k));
    if (!ids.length) return [];
    return localRows
      .filter((r) => ids.includes(r.id))
      .map((r) => ({ studentId: r.id, grade: r.grade }));
  }, [dirtyMap, localRows]);

  const hasChanges = changes.length > 0;

  // simulación de guardado (en real: fetch POST/PATCH)
  const saveChanges = async () => {
    if (!hasChanges) return;
    setSaving(true);
    try {
      // Ejemplo de integración:
      // await fetch(`/api/teacher/courses/${courseId}/grades`, {
      //   method: "PATCH",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify({ grades: changes }),
      // });

      await new Promise((r) => setTimeout(r, 600)); // demo
      // limpiar mapa de "sucios"
      setDirtyMap({});
      alert("Notas guardadas correctamente.");
    } catch (e) {
      console.error(e);
      alert("No se pudieron guardar los cambios.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="p-4 md:p-6 space-y-4">
      {/* volver */}
      <button
        onClick={() => navigate("/docente/cursos")}
        className="text-sm hover:underline inline-flex items-center gap-2"
        style={{ color: GREEN }}
      >
        ← Volver a Mis Cursos
      </button>

      <header>
        <h1 className="text-lg md:text-xl font-semibold text-slate-900">
          Registro de Notas – {courseName}
        </h1>
        <p className="text-sm text-slate-600">
          Realiza el seguimiento de las notas de tus alumnos.
        </p>
      </header>

      <div className="rounded-xl bg-white border border-slate-200 shadow-sm overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-3 py-2 text-left font-semibold text-slate-700 w-16">N°</th>
              <th className="px-3 py-2 text-left font-semibold text-slate-700">Nombre completo</th>
              <th className="px-3 py-2 text-left font-semibold text-slate-700">Correo electrónico</th>
              <th className="px-3 py-2 text-center font-semibold text-slate-700 w-24">Nota</th>
              <th className="px-3 py-2 text-right font-semibold text-slate-700 w-24">Acción</th>
            </tr>
          </thead>

          <tbody>
            {slice.length === 0 && (
              <tr>
                <td colSpan={5} className="px-3 py-6 text-center text-slate-500">
                  No hay estudiantes cargados.
                </td>
              </tr>
            )}

            {slice.map((r, idx) => {
              const isEditing = editingId === r.id;
              const rowNumber = (page - 1) * PAGE_SIZE + idx + 1;
              return (
                <tr key={r.id} className="border-t border-slate-100">
                  <td className="px-3 py-2">{rowNumber}</td>
                  <td className="px-3 py-2">{r.name}</td>
                  <td className="px-3 py-2">{r.email}</td>

                  <td className="px-3 py-2 text-center">
                    {isEditing ? (
                      <input
                        type="number"
                        autoFocus
                        min={0}
                        max={20}
                        step={0.1}
                        defaultValue={r.grade}
                        onBlur={(e) => commitGrade(r.id, e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") commitGrade(r.id, e.currentTarget.value);
                          if (e.key === "Escape") cancelEdit();
                        }}
                        className="w-20 rounded border border-slate-300 px-2 py-1 text-center focus:outline-none focus:ring-2"
                        style={{ outlineColor: GREEN }}
                      />
                    ) : (
                      <span className="inline-block w-14 text-center rounded border border-slate-200 bg-slate-50 py-1">
                        {r.grade}
                      </span>
                    )}
                  </td>

                  <td className="px-3 py-2 text-right">
                    <button
                      onClick={() => startEdit(r.id)}
                      className="inline-flex items-center gap-1 text-slate-700 hover:text-slate-900"
                      title="Editar nota"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        className="h-4 w-4"
                      >
                        <path d="M12 20h9" strokeWidth="2" />
                        <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z" strokeWidth="2" />
                      </svg>
                      <span className="sr-only">Editar</span>
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {/* Footer tabla */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-2 px-3 py-3">
          <p className="text-xs text-slate-500">
            Mostrando {slice.length} de {total} participantes
          </p>

          <div className="flex items-center gap-1">
            <button
              onClick={prevPage}
              disabled={page === 1}
              className="px-3 py-1.5 text-sm rounded border border-slate-300 disabled:opacity-50"
            >
              Anterior
            </button>

            {Array.from({ length: Math.min(pages, 5) }).map((_, i) => {
              const n = i + 1;
              const active = n === page;
              return (
                <button
                  key={n}
                  onClick={() => goToPage(n)}
                  className={`px-3 py-1.5 text-sm rounded border ${
                    active ? "text-white" : "text-slate-800"
                  }`}
                  style={{
                    borderColor: active ? GREEN : "#cbd5e1",
                    backgroundColor: active ? GREEN : "white",
                  }}
                >
                  {n}
                </button>
              );
            })}

            <button
              onClick={nextPage}
              disabled={page === pages}
              className="px-3 py-1.5 text-sm rounded border border-slate-300 disabled:opacity-50"
            >
              Siguiente
            </button>
          </div>
        </div>
      </div>

      {/* Guardar */}
      <div className="flex justify-end">
        <button
          onClick={saveChanges}
          disabled={!hasChanges || saving}
          className={`rounded-md px-4 py-2 text-sm font-semibold text-white shadow ${
            hasChanges && !saving ? "" : "opacity-60 cursor-not-allowed"
          }`}
          style={{ backgroundColor: GREEN }}
        >
          {saving ? "Guardando..." : "Guardar Cambios"}
        </button>
      </div>
    </div>
  );
}
