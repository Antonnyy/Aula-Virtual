import { useEffect, useState } from "react";
import { listUsers, listCourses, assignTeacher } from "../../api/admin";
import { useToast } from "../../hooks/useToast";

const GREEN = "#0e4b25";

export default function AdminAssignments() {
  const { Toast, showSuccess } = useToast();
  const [docentes, setDocentes] = useState([]);
  const [courses, setCourses] = useState([]);

  const [courseId, setCourseId] = useState("");
  const [teacherId, setTeacherId] = useState("");

  useEffect(() => {
    (async () => {
      const { items: u } = await listUsers({ pageSize: 100 });
      setDocentes(u.filter(x => x.role === "Docente"));
      const { items: c } = await listCourses({ pageSize: 100 });
      setCourses(c);
      if (c[0]) setCourseId(c[0].id);
    })();
  }, []);

  async function onAssign() {
    if (!courseId || !teacherId) return;
    await assignTeacher(courseId, teacherId);
    showSuccess("Docente asignado al curso");
  }

  return (
    <div className="p-6 space-y-4">
      {Toast}
      <h1 className="text-xl font-bold" style={{color:GREEN}}>Asignaciones</h1>

      <div className="rounded-xl bg-white border border-slate-200 p-4 space-y-3 max-w-xl">
        <div>
          <label className="text-sm text-slate-600">Curso</label>
          <select value={courseId} onChange={e=>setCourseId(e.target.value)} className="mt-1 w-full rounded-md border px-3 py-2">
            {courses.map(c => <option key={c.id} value={c.id}>{c.title} ({c.code})</option>)}
          </select>
        </div>
        <div>
          <label className="text-sm text-slate-600">Docente</label>
          <select value={teacherId} onChange={e=>setTeacherId(e.target.value)} className="mt-1 w-full rounded-md border px-3 py-2">
            <option value="">— Selecciona —</option>
            {docentes.map(d => <option key={d.id} value={d.id}>{d.name} — {d.email}</option>)}
          </select>
        </div>
        <div>
          <button onClick={onAssign} className="rounded-md px-4 py-2 text-white" style={{background:GREEN}}>
            Asignar
          </button>
        </div>
      </div>

      {/* Tabla de cursos con su docente */}
      <div className="rounded-xl bg-white border border-slate-200 p-4">
        <div className="font-semibold mb-2">Cursos y docente asignado</div>
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-4 py-2 text-left">Curso</th>
                <th className="px-4 py-2 text-left">Código</th>
                <th className="px-4 py-2 text-left">Docente</th>
              </tr>
            </thead>
            <tbody>
              {courses.map(c => {
                const d = docentes.find(x => x.id === c.teacherId);
                return (
                  <tr key={c.id} className="border-t">
                    <td className="px-4 py-2">{c.title}</td>
                    <td className="px-4 py-2">{c.code}</td>
                    <td className="px-4 py-2">{d ? `${d.name} (${d.email})` : <span className="text-slate-500">Sin asignar</span>}</td>
                  </tr>
                );
              })}
              {!courses.length && <tr><td className="px-4 py-8 text-center text-slate-500" colSpan={3}>Sin cursos</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
