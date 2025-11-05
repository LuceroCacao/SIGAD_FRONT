import { NavLink, Outlet, useNavigate, useLocation } from "react-router-dom";
import api from "../api/axios";

export default function SIGADShell() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const logout = async () => {
    try {
      await api.post("/logout");
    } catch (e) {
      console.warn("Error al cerrar sesión:", e?.message || e);
    } finally {
      navigate("/login", { replace: true });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-900">
      {/* Topbar */}
      <header className="sticky top-0 z-40 w-full border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-7xl h-16 px-4 sm:px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="LMAA"
              className="h-10 w-10 rounded-md ring-1 ring-gray-200 object-contain"
            />
            <div className="leading-tight">
              <p className="font-semibold">Liceo Miguel Ángel Asturias</p>
              <p className="text-sm text-gray-500">SIGAD · Dinamismo y Tecnología</p>
            </div>
          </div>
          <button
            onClick={logout}
            className="rounded-xl bg-[#7b1e2b] px-4 py-2 text-white hover:bg-[#a02c3b]"
          >
            Salir
          </button>
        </div>
      </header>

      {/* Contenido */}
      <div className="flex-1">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-6 grid grid-cols-1 md:grid-cols-[16rem_1fr] gap-6">
          {/* Sidebar */}
          <aside className="border border-gray-200 bg-white rounded-2xl p-4 h-fit">
            <nav className="space-y-2">
              <Item to="/" label="Dashboard" />
              <Item to="/reportes" label="Reportes" />
              <Item to="/historial" label="Historial" />
              <div className="pt-3 text-xs font-semibold text-gray-500 select-none">
                Académico
              </div>
              <Item to="/alumnos" label="Alumnos" />
              <Item to="/docentes" label="Docentes" />
              <Item to="/grados" label="Grados" />
              <Item to="/cursos" label="Cursos" />
            </nav>
          </aside>

          {/* Página actual */}
          <main className="min-w-0">
            <Outlet />
          </main>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-4 text-xs text-gray-500 flex items-center justify-between">
          <span>© {new Date().getFullYear()} LMAA · SIGAD</span>
          <span>Dinamismo y Tecnología</span>
        </div>
      </footer>
    </div>
  );
}

function Item({ to, label }) {
  return (
    <NavLink
      to={to}
      end
      className={({ isActive }) =>
        `block w-full text-left px-3 py-2 rounded-lg text-sm ${
          isActive
            ? "bg-[#7b1e2b] text-white"
            : "hover:bg-gray-100 text-gray-700"
        }`
      }
    >
      {label}
    </NavLink>
  );
}
