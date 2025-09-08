import { useEffect, useMemo, useState } from "react";
import { listUsers, createUser, updateUser, deleteUser } from "../../api/admin";
import { useToast } from "../../hooks/useToast";

const GREEN = "#0e4b25";
const AMBER = "#e4a041";

export default function AdminUsers() {
  const { Toast, showSuccess, showError } = useToast();
  const [rows, setRows] = useState([]);
  const [total, setTotal] = useState(0);
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const pageSize = 10;

  async function load() {
    const { items, total } = await listUsers({ q, page, pageSize });
    setRows(items);
    setTotal(total);
  }

  useEffect(() => { load(); }, [q, page]);

  function openCreate() {
    setEditing(null);
    setOpen(true);
  }
  function openEdit(u) {
    setEditing(u);
    setOpen(true);
  }

  async function onSubmit(e) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const payload = {
      name: form.get("name").trim(),
      email: form.get("email").trim(),
      role: form.get("role"),
      status: form.get("status"),
    };
    try {
      if (editing) {
        await updateUser(editing.id, payload);
        showSuccess("Usuario actualizado");
      } else {
        await createUser(payload);
        showSuccess("Usuario creado");
      }
      setOpen(false);
      load();
    } catch (err) {
      showError(err.message || "Error");
    }
  }

  async function onDelete(id) {
    if (!confirm("¿Eliminar este usuario?")) return;
    await deleteUser(id);
    load();
    showSuccess("Eliminado");
  }

  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  return (
    <div className="p-6">
      {Toast}
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold" style={{color:GREEN}}>Usuarios</h1>
        <button onClick={openCreate} className="rounded-md px-4 py-2 text-white" style={{background:GREEN}}>
          Nuevo usuario
        </button>
      </div>

      <div className="mt-4 flex items-center gap-3">
        <input
          value={q}
          onChange={(e)=>{ setPage(1); setQ(e.target.value); }}
          className="w-full md:w-80 rounded-md border border-slate-300 px-3 py-2 text-sm"
          placeholder="Buscar por nombre, correo o rol…"
        />
      </div>

      <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="min-w-full text-sm">
          <thead className="text-left bg-slate-50">
            <tr>
              <th className="px-4 py-2">Nombre</th>
              <th className="px-4 py-2">Correo</th>
              <th className="px-4 py-2">Rol</th>
              <th className="px-4 py-2">Estado</th>
              <th className="px-4 py-2 w-40">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(u => (
              <tr key={u.id} className="border-t">
                <td className="px-4 py-2">{u.name}</td>
                <td className="px-4 py-2">{u.email}</td>
                <td className="px-4 py-2">{u.role}</td>
                <td className="px-4 py-2">
                  <span className={`rounded-full px-2 py-0.5 text-xs ${u.status==='active' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                    {u.status}
                  </span>
                </td>
                <td className="px-4 py-2">
                  <div className="flex gap-2">
                    <button onClick={()=>openEdit(u)} className="rounded-md border border-slate-300 px-2 py-1 text-xs">Editar</button>
                    <button onClick={()=>onDelete(u.id)} className="rounded-md border border-red-300 px-2 py-1 text-xs text-red-700">Eliminar</button>
                  </div>
                </td>
              </tr>
            ))}
            {!rows.length && (
              <tr><td colSpan={5} className="px-4 py-8 text-center text-slate-500">Sin resultados</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="mt-3 flex items-center justify-end gap-2 text-sm">
        <button disabled={page<=1} onClick={()=>setPage(p=>p-1)} className="rounded-md border border-slate-300 px-3 py-1 disabled:opacity-50">Anterior</button>
        <span className="px-2">Página {page} / {totalPages}</span>
        <button disabled={page>=totalPages} onClick={()=>setPage(p=>p+1)} className="rounded-md border border-slate-300 px-3 py-1 disabled:opacity-50">Siguiente</button>
      </div>

      {/* Drawer simple */}
      {open && (
        <div className="fixed inset-0 z-50 bg-black/40" onClick={()=>setOpen(false)}>
          <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-xl" onClick={e=>e.stopPropagation()}>
            <div className="flex items-center justify-between border-b p-4">
              <div className="font-semibold">{editing ? "Editar usuario" : "Nuevo usuario"}</div>
              <button onClick={()=>setOpen(false)} className="text-slate-500">✕</button>
            </div>
            <form onSubmit={onSubmit} className="p-4 space-y-3">
              <input name="name" defaultValue={editing?.name||""} className="w-full rounded-md border px-3 py-2" placeholder="Nombre completo" required />
              <input type="email" name="email" defaultValue={editing?.email||""} className="w-full rounded-md border px-3 py-2" placeholder="Correo" required />
              <select name="role" defaultValue={editing?.role||"Alumno"} className="w-full rounded-md border px-3 py-2">
                <option>Alumno</option>
                <option>Docente</option>
                <option>Admin</option>
              </select>
              <select name="status" defaultValue={editing?.status||"active"} className="w-full rounded-md border px-3 py-2">
                <option value="active">active</option>
                <option value="blocked">blocked</option>
              </select>
              <div className="pt-2">
                <button type="submit" className="rounded-md px-4 py-2 text-white" style={{background:GREEN}}>
                  {editing ? "Guardar cambios" : "Crear usuario"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
