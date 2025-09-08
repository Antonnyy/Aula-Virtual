import { useState, useMemo } from "react";
import { useAuth } from "../../context/AuthContext";

const GREEN = "#0e4b25";
const AMBER = "#e4a041";

export default function ProfileTeacher() {
  const { user, updateProfile } = useAuth();

  // Rellena el formulario con los datos actuales del usuario
  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    dni: user?.dni || "",
    phone: user?.phone || "",
    code: user?.code || `ICAJ-PROF-${user?.id || "0000-0000"}`,
  });

  // Campos de cambio de contraseña (solo UI)
  const [pwd, setPwd] = useState({ current: "", next: "", confirm: "" });

  const initials = useMemo(() => {
    const n = (user?.name || "").trim();
    if (!n) return "PR";
    const p = n.split(/\s+/);
    return (p[0]?.[0] || "P") + (p[1]?.[0] || "R");
  }, [user?.name]);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const onChangePwd = (e) => {
    const { name, value } = e.target;
    setPwd((p) => ({ ...p, [name]: value }));
  };

  const onSubmit = (e) => {
    e.preventDefault();

    // Validación mínima de contraseña (UI)
    if (pwd.next || pwd.confirm || pwd.current) {
      if (pwd.next.length < 6) {
        alert("La nueva contraseña debe tener al menos 6 caracteres.");
        return;
      }
      if (pwd.next !== pwd.confirm) {
        alert("Las contraseñas no coinciden.");
        return;
      }
      // TODO: llamada al backend para cambiar contraseña
    }

    // Actualiza el contexto (nombre, email, etc.)
    updateProfile({
      name: form.name.trim(),
      email: form.email.trim(),
      dni: form.dni.trim(),
      phone: form.phone.trim(),
      code: form.code.trim(),
    });

    alert("Cambios guardados (demo).");
    setPwd({ current: "", next: "", confirm: "" });
  };

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      {/* Card principal */}
      <section className="rounded-xl bg-white border border-slate-200 shadow-sm">
        {/* Header con avatar + nombre + rol */}
        <div className="p-4 flex items-center gap-3 border-b border-slate-200">
          {/* Avatar (iniciales) */}
          <div
            className="h-14 w-14 rounded-full grid place-content-center text-white font-semibold text-lg"
            style={{ backgroundColor: GREEN }}
            aria-label="avatar"
          >
            {initials}
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h2 className="font-semibold text-slate-900 truncate">{user?.name || "Profesor"}</h2>
              <span
                className="inline-block h-4 w-4 rounded-full"
                title="Cuenta verificada"
                style={{ backgroundColor: AMBER }}
              />
            </div>
            <p className="text-xs text-slate-500">
              ID Profesor: <span className="font-medium">{user?.id || "—"}</span>
            </p>
          </div>
        </div>

        {/* Formulario de datos */}
        <div className="p-4 grid gap-4 md:grid-cols-2">
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-slate-700">Nombre completo</label>
            <input
              name="name"
              value={form.name}
              onChange={onChange}
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2"
              style={{ outlineColor: GREEN }}
              placeholder="Nombre y apellidos"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-slate-700">DNI</label>
            <input
              name="dni"
              value={form.dni}
              onChange={onChange}
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2"
              style={{ outlineColor: GREEN }}
              placeholder="71234567"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-slate-700">Correo Electrónico</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={onChange}
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2"
              style={{ outlineColor: GREEN }}
              placeholder="nombre.apellido@icaj.edu.pe"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-slate-700">Teléfono</label>
            <input
              name="phone"
              value={form.phone}
              onChange={onChange}
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2"
              style={{ outlineColor: GREEN }}
              placeholder="+51 987 654 321"
            />
          </div>

          <div className="space-y-1.5 md:col-span-2">
            <label className="text-sm font-medium text-slate-700">Código de Registro</label>
            <input
              name="code"
              value={form.code}
              onChange={onChange}
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 bg-slate-50"
              style={{ outlineColor: GREEN }}
              placeholder="ICAJ-PROF-2024-12345"
            />
          </div>
        </div>
      </section>

      {/* Cambiar contraseña */}
      <section className="rounded-xl bg-white border border-slate-200 shadow-sm">
        <div className="px-4 py-3 border-b border-slate-200">
          <h3 className="font-semibold text-slate-900">Cambiar Contraseña</h3>
        </div>

        <div className="p-4 grid gap-4 md:grid-cols-2">
          <div className="space-y-1.5 md:col-span-2">
            <label className="text-sm font-medium text-slate-700">Contraseña actual</label>
            <input
              type="password"
              name="current"
              value={pwd.current}
              onChange={onChangePwd}
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2"
              style={{ outlineColor: GREEN }}
              placeholder="••••••••"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-slate-700">Nueva contraseña</label>
            <input
              type="password"
              name="next"
              value={pwd.next}
              onChange={onChangePwd}
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2"
              style={{ outlineColor: GREEN }}
              placeholder="••••••••"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-slate-700">Confirmar nueva contraseña</label>
            <input
              type="password"
              name="confirm"
              value={pwd.confirm}
              onChange={onChangePwd}
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2"
              style={{ outlineColor: GREEN }}
              placeholder="••••••••"
            />
          </div>

          <div className="md:col-span-2 flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center rounded-md px-4 py-2 text-sm font-semibold text-white shadow"
              style={{ backgroundColor: GREEN }}
            >
              Guardar Cambios
            </button>
          </div>
        </div>
      </section>
    </form>
  );
}
