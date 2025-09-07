// src/layouts/TeacherLayout.jsx
import { useState } from "react";
import { Outlet } from "react-router-dom";

import SidebarTeacher from "@/components/dashboard/teacher/SidebarTeacher.jsx";
import TopbarTeacher from "@/components/dashboard/teacher/TopbarTeacher.jsx";


export default function TeacherLayout() {
  const [open, setOpen] = useState(true);

  return (
    // Vista a pantalla completa
    <div className="h-screen w-screen bg-gray-100 text-gray-900 overflow-hidden">
      {/* Sidebar fijo (no scrollea) */}
      <SidebarTeacher open={open} setOpen={setOpen} />

      {/* Área derecha: ocupa el resto, organizada en columna */}
      <div className="ml-64 flex h-screen flex-col">
        {/* Topbar fijo arriba */}
        <TopbarTeacher onToggleSidebar={() => setOpen(v => !v)} />

        {/* Contenido: SOLO aquí hay scroll */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
