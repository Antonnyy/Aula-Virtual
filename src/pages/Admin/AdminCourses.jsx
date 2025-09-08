import { useEffect, useState } from "react";
import { listCourses, createCourse, updateCourse, deleteCourse } from "../../api/admin";
import { useToast } from "../../hooks/useToast";

const GREEN = "#0e4b25";

export default function AdminCourses() {
  const { Toast, showSuccess } = useToast();
  const [rows, setRows] = useState([]);
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  async function load() {
    const { items } = await listCourses({ q, page:1, pageSize:100 });
    setRows(items);
  }
  useEffect(()=>{ load(); }, [q]);

  function openCreate(){ setEditing(null); setOpen(true); }
  function openEdit(c){ setEditing(c); setOpen(true); }

  async function onSubmit(e){
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const payload = {
      title: f.get("title").trim(),
      code: f.get("code").trim(),
      startDate: f.get("startDate"),
      endDate: f.get("endDate"),
      status: f.get("status"),
    };
    if (editing) {
      await updateCourse(editing.id, payload);
      showSuccess("Curso actualizado");
    } else {
      await createCourse(payload);
      showSuccess("Curso creado");
    }
    setOpen(false); load();
  }

  async function onDelete(id){
    if(!confirm("¿Eliminar curso?")) return;
    await deleteCourse(id); load();
  }

  return (
    <div className="p-6">
      {Toast}
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold" style={{color:GREEN}}>Cursos</h1>
        <button onClick={openCreate} className="rounded-md px-4 py-2 text-white" style={{background:GREEN}}>Nuevo curso</button>
      </div>

      <div className="mt-4">
        <input value={q} onChange={e=>setQ(e.target.value)} className="w-full md:w-80 rounded-md border px-3 py-2" placeholder="Buscar curso o código…" />
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {rows.map(c=>(
          <div key={c.id} className="rounded-xl bg-white border border-slate-200 p-4">
            <div className="font-semibold text-slate-800">{c.title}</div>
            <div className="text-sm text-slate-500">{c.code}</div>
            <div className="mt-2 text-sm text-slate-600">Del {c.startDate} al {c.endDate}</div>
            <div className="mt-2 text-sm">
              Estado: <span className="rounded-full bg-slate-100 px-2 py-0.5">{c.status}</span>
            </div>
            <div className="mt-3 flex gap-2">
              <button onClick={()=>openEdit(c)} className="rounded-md border border-slate-300 px-3 py-1 text-sm">Editar</button>
              <button onClick={()=>onDelete(c.id)} className="rounded-md border border-red-300 px-3 py-1 text-sm text-red-700">Eliminar</button>
            </div>
          </div>
        ))}
        {!rows.length && <div className="text-slate-500">Sin cursos</div>}
      </div>

      {open && (
        <div className="fixed inset-0 z-50 bg-black/40" onClick={()=>setOpen(false)}>
          <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white" onClick={e=>e.stopPropagation()}>
            <div className="flex items-center justify-between border-b p-4">
              <div className="font-semibold">{editing?"Editar curso":"Nuevo curso"}</div>
              <button onClick={()=>setOpen(false)}>✕</button>
            </div>
            <form onSubmit={onSubmit} className="p-4 space-y-3">
              <input name="title" defaultValue={editing?.title||""} className="w-full rounded-md border px-3 py-2" placeholder="Título" required />
              <input name="code" defaultValue={editing?.code||""} className="w-full rounded-md border px-3 py-2" placeholder="Código" required />
              <div className="flex gap-3">
                <input type="date" name="startDate" defaultValue={editing?.startDate||""} className="w-full rounded-md border px-3 py-2" required />
                <input type="date" name="endDate" defaultValue={editing?.endDate||""} className="w-full rounded-md border px-3 py-2" required />
              </div>
              <select name="status" defaultValue={editing?.status||"draft"} className="w-full rounded-md border px-3 py-2">
                <option value="draft">draft</option>
                <option value="open">open</option>
                <option value="archived">archived</option>
              </select>
              <button className="rounded-md px-4 py-2 text-white" style={{background:GREEN}}>
                {editing ? "Guardar" : "Crear"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
