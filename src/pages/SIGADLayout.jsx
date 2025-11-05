import { NavLink, Outlet } from "react-router-dom";

const baseLink =
  "block rounded-lg px-3 py-2 text-sm hover:bg-gray-100 transition-colors";
const active =
  "bg-[#7b1e2b] text-white hover:bg-[#7b1e2b]";

export default function SIGADLayout() {
  return (
    <div className="h-screen w-screen overflow-hidden bg-gray-50 flex">
      {/* SIDEBAR */}
      <aside className="w-72 bg-white border-r flex-shrink-0 flex flex-col">
        {/* Encabezado con logo */}
        <div className="p-5 border-b flex items-center gap-3">
          <img
            src="logo.png"
            alt="Logo Liceo Miguel Ángel Asturias"
            className="h-12 w-12 object-contain"
            onError={(e) => {
              // Si no encuentra el logo, muestra un circulito gris para no “romper” el header
              e.currentTarget.outerHTML =
                '<div class="h-12 w-12 rounded-full bg-gray-200"></div>';
            }}
          />
          <div className="min-w-0">
            <div className="text-base font-semibold leading-tight truncate">
              Liceo Miguel Ángel Asturias
            </div>
            <div className="text-xs text-gray-500 truncate">
              SIGAD · Dinamismo y Tecnología
            </div>
          </div>
        </div>

        {/* Navegación */}
        <div className="p-3 space-y-6 overflow-y-auto flex-1">
          <div>
            <div className="px-3 pb-2 text-xs font-medium text-gray-500">
              General
            </div>
            <nav className="space-y-1">
              <NavLink
                to="/dashboard"
                className={({ isActive }) =>
                  `${baseLink} ${isActive ? active : ""}`
                }
              >
                Dashboard
              </NavLink>
              <NavLink
                to="/reportes"
                className={({ isActive }) =>
                  `${baseLink} ${isActive ? active : ""}`
                }
              >
                Reportes
              </NavLink>
              <NavLink
                to="/historial"
                className={({ isActive }) =>
                  `${baseLink} ${isActive ? active : ""}`
                }
              >
                Historial
              </NavLink>
            </nav>
          </div>

          <div>
            <div className="px-3 pb-2 text-xs font-medium text-gray-500">
              Académico
            </div>
            <nav className="space-y-1">
              <NavLink
                to="/alumnos"
                className={({ isActive }) =>
                  `${baseLink} ${isActive ? active : ""}`
                }
              >
                Alumnos
              </NavLink>
              <NavLink
                to="/docentes"
                className={({ isActive }) =>
                  `${baseLink} ${isActive ? active : ""}`
                }
              >
                Docentes
              </NavLink>
              <NavLink
                to="/grados"
                className={({ isActive }) =>
                  `${baseLink} ${isActive ? active : ""}`
                }
              >
                Grados
              </NavLink>
              <NavLink
                to="/cursos"
                className={({ isActive }) =>
                  `${baseLink} ${isActive ? active : ""}`
                }
              >
                Cursos
              </NavLink>
            </nav>
          </div>
        </div>
      </aside>

      {/* CONTENIDO */}
      <main className="flex-1 min-w-0 flex flex-col">
        {/* Topbar */}
        <header className="flex items-center justify-between px-6 py-4">
          <div className="text-sm text-gray-500">
            Bienvenido(a) • Panel SIGAD
          </div>
          <button className="rounded-xl bg-[#7b1e2b] px-4 py-2 text-white hover:bg-[#a02c3b]">
            Salir
          </button>
        </header>

        {/* Zona de páginas */}
        <section className="flex-1 min-h-0 overflow-auto px-6 pb-6">
          {/* El Outlet SIEMPRE se ve y el contenedor tiene scroll */}
          <div className="min-h-full">
            <Outlet />
          </div>
        </section>

        {/* Footer */}
        <footer className="px-6 py-4 text-xs text-gray-500 border-t bg-white">
          © 2025 LMAA · SIGAD
        </footer>
      </main>
    </div>
  );
}
