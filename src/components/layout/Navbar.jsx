import { NavLink } from "react-router-dom";
import Logo from "../Logo/ICAJ.png"; // cambia a logo.svg si ese es tu archivo

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 bg-white border-b border-gray-200">
      <nav className="container-max flex h-20 items-center justify-between">
        {/* Logo */}
        <a href="/" className="flex items-center gap-3">
          <img
            src={Logo}
            alt="Ilustre Colegio de Abogados de Junín"
            className="h-16 w-auto object-contain"
          />
        </a>

        {/* Links principales */}
        <div className="flex items-center gap-8">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `text-sm font-semibold transition-colors ${
                isActive
                  ? "text-yellow-600"
                  : "text-gray-900 hover:text-yellow-600"
              }`
            }
          >
            INICIO
          </NavLink>
          <NavLink
            to="/cursos"
            className={({ isActive }) =>
              `text-sm font-semibold transition-colors ${
                isActive
                  ? "text-yellow-600"
                  : "text-gray-900 hover:text-yellow-600"
              }`
            }
          >
            CURSOS
          </NavLink>
          <NavLink
            to="/https://cetificacionescaj.com/"
            className={({ isActive }) =>
              `text-sm font-semibold transition-colors ${
                isActive
                  ? "text-yellow-600"
                  : "text-gray-900 hover:text-yellow-600"
              }`
            }
          >
            CERTIFICADOS
          </NavLink>
          <NavLink
        to="/contacto"
        className={({ isActive }) =>
          `text-sm font-semibold transition-colors ${
            isActive
              ? "text-yellow-600"
              : "text-gray-900 hover:text-yellow-600"
          }`
        }
      >
        DIPLOMADO
      </NavLink>
      <NavLink
        to="/contacto"
        className={({ isActive }) =>
          `text-sm font-semibold transition-colors ${
            isActive
              ? "text-yellow-600"
              : "text-gray-900 hover:text-yellow-600"
          }`
        }
      >
        ESPECIALIZACIÓN
      </NavLink>
          <NavLink
        to="/contacto"
        className={({ isActive }) =>
          `text-sm font-semibold transition-colors ${
            isActive
              ? "text-yellow-600"
              : "text-gray-900 hover:text-yellow-600"
          }`
        }
      >
        CONTACTO
      </NavLink>

        </div>

        {/* CTA Aula Virtual */}
        <NavLink
          to="/auth/login"
          className="rounded-md bg-[#0e4b25] px-6 py-2 text-sm font-semibold text-white shadow hover:bg-green-800"
        >
          AULA VIRTUAL
        </NavLink>
      </nav>
    </header>
  );
}
