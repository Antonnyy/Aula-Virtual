// src/pages/Auth/Register.jsx
import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { getFirstSurnameInitial } from "../../utils/name";

const EMAIL_DOMAIN = "@icaj.edu.pe";

export default function Register() {
  const { signup } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    id: "",
    role: "Alumno", // Alumno | Docente
    password: "",
    confirm: "",
  });
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const onChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setErr("");
    setLoading(true);

    try {
      if (!form.email.endsWith(EMAIL_DOMAIN)) {
        setErr(`El correo debe ser institucional (${EMAIL_DOMAIN}).`);
        return;
      }
      if (!form.password || form.password.length < 6) {
        setErr("La contraseña debe tener al menos 6 caracteres.");
        return;
      }
      if (form.password !== form.confirm) {
        setErr("Las contraseñas no coinciden.");
        return;
      }

      const lastNameInitial = getFirstSurnameInitial(form.name, form.email);

      await signup({
        name: form.name,
        email: form.email,
        id: form.id,
        role: form.role,         // "Alumno" | "Docente"
        lastNameInitial,
      });

      // Redirección por rol elegido
      navigate(form.role === "Docente" ? "/docente" : "/aula", { replace: true });
    } catch {
      setErr("No se pudo registrar. Inténtalo de nuevo.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md bg-white rounded-lg shadow p-8">
        <h1 className="text-2xl font-bold text-center text-green-900">Crear cuenta</h1>
        <p className="mt-2 text-center text-gray-600">
          Regístrate con tu correo institucional {EMAIL_DOMAIN}
        </p>

        {err && (
          <div className="mt-4 rounded-md bg-red-50 border border-red-200 p-3 text-sm text-red-700">
            {err}
          </div>
        )}

        <form onSubmit={onSubmit} className="mt-6 space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Nombre y Apellido (opcional)"
            value={form.name}
            onChange={onChange}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-900"
          />

          <input
            type="email"
            name="email"
            placeholder={`Correo ${EMAIL_DOMAIN}`}
            value={form.email}
            onChange={onChange}
            required
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-900"
          />

          <input
            type="text"
            name="id"
            placeholder="ID (opcional)"
            value={form.id}
            onChange={onChange}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-900"
          />

          <select
            name="role"
            value={form.role}
            onChange={onChange}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-900"
          >
            <option value="Alumno">Alumno</option>
            <option value="Docente">Docente</option>
          </select>

          <input
            type="password"
            name="password"
            placeholder="Contraseña"
            value={form.password}
            onChange={onChange}
            required
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-900"
          />

          <input
            type="password"
            name="confirm"
            placeholder="Confirmar contraseña"
            value={form.confirm}
            onChange={onChange}
            required
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-900"
          />

          <button
            type="submit"
            disabled={loading}
            className="mt-2 w-full rounded-md bg-green-900 px-4 py-2 text-sm font-semibold text-white hover:bg-green-800 disabled:opacity-60"
          >
            {loading ? "Creando..." : "Crear cuenta"}
          </button>
        </form>

        <p className="mt-4 text-center text-sm text-gray-600">
          ¿Ya tienes cuenta?{" "}
          <a href="/auth/login" className="text-green-900 font-semibold hover:underline">
            Inicia sesión
          </a>
        </p>
      </div>
    </div>
  );
}
