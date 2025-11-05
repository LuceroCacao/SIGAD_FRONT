import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiGet } from "../api/client";

const card = "overflow-hidden rounded-2xl border bg-white shadow-sm";
const th   = "px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wide";
const td   = "px-4 py-3 text-sm text-gray-800";

export default function CoursesPage() {
  const navigate = useNavigate();
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        setErr("");
        setLoading(true);
        const res = await apiGet("/courses");
        const data = res?.data ?? res;
        const list = Array.isArray(data) ? data : data?.data ?? [];
        if (!mounted) return;
        setRows(list);
      } catch (e) {
        if (!mounted) return;
        setErr("No se pudo cargar la lista de cursos.");
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, []);

  return (
    <div className="p-6 md:p-8 space-y-6">
      {/* Encabezado con botón */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-800">Cursos</h1>
          <p className="text-gray-500">Administración de cursos y asignaciones.</p>
        </div>
        <button
          onClick={() => navigate("/cursos/nuevo")}
          className="rounded-lg bg-[#7b1e2b] px-4 py-2 text-sm text-white hover:opacity-90"
        >
          Nuevo curso
        </button>
      </div>

      {err && (
        <div className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          {err}
        </div>
      )}

      <div className={card}>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                {["ID","CÓDIGO","NOMBRE","GRADO"].map((h) => (
                  <th key={h} className={th}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {loading ? (
                <tr><td colSpan={4} className="px-4 py-6 text-center text-sm text-gray-500">Cargando…</td></tr>
              ) : rows.length ? (
                rows.map((c) => (
                  <tr key={c.id} className="hover:bg-gray-50">
                    <td className={td}>{c.id}</td>
                    <td className={td}>{c.codigo ?? "—"}</td>
                    <td className={td}>{c.nombre}</td>
                    <td className={td}>{c.grado ?? "—"}</td>
                  </tr>
                ))
              ) : (
                <tr><td colSpan={4} className="px-4 py-6 text-center text-sm text-gray-500">Sin registros.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
