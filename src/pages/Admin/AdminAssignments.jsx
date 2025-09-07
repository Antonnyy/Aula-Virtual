import { useState } from "react";

const TEACHERS = [
  { id: "t1", name: "Gilmer Gonzales" },
  { id: "t2", name: "Ariana Muñoz" },
];

const COURSES = [
  { id: "c1", name: "Derecho Penal" },
  { id: "c2", name: "Litigación Oral" },
];

export default function AdminAssignments() {
  const [teacherId, setTeacherId] = useState(TEACHERS[0].id);
  const [courseId, setCourseId] = useState(COURSES[0].id);

  const assign = () => {
    // TODO: POST /admin/assignments  { teacherId, courseId }
    alert(`Asignado curso ${courseId} al docente ${teacherId}`);
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Asignar Cursos a Docentes</h1>
      <div className="bg-white rounded shadow p-4 grid gap-4 md:grid-cols-3">
        <div>
          <label className="text-sm text-slate-600">Docente</label>
          <select className="mt-1 w-full border rounded px-2 py-2" value={teacherId} onChange={e => setTeacherId(e.target.value)}>
            {TEACHERS.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
          </select>
        </div>
        <div>
          <label className="text-sm text-slate-600">Curso</label>
          <select className="mt-1 w-full border rounded px-2 py-2" value={courseId} onChange={e => setCourseId(e.target.value)}>
            {COURSES.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
        <div className="flex items-end">
          <button onClick={assign} className="px-4 py-2 bg-green-900 text-white rounded hover:bg-green-800">
            Asignar
          </button>
        </div>
      </div>
    </div>
  );
}
