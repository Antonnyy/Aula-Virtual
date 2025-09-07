// src/pages/Dashboard/Perfil.jsx
import { useEffect, useMemo, useState } from "react";
import { useAuth } from "../../context/AuthContext";

const AVATAR_PLACEHOLDER =
  "https://i.pravatar.cc/120?img=12"; // usa el del usuario si lo tienes

export default function Perfil() {
  const auth = useAuth?.() || {};
  const user = auth?.user || {
    // Fallback si no hubiera contexto aún
    name: "Nombre Apellido",
    email: "email@icaj.edu.pe",
    dni: "00000000",
    phone: "+51 900 000 000",
    code: "ICAJ-ALUM-2024-00000",
    role: "Alumna",
    avatar: AVATAR_PLACEHOLDER,
  };

  // Fallbacks suaves si tu provider no implementa aún estas funciones
  const updateProfile =
    auth?.updateProfile ||
    (async (payload) => {
      console.log("updateProfile (mock):", payload);
      return { ok: true };
    });

  const changePassword =
    auth?.changePassword ||
    (async ({ current, next }) => {
      console.log("changePassword (mock):", { current, next });
      return { ok: true };
    });

  // --- Estado del formulario de perfil ---
  const [form, setForm] = useState({
    name: user.name || "",
    email: user.email || "",
    dni: user.dni || "",
    phone: user.phone || "",
  });

  // --- Estado del formulario de password ---
  const [pwd, setPwd] = useState({ current: "", next: "", confirm: "" });

  // feedback UI
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState(null);

  useEffect(() => {
    // si cambia el user en contexto, refresca el form
    setForm({
      name: user.name || "",
      email: user.email || "",
      dni: user.dni || "",
      phone: user.phone || "",
    });
  }, [user?.name, user?.email, user?.dni, user?.phone]);

  const isPwdValid = useMemo(() => {
    if (!pwd.next || !pwd.confirm) return false;
    if (pwd.next !== pwd.confirm) return false;
    return pwd.next.length >= 6;
  }, [pwd]);

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMsg(null);
    try {
      const res = await updateProfile(form);
      if (res?.ok) setMsg({ type: "success", text: "Perfil actualizado correctamente." });
      else setMsg({ type: "error", text: res?.error || "No se pudo actualizar el perfil." });
    } catch (err) {
      setMsg({ type: "error", text: "Error inesperado al actualizar." });
    } finally {
      setSaving(false);
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setMsg(null);
    if (!isPwdValid) {
      setMsg({ type: "error", text: "La nueva contraseña debe coincidir y tener al menos 6 caracteres." });
      return;
    }
    setSaving(true);
    try {
      const res = await changePassword({ current: pwd.current, next: pwd.next });
      if (res?.ok) {
        setMsg({ type: "success", text: "Contraseña actualizada correctamente." });
        setPwd({ current: "", next: "", confirm: "" });
      } else {
        setMsg({ type: "error", text: res?.error || "No se pudo cambiar la contraseña." });
      }
    } catch {
      setMsg({ type: "error", text: "Error inesperado al cambiar contraseña." });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="p-4 md:p-6 space-y-5">
      {/* Header con avatar */}
      <div className="card p-4 md:p-5">
        <div className="flex items-center gap-4">
          <div className="relative">
            <img
              src={user.avatar || AVATAR_PLACEHOLDER}
              alt={user.name}
              className="h-14 w-14 rounded-full object-cover ring-2 ring-slate-200"
            />
            <span className="absolute -bottom-0.5 -right-0.5 inline-block h-4 w-4 rounded-full bg-brand-yellow ring-2 ring-white" />
          </div>
          <div className="min-w-0">
            <h1 className="truncate text-lg font-semibold text-slate-900">{user.name}</h1>
            <p className="text-[12px] text-slate-500">
              ID {user.role || "Alumna"}:{" "}
              <span className="font-medium text-slate-700">{user.code}</span>
            </p>
          </div>
        </div>
      </div>

      {/* Formulario de datos */}
      <form onSubmit={handleProfileSubmit} className="card p-4 md:p-5 space-y-4">
        <div className="grid gap-4 md:grid-cols-2">
          <Field
            label="Nombre completo"
            value={form.name}
            onChange={(v) => setForm((s) => ({ ...s, name: v }))}
          />
          <Field
            label="DNI"
            value={form.dni}
            onChange={(v) => setForm((s) => ({ ...s, dni: v }))}
          />
          <Field
            label="Correo Electrónico"
            type="email"
            value={form.email}
            onChange={(v) => setForm((s) => ({ ...s, email: v }))}
          />
          <Field
            label="Teléfono"
            value={form.phone}
            onChange={(v) => setForm((s) => ({ ...s, phone: v }))}
          />
          <Field label="Código de Registro" value={user.code} readOnly />
        </div>

        <div className="h-px bg-slate-200" />

        <div className="grid gap-4 md:grid-cols-2">
          <h2 className="md:col-span-2 text-[15px] font-semibold text-slate-900">
            Cambiar Contraseña
          </h2>

          <Field
            label="Contraseña actual"
            type="password"
            value={pwd.current}
            onChange={(v) => setPwd((s) => ({ ...s, current: v }))}
          />

          <div className="grid gap-4">
            <Field
              label="Nueva contraseña"
              type="password"
              value={pwd.next}
              onChange={(v) => setPwd((s) => ({ ...s, next: v }))}
            />
            <Field
              label="Confirmar nueva contraseña"
              type="password"
              value={pwd.confirm}
              onChange={(v) => setPwd((s) => ({ ...s, confirm: v }))}
            />
          </div>
        </div>

        {/* Mensajes */}
        {msg && (
          <div
            className={`rounded-md px-3 py-2 text-sm ${
              msg.type === "success"
                ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200"
                : "bg-rose-50 text-rose-700 ring-1 ring-rose-200"
            }`}
          >
            {msg.text}
          </div>
        )}

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center rounded-md bg-brand-green px-4 py-2 text-sm font-semibold text-white shadow-sm hover:brightness-110 disabled:opacity-60 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-green/30"
          >
            {saving ? "Guardando…" : "Guardar Cambios"}
          </button>
        </div>
      </form>
    </div>
  );
}

/* Input reutilizable */
function Field({ label, type = "text", value, onChange, readOnly = false }) {
  return (
    <label className="block">
      <span className="mb-1 block text-[12px] font-medium text-slate-700">{label}</span>
      <input
        type={type}
        value={value}
        readOnly={readOnly}
        onChange={(e) => onChange?.(e.target.value)}
        className={`w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-green/30 ${
          readOnly ? "bg-slate-50 text-slate-500" : ""
        }`}
      />
    </label>
  );
}
