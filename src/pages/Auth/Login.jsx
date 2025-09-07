// src/pages/Auth/Login.jsx
import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useLocation, useNavigate } from "react-router-dom";

const EMAIL_DOMAIN = "@icaj.edu.pe";

export default function Login() {
  const { login } = useAuth(); // usamos login del contexto
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/aula";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setErr("");
    if (!email) return setErr("Ingresa tu correo institucional.");
    if (!email.endsWith(EMAIL_DOMAIN))
      return setErr(`El correo debe terminar en ${EMAIL_DOMAIN}.`);
    if (!password) return setErr("Ingresa tu contraseña.");

    try {
      setLoading(true);
      const u = await login({ email, password }); // devuelve { role }

      // Redirección por rol
      const dest =
        u.role === "Admin" ? "/admin" :
        u.role === "Docente" ? "/docente" :
        from; // Alumno: vuelve a where-from o /aula
      navigate(dest, { replace: true });
    } catch {
      setErr("No se pudo iniciar sesión. Intenta de nuevo.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="w-full max-w-md bg-white rounded-lg shadow p-8">
        <h1 className="text-2xl font-bold text-center text-green-900">Aula Virtual</h1>
        <p className="mt-2 text-center text-gray-600">Inicia sesión con tu correo institucional</p>

        {err && (
          <div className="mt-4 rounded-md bg-red-50 border border-red-200 p-3 text-sm text-red-700">
            {err}
          </div>
        )}

        <div className="mt-6 space-y-4">
          <input
            type="email"
            placeholder="Correo institucional"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-900"
          />
          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-900"
          />
        </div>

        <button
          onClick={handleLogin}
          disabled={loading}
          className="mt-6 w-full rounded-md bg-green-900 px-4 py-2 text-sm font-semibold text-white hover:bg-green-800 disabled:opacity-60"
        >
          {loading ? "Ingresando..." : "Iniciar sesión"}
        </button>

        <p className="mt-4 text-center text-sm text-gray-600">
          ¿No tienes cuenta?{" "}
          <a href="/auth/register" className="text-green-900 font-semibold hover:underline">
            Crear cuenta
          </a>
        </p>
      </div>
    </div>
  );
}
