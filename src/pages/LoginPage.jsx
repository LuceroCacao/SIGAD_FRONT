import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios"; // default export; no { getCsrf }

export default function LoginPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const onChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      // Cuando quieras usar el back real, descomenta:
      // await api.get("/sanctum/csrf-cookie");
      // await api.post("/login", form);

      // Por ahora: acceso directo para continuar maquetando
      navigate("/", { replace: true });
    } catch (err) {
      setError("Credenciales inválidas o error de red.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid place-items-center bg-gray-50">
      <form
        onSubmit={onSubmit}
        className="w-full max-w-sm space-y-4 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
      >
        <div className="text-center">
          <img src="/logo.png" alt="LMAA" className="mx-auto h-12 w-12" />
          <h1 className="mt-2 text-lg font-semibold">Iniciar sesión</h1>
          <p className="text-sm text-gray-500">SIGAD · LMAA</p>
        </div>

        {error && (
          <div className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
            {error}
          </div>
        )}

        <div className="space-y-1">
          <label htmlFor="email" className="text-sm text-gray-700">
            Correo
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={onChange}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#7b1e2b]/40"
            placeholder="usuario@lmaa.edu.gt"
            required
          />
        </div>

        <div className="space-y-1">
          <label htmlFor="password" className="text-sm text-gray-700">
            Contraseña
          </label>
          <input
            id="password"
            name="password"
            type="password"
            value={form.password}
            onChange={onChange}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#7b1e2b]/40"
            placeholder="••••••••"
            required
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-xl bg-[#7b1e2b] px-4 py-2 text-white hover:bg-[#a02c3b] disabled:opacity-60"
        >
          {loading ? "Ingresando..." : "Ingresar"}
        </button>
      </form>
    </div>
  );
}
