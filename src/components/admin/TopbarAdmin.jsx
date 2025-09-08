import { useAuth } from "../../context/AuthContext";

const GREEN = "#0e4b25";
const AMBER = "#e4a041";

export default function TopbarAdmin({ onToggleSidebar }) {
  const { user } = useAuth();

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="h-16 px-4 md:px-6 flex items-center justify-between">
        {/* Izquierda */}
        <div className="flex items-center gap-2">
          <button
            className="md:hidden rounded-md p-2 hover:bg-slate-100"
            onClick={onToggleSidebar}
            aria-label="Abrir menú"
          >
            ☰
          </button>
          <div>
            <div className="text-[20px] font-extrabold text-slate-800 leading-5">
              Administración
            </div>
            <div className="text-[12px] text-slate-500">
              Gestión de usuarios, cursos y asignaciones
            </div>
          </div>
        </div>

        {/* Derecha */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2">
            <input
              placeholder="Buscar…"
              className="rounded-md border border-slate-300 px-3 py-2 text-sm w-56 focus:outline-none focus:ring-2 focus:ring-[--ring]"
              style={{ ["--ring"]: GREEN }}
            />
          </div>

          <div className="flex items-center gap-2">
            <img
              src={
                user?.avatar ||
                `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(
                  user?.name || user?.email || "Admin"
                )}`
              }
              alt="avatar"
              className="h-9 w-9 rounded-full object-cover"
            />
            <div className="hidden sm:block leading-4">
              <div className="text-[13px] font-semibold text-slate-800">
                {user?.name || "Administrador"}
              </div>
              <div className="text-[11px] text-slate-500">Admin</div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
