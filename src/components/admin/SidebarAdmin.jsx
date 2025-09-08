import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import Logo from "../Logo/ICAJ.png";

const GREEN = "#0e4b25";
const AMBER = "#e4a041";

function Icon({ name, className = "h-5 w-5" }) {
  const cls = `shrink-0 ${className}`;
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
    case "users":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path d="M17 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2" strokeWidth="2" />
          <circle cx="9" cy="7" r="4" strokeWidth="2" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87" strokeWidth="2" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" strokeWidth="2" />
        </svg>
      );
    case "courses":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path d="M4 19.5V6a2 2 0 0 1 2-2h9l5 5v10.5a1.5 1.5 0 0 1-1.5 1.5H5.5A1.5 1.5 0 0 1 4 19.5Z" strokeWidth="2"/>
          <path d="M14 4v4h4" strokeWidth="2"/>
        </svg>
      );
    case "assign":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <circle cx="8" cy="8" r="3" strokeWidth="2" />
          <path d="M8 14a5 5 0 0 0-5 5" strokeWidth="2" />
          <path d="M17 11h4m-2-2v4" strokeWidth="2" />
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
  { to: "/admin",            label: "Resumen",          icon: "dashboard" },
  { to: "/admin/usuarios",   label: "Usuarios",         icon: "users" },
  { to: "/admin/cursos",     label: "Cursos",           icon: "courses" },
  { to: "/admin/asignaciones", label: "Asignaciones",   icon: "assign" },
];

export default function SidebarAdmin({ open = false, setOpen = () => {} }) {
  const base = "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors";
  const idle = "text-slate-800 hover:bg-slate-100";

  const { logout } = useAuth();
  const navigate = useNavigate();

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
        className={`fixed md:fixed z-50 top-0 left-0 h-screen w-64 border-r border-slate-200 bg-white
        transform transition-transform duration-200 md:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="h-full flex flex-col">
          {/* Logo + título */}
          <div className="px-4 pt-4 pb-3 border-b border-slate-200">
            <div className="flex items-center gap-3">
              <img src={Logo} alt="IC(A)J" className="h-10 w-auto" />
              <div className="leading-4">
                <div className="text-sm font-bold" style={{ color: GREEN }}>Admin</div>
                <div className="text-xs text-slate-500">Panel de control</div>
              </div>
            </div>
          </div>

          {/* Menú */}
          <nav className="px-3 py-3 space-y-2">
            {MENU.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `${base} ${isActive ? "bg-slate-100" : idle}`
                }
              >
                {({ isActive }) => (
                  <>
                    <span
                      className="rounded-md p-1.5"
                      style={{
                        backgroundColor: `${AMBER}1A`,
                        color: isActive ? GREEN : GREEN,
                      }}
                    >
                      <Icon name={item.icon} />
                    </span>
                    <span>{item.label}</span>
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Empujar el botón abajo */}
          <div className="mt-auto"></div>

          {/* Logout */}
          <div className="px-3 py-3 border-t border-slate-200">
            <button
              className={`${base} w-full justify-start ${idle}`}
              onClick={() => {
                logout();
                navigate("/auth/login", { replace: true });
              }}
            >
              <span
                className="rounded-md p-1.5"
                style={{ backgroundColor: `${AMBER}1A`, color: GREEN }}
              >
                <Icon name="logout" />
              </span>
              <span>Salir</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
