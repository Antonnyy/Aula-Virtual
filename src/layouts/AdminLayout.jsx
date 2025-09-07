// src/layouts/AdminLayout.jsx
import { Outlet, NavLink } from "react-router-dom";

export default function AdminLayout() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <header className="border-b bg-white">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <h1 className="font-bold text-lg">Panel Administrativo</h1>
          <nav className="flex gap-4 text-sm">
            <NavLink to="/admin" end className={({isActive}) => isActive ? "text-green-700 font-semibold" : "text-gray-700 hover:text-green-700"}>Dashboard</NavLink>
            <NavLink to="/admin/usuarios" className={({isActive}) => isActive ? "text-green-700 font-semibold" : "text-gray-700 hover:text-green-700"}>Usuarios</NavLink>
            <NavLink to="/admin/cursos" className={({isActive}) => isActive ? "text-green-700 font-semibold" : "text-gray-700 hover:text-green-700"}>Cursos</NavLink>
            <NavLink to="/admin/asignaciones" className={({isActive}) => isActive ? "text-green-700 font-semibold" : "text-gray-700 hover:text-green-700"}>Asignaciones</NavLink>
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6">
        <Outlet />
      </main>
    </div>
  );
}
