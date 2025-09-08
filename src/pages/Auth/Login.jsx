// src/pages/Auth/Login.jsx
import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useLocation, useNavigate } from "react-router-dom";

export default function Login() {
  const { setUser } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("Alumno"); // Alumno | Docente | Admin

  const handleLogin = () => {
    const user = {
      email: email || "admin@icaj.edu.pe",
      id: "0001",
      role,
      avatar: "https://i.pravatar.cc/100?img=1",
    };
    setUser(user);

    const to =
      role === "Docente" ? "/docente" :
      role === "Admin"   ? "/admin"   :
                           (location.state?.from?.pathname || "/aula");

    navigate(to, { replace: true });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="w-full max-w-md bg-white rounded-lg shadow p-8">
        <h1 className="text-2xl font-bold text-center text-green-900">Aula Virtual</h1>
        <p className="mt-2 text-center text-gray-600">Inicia sesión con tu correo institucional</p>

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
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-900"
          />
          {/* Solo para pruebas */}
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-900"
          >
            <option value="Alumno">Alumno</option>
            <option value="Docente">Docente</option>
            <option value="Admin">Admin</option>
          </select>
        </div>

        <button
          onClick={handleLogin}
          className="mt-6 w-full rounded-md bg-green-900 px-4 py-2 text-sm font-semibold text-white hover:bg-green-800"
        >
          Iniciar sesión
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
