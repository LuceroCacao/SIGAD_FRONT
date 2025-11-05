// src/pages/GradesPage.jsx
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiGet } from "../api/client";

export default function GradesPage() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        setError("");
        setLoading(true);

        // Tu endpoint real
        const res = await apiGet("/grades");

        // Soporta /grades -> [] ó /grades -> { data: [] }
        const list = Array.isArray(res.data)
          ? res.data
          : Array.isArray(res.data?.data)
          ? res.data.data
          : [];

        setRows(list);
      } catch (err) {
        console.error(err);
        setRows([]);
        setError("No se pudieron cargar los grados.");
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  return (
    <main className="p-6">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h1 className="text-2xl font-bold">Grados</h1>
          <p className="text-gray-600">Listado de grados/secciones.</p>
        </div>

        <Link
          to="/grados/nuevo"
          className="bg-[#7b1e2b] text-white px-5 py-2 rounded hover:bg-[#611824]"
        >
          Nuevo grado
        </Link>
      </div>

      {error && (
        <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</div>
      )}

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="min-w-full">
          <thead className="bg-gray-50">
            <tr className="text-left text-sm text-gray-600">
              <th className="px-4 py-3 w-[60px]">ID</th>
              <th className="px-4 py-3">NOMBRE</th>
              <th className="px-4 py-3">NIVEL</th>
              <th className="px-4 py-3">SECCIÓN</th>
              <th className="px-4 py-3">TURNO</th>
              <th className="px-4 py-3">AÑO</th>
              <th className="px-4 py-3">CAPACIDAD</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan={7} className="px-4 py-6 text-center text-gray-500">
                  Cargando…
                </td>
              </tr>
            ) : rows.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-4 py-6 text-center text-gray-500">
                  No hay registros.
                </td>
              </tr>
            ) : (
              rows.map((g) => (
                <tr key={g.id} className="border-t">
                  <td className="px-4 py-3">{g.id}</td>
                  <td className="px-4 py-3">{g.nombre ?? "-"}</td>
                  <td className="px-4 py-3">{g.nivel ?? "—"}</td>
                  <td className="px-4 py-3">{g.seccion ?? "—"}</td>
                  <td className="px-4 py-3">{g.turno ?? "—"}</td>
                  <td className="px-4 py-3">{g.anio ?? "—"}</td>
                  <td className="px-4 py-3">{g.capacidad ?? "—"}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </main>
  );
}
