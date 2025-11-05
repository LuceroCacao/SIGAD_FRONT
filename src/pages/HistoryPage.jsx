import { useEffect, useMemo, useState } from "react";
import { apiGet, apiGetBlob } from "../api/client";

export default function HistoryPage() {
  const [students, setStudents] = useState([]);
  const [q, setQ] = useState("");
  const [selected, setSelected] = useState(null);
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingStudent, setLoadingStudent] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const s = await apiGet("/students");
        setStudents(s.data?.data ?? s.data);
      } catch (e) {
        setError("No se pudieron cargar alumnos.");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const filtered = useMemo(() => {
    const text = q.trim().toLowerCase();
    if (!text) return students;
    return students.filter(
      (s) =>
        (s.name || "").toLowerCase().includes(text) ||
        (s.code || "").toLowerCase().includes(text)
    );
  }, [students, q]);

  const loadStudentHistory = async (id) => {
    try {
      setLoadingStudent(true);
      setError("");
      const r = await apiGet(`/student-reports/${id}`);
      const data = r.data?.data ?? r.data;
      setSelected(data.student);
      setReports(data.reports || []);
    } catch (e) {
      setError("No se pudo cargar el historial del alumno.");
    } finally {
      setLoadingStudent(false);
    }
  };

  const downloadPdf = async () => {
    if (!selected) return;
    const blobResp = await apiGetBlob(`/student-reports/${selected.id}/pdf`);
    const url = window.URL.createObjectURL(new Blob([blobResp.data]));
    const a = document.createElement("a");
    a.href = url;
    a.download = `historial_alumno_${selected.id}.pdf`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-xl font-semibold">Historial de reportes</h1>
      {error && (
        <div className="rounded border border-red-200 bg-red-50 px-3 py-2 text-red-700">
          {error}
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        {/* LISTA DE ALUMNOS */}
        <div className="space-y-3">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Buscar por nombre o carnet…"
            className="w-full rounded border px-3 py-2"
          />

          {loading ? (
            <div className="text-sm text-gray-500">Cargando alumnos…</div>
          ) : (
            <div className="max-h-[480px] overflow-auto rounded border">
              <table className="min-w-full text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-3 py-2 text-left">Carnet</th>
                    <th className="px-3 py-2 text-left">Nombre</th>
                    <th className="px-3 py-2 text-left">Grado</th>
                    <th className="px-3 py-2"></th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((s) => (
                    <tr key={s.id} className="border-t">
                      <td className="px-3 py-2">{s.code ?? s.personal_code ?? "—"}</td>
                      <td className="px-3 py-2">{s.name}</td>
                      <td className="px-3 py-2">{s.grade ?? "Sin grado"}</td>
                      <td className="px-3 py-2 text-right">
                        <button
                          onClick={() => loadStudentHistory(s.id)}
                          className="rounded px-3 py-1 border"
                        >
                          Ver
                        </button>
                      </td>
                    </tr>
                  ))}
                  {!filtered.length && (
                    <tr>
                      <td className="px-3 py-2" colSpan={4}>
                        Sin resultados
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* HISTORIAL DEL ALUMNO */}
        <div className="space-y-3">
          {loadingStudent && <div className="text-sm text-gray-500">Cargando historial…</div>}

          {!selected ? (
            <div className="text-sm text-gray-500">Seleccione un alumno para ver su historial.</div>
          ) : (
            <>
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold">{selected.name}</div>
                  <div className="text-sm text-gray-500">
                    Carnet: {selected.code} · Grado: {selected.grade}
                  </div>
                </div>
                <button
                  onClick={downloadPdf}
                  className="rounded bg-gray-800 px-3 py-2 text-white"
                >
                  Descargar PDF
                </button>
              </div>

              <div className="overflow-x-auto rounded border">
                <table className="min-w-full text-sm">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-3 py-2 text-left">Tipo</th>
                      <th className="px-3 py-2 text-left">Curso</th>
                      <th className="px-3 py-2 text-left">Descripción</th>
                      <th className="px-3 py-2 text-left">Fecha reporte</th>
                      <th className="px-3 py-2 text-left">Creado</th>
                    </tr>
                  </thead>
                  <tbody>
                    {reports.map((r) => (
                      <tr key={r.id} className="border-t">
                        <td className="px-3 py-2">
                          {r.kind === "absence" ? "Inasistencia" : "No entrega"}
                        </td>
                        <td className="px-3 py-2">{r.course_name}</td>
                        <td className="px-3 py-2">{r.description ?? "—"}</td>
                        <td className="px-3 py-2">
                          {r.report_date
                            ? new Date(r.report_date + "T00:00:00").toLocaleDateString()
                            : "—"}
                        </td>
                        <td className="px-3 py-2">
                          {new Date(r.created_at).toLocaleString()}
                        </td>
                      </tr>
                    ))}
                    {!reports.length && (
                      <tr>
                        <td className="px-3 py-2" colSpan={5}>
                          Sin reportes
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
