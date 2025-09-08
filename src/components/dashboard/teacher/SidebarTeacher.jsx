import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext";
import Logo from "../../Logo/ICAJ.png";

/* Paleta/estados */
const COLORS = {
  icon: "text-slate-800",
  activeIcon: "text-amber-500",
  text: "text-slate-800",
  activeBg: "bg-gray-200",
  hoverBg: "hover:bg-gray-100",
};

/* Iconos SVG */
function Icon({ name, className = "" }) {
  const cls = `h-5 w-5 ${className}`;
  switch (name) {
    case "dashboard":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <rect x="3" y="3" width="8" height="8" rx="2" strokeWidth="2" />
          <rect x="13" y="3" width="8" height="5" rx="2" strokeWidth="2" />
          <rect x="13" y="10" width="8" height="11" rx="2" strokeWidth="2" />
          <rect x="3" y="13" width="8" height="8" rx="2" strokeWidth="2" />
        </svg>
      );
    case "courses":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path d="M3 7l9-4 9 4-9 4-9-4z" strokeWidth="2" />
          <path d="M21 10v3a9 9 0 0 1-18 0v-3" strokeWidth="2" />
        </svg>
      );
    case "live":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <rect x="2" y="6" width="20" height="12" rx="2" strokeWidth="2" />
          <path d="M10 9l5 3-5 3V9z" strokeWidth="2" />
        </svg>
      );
    case "materials":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path d="M4 7h16v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7z" strokeWidth="2" />
          <path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" strokeWidth="2" />
        </svg>
      );
    case "reviews":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path d="M3 7h18M3 12h18M3 17h12" strokeWidth="2" />
        </svg>
      );
    case "profile":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <circle cx="12" cy="8" r="4" strokeWidth="2" />
          <path d="M4 20c0-4 4-6 8-6s8 2 8 6" strokeWidth="2" />
        </svg>
      );
    case "logout":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" strokeWidth="2" />
          <path d="M16 17l5-5-5-5" strokeWidth="2" />
          <path d="M21 12H9" strokeWidth="2" />
        </svg>
      );
    default:
      return null;
  }
}

/* Ítems del menú (rutas del panel docente) */
const MENU = [
  { to: "/docente", label: "Dashboard", icon: "dashboard" },
  { to: "/docente/cursos", label: "Mis Cursos", icon: "courses" },
  { to: "/docente/clases", label: "Clases en Vivo", icon: "live" },
  { to: "/docente/materiales", label: "Materiales", icon: "materials" },
  { to: "/docente/evaluaciones", label: "Evaluaciones", icon: "reviews" },
  { to: "/docente/perfil", label: "Mi Perfil", icon: "profile" },
];

export default function SidebarTeacher({ open = false, setOpen = () => {} }) {
  const base =
    "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors";
  const idle = `${COLORS.text} ${COLORS.hoverBg}`;

  const { logout } = useAuth();
  const navigate = useNavigate();

  return (
    <>
      {/* Overlay para móvil */}
      <div
        className={`fixed inset-0 z-40 bg-black/30 md:hidden transition-opacity ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setOpen(false)}
      />

      {/* Sidebar fijo (no se mueve) */}
      <aside
        className={`fixed top-0 left-0 z-50 h-screen w-64 bg-gray-100 border-r border-gray-200
        transform transition-transform duration-200 md:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        <div className="h-full flex flex-col">
          {/* Logo + etiqueta */}
          <div className="px-4 pt-4 pb-2">
            <img src={Logo} alt="Ilustre Colegio de Abogados de Junín" className="h-12 w-auto" />
            <div className="mt-1 text-xs text-slate-500">Panel Docente</div>
          </div>

          {/* Menú */}
          <nav className="mt-2 px-3 space-y-2">
            {MENU.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `${base} ${isActive ? COLORS.activeBg : idle}`
                }
              >
                {({ isActive }) => (
                  <>
                    <Icon
                      name={item.icon}
                      className={`${COLORS.icon} ${isActive ? COLORS.activeIcon : ""}`}
                    />
                    <span>{item.label}</span>
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Empuja el botón al fondo */}
          <div className="mt-auto" />

          {/* Cerrar Sesión */}
          <div className="px-3 py-3 border-t border-gray-200">
            <button
              className={`${base} w-full justify-start ${idle}`}
              onClick={() => {
                logout();
                navigate("/auth/login", { replace: true });
              }}
            >
              <Icon name="logout" className={COLORS.icon} />
              <span className="text-sm">Cerrar Sesión</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
  