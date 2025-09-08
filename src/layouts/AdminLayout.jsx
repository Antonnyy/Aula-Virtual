import { useState } from "react";
import { Outlet } from "react-router-dom";
import SidebarAdmin from "../components/admin/SidebarAdmin.jsx";
import TopbarAdmin from "../components/admin/TopbarAdmin.jsx";

export default function AdminLayout() {
  const [open, setOpen] = useState(false); // sidebar en móvil

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900">
      {/* Sidebar fijo (no se mueve) */}
      <SidebarAdmin open={open} setOpen={setOpen} />

      {/* Contenido (desplazable) */}
      <div className="md:ml-64 min-h-screen flex flex-col">
        <TopbarAdmin onToggleSidebar={() => setOpen((v) => !v)} />
        <main className="p-4 md:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
