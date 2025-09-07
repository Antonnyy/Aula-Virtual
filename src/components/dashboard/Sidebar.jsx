// src/components/dashboard/Sidebar.jsx
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import Logo from "../Logo/ICAJ.png";

// Paleta
const COLORS = {
  icon: "text-slate-800",
  activeIcon: "text-amber-500",
  text: "text-slate-800",
  activeBg: "bg-gray-200",
  hoverBg: "hover:bg-gray-100",
};

// Iconos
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
    case "grades":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path d="M12 17l-3.5 2 1-4L6 11l4-.5L12 7l2 3.5 4 .5-3.5 3 1 4z" strokeWidth="2" />
        </svg>
      );
    case "payments":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <rect x="2" y="5" width="20" height="14" rx="2" strokeWidth="2" />
          <path d="M2 10h20" strokeWidth="2" />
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

const MENU = [
  { to: "/aula", label: "Dashboard", icon: "dashboard" },
  { to: "/aula/cursos", label: "Mis Cursos", icon: "courses" },
  { to: "/aula/clases", label: "Clases en Vivo", icon: "live" },
  { to: "/aula/materiales", label: "Materiales", icon: "materials" },
  { to: "/aula/notas", label: "Notas", icon: "grades" },
  { to: "/aula/pagos", label: "Pagos", icon: "payments" },
  { to: "/aula/perfil", label: "Perfil", icon: "profile" },
];

export default function Sidebar({ open = false, setOpen = () => {} }) {
  const { logout } = useAuth();            // 👈 conecta AuthContext
  const navigate = useNavigate();          // 👈 para redirigir al login

  const base =
    "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors";
  const idle = `${COLORS.text} ${COLORS.hoverBg}`;

  return (
    <>
      {/* Overlay móvil */}
      <div
        className={`fixed inset-0 z-40 bg-black/30 md:hidden transition-opacity ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setOpen(false)}
      />

      {/* Sidebar fijo */}
      <aside
        className={`fixed md:fixed z-50 top-0 left-0 h-screen w-64 bg-gray-100 border-r border-gray-200
        transform transition-transform duration-200 md:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="h-full flex flex-col">
          {/* Logo */}
          <div className="px-4 pt-4 pb-2">
            <img src={Logo} alt="Ilustre Colegio de Abogados de Junín" className="h-12 w-auto" />
            <div className="mt-1 text-xs text-slate-500">Panel Estudiante</div>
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

          {/* Empuja el botón hacia abajo */}
          <div className="mt-auto" />

          {/* Botón cerrar sesión */}
          <div className="px-3 py-3 border-t border-gray-200">
            <button
              className={`${base} w-full justify-start ${idle}`}
              onClick={() => {
                logout();                                // limpia la sesión (context + localStorage)
                navigate("/auth/login", { replace: true }); // redirige al login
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
