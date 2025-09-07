// src/layouts/DashboardLayout.jsx
import { useState } from "react";
import { Outlet } from "react-router-dom";
import { Sidebar, Topbar } from "../components/dashboard";

export default function DashboardLayout() {
  const [open, setOpen] = useState(false);

  return (
    <div className="h-screen overflow-hidden bg-gray-100 text-gray-900">
      <div className="flex h-full">
        {/* Sidebar fijo (no se mueve) */}
        <Sidebar open={open} setOpen={setOpen} />

        {/* Solo el contenido hace scroll y lleva el offset del sidebar */}
        <div className="flex-1 min-w-0 md:ml-64 h-full overflow-y-auto">
          <Topbar onToggleSidebar={() => setOpen((v) => !v)} />
          {/* Las subpáginas NO deben tener ml-64 ni h-screen */}
          <Outlet />
        </div>
      </div>
    </div>
  );
}
