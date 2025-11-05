// src/components/Navbar.jsx
import { Link, useNavigate } from "react-router-dom";
import { logout } from "../api/axios";

export default function Navbar() {
  const navigate = useNavigate();

  const onLogout = async () => {
    try {
      await logout();
      navigate("/login", { replace: true });
    } catch {
      // silencioso
      navigate("/login", { replace: true });
    }
  };

  return (
    <nav className="w-full bg-white shadow px-4 py-3 flex items-center justify-between">
      <div className="flex gap-4">
        <Link className="font-semibold" to="/">Dashboard</Link>
        <Link to="/reports">Reportes</Link>
        <Link to="/history">Historial</Link>
      </div>
      <button
        onClick={onLogout}
        className="px-3 py-1.5 rounded bg-red-600 text-white hover:bg-red-700"
      >
        Salir
      </button>
    </nav>
  );
}
