// src/pages/TeachersPage.jsx
import { useEffect, useState } from "react";
import { apiGet } from "../api/client";

export default function TeachersPage() {
  const [rows, setRows] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadTeachers = async () => {
      try {
        setError("");
        setLoading(true);
        const res = await apiGet("/teachers");
        // ✅ Aseguramos que siempre sea un array
        const data = Array.isArray(res.data)
          ? res.data
          : Array.isArray(res.data.data)
          ? res.data.data
          : [];
        setRows(data);
      } catch (err) {
        console.error(err);
        setError("No se pudieron cargar los docentes.");
      } finally {
        setLoading(false);
      }
    };
    loadTeachers();
  }, []);

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-2">Docentes</h1>
      <p className="text-gray-600 mb-4">
        Administración de maestros y asignaciones.
      </p>

      {/* Mensajes */}
      {error && (
        <div className="bg-red-100 text-red-700 p-3 rounded mb-4">
          {error}
        </div>
      )}
      {loading && <div className="text-gray-500">Cargando...</div>}

      {/* Tabla */}
      {!loading && (
        <div className="bg-white rounded-lg shadow border">
          <div className="flex justify-end p-3 border-b">
            <a
              href="/docentes/nuevo"
              className="bg-[#7b1e2b] text-white px-4 py-2 rounded hover:bg-[#611824]"
            >
              Nuevo docente
            </a>
          </div>

          <table className="min-w-full text-sm">
            <thead className="bg-gray-50 border-b">
              <tr className="text-left">
                <th className="px-4 py-2">ID</th>
                <th className="px-4 py-2">Código</th>
                <th className="px-4 py-2">Nombre</th>
                <th className="px-4 py-2">Correo</th>
              </tr>
            </thead>
            <tbody>
              {rows.length === 0 ? (
                <tr>
                  <td
                    colSpan={4}
                    className="text-center text-gray-500 py-4 italic"
                  >
                    Sin registros.
                  </td>
                </tr>
              ) : (
                rows.map((r) => (
                  <tr key={r.id} className="border-t hover:bg-gray-50">
                    <td className="px-4 py-2">{r.id}</td>
                    <td className="px-4 py-2">{r.code}</td>
                    <td className="px-4 py-2">{r.name}</td>
                    <td className="px-4 py-2">{r.email || "—"}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}
