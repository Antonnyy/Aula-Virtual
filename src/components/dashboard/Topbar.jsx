import { useAuth } from "../../context/AuthContext";

export default function Topbar({ onToggleSidebar }) {
  const { user } = useAuth();

  // 🔹 Si no hay nombre, lo generamos desde el email
  const deriveNameFromEmail = (email) => {
    if (!email) return "Alumno";
    return email
      .split("@")[0]
      .split(/[._-]/g)
      .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
      .join(" ");
  };

  return (
    <header className="bg-[#F2F5F7] border-b border-gray-200 sticky top-0 z-30">
      <div className="px-4 md:px-6 h-16 flex items-center justify-between">
        {/* Izquierda: Bienvenida + ID */}
        <div className="flex items-center gap-2">
          {/* Botón hamburguesa (solo móvil) */}
          <button
            className="md:hidden rounded-md p-2 hover:bg-white"
            aria-label="Abrir menú"
            onClick={onToggleSidebar}
          >
            ☰
          </button>

          <div>
            <h1 className="text-[20px] md:text-[22px] font-extrabold text-slate-800 leading-5">
              Bienvenido, {user?.name || deriveNameFromEmail(user?.email)}
            </h1>
            <p className="text-[12px] text-slate-600">
              ID Alumno:{" "}
              <span className="font-semibold text-[#D7A32E]">
                {user?.id || "—"}
              </span>
            </p>
          </div>
        </div>

        {/* Derecha: campana + avatar + nombre/rol */}
        <div className="flex items-center gap-3">
          {/* Notificaciones */}
          <button
            className="relative rounded-full p-2 hover:bg-white"
            aria-label="Notificaciones"
          >
            <svg
              className="h-5 w-5 text-slate-600"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
            >
              <path
                d="M15 17h5l-1.4-1.4A2 2 0 0 1 18 14.2V11a6 6 0 1 0-12 0v3.2c0 .5-.2 1-.6 1.4L4 17h5"
                strokeWidth="2"
              />
              <path d="M9 17a3 3 0 0 0 6 0" strokeWidth="2" />
            </svg>
            <span className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-red-500"></span>
          </button>

          {/* Avatar */}
          <img
            src={user?.avatar || "https://i.pravatar.cc/100?img=1"}
            alt={user?.name || "Perfil"}
            className="h-9 w-9 rounded-full object-cover"
          />

          {/* Nombre y rol */}
          <div className="hidden sm:block text-right leading-4">
            <div className="text-[13px] font-semibold text-slate-800">
              {user?.name || deriveNameFromEmail(user?.email)}
            </div>
            <div className="text-[11px] text-slate-500">
              {user?.role || "Alumno"}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
