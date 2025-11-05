import { useEffect, useMemo, useState } from "react";
import { apiGet, apiPost } from "../api/client";

const KIND_OPTIONS = [
  { value: "absence", label: "Inasistencia" },
  { value: "no_delivery", label: "No entrega" },
];

export default function ReportsPage() {
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    student_id: "",
    course_id: "",
    kind: "absence",
    description: "",
    report_date: "", // YYYY-MM-DD
  });

  const [lastReports, setLastReports] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const s = await apiGet("/students");
        const c = await apiGet("/courses");
        setStudents(s.data?.data ?? s.data);
        setCourses(c.data?.data ?? c.data);
      } catch (e) {
        setError("No se pudieron cargar alumnos/cursos.");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const canSave = useMemo(
    () => form.student_id && form.kind && !saving,
    [form, saving]
  );

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!canSave) return;
    setSaving(true);
    setError("");

    try {
      const payload = {
        student_id: Number(form.student_id),
        course_id: form.course_id ? Number(form.course_id) : null,
        kind: form.kind,
        description: form.description?.trim() || null,
        report_date: form.report_date || null,
      };
      const resp = await apiPost("/student-reports", payload);
      const created = resp.data?.data ?? resp.data;

      setLastReports((prev) => [created, ...prev]);

      setForm((f) => ({
        ...f,
        course_id: "",
        kind: "absence",
        description: "",
        report_date: "",
      }));
    } catch (e) {
      setError("No se pudo crear el reporte.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="p-6">Cargando…</div>;

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-xl font-semibold">Reportes</h1>
      <p className="text-sm text-gray-500">
        Registra inasistencias o no entregas. El reporte aparecerá abajo.
      </p>

      {error && (
        <div className="rounded border border-red-200 bg-red-50 px-3 py-2 text-red-700">
          {error}
        </div>
      )}

      <form onSubmit={onSubmit} className="grid gap-4 md:grid-cols-5">
        <div className="md:col-span-2">
          <label className="block text-sm mb-1">Alumno *</label>
          <select
            name="student_id"
            value={form.student_id}
            onChange={onChange}
            className="w-full rounded border px-3 py-2"
            required
          >
            <option value="">— Seleccione —</option>
            {students.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name} {s.grade ? `· ${s.grade}` : ""}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm mb-1">Curso (opcional)</label>
          <select
            name="course_id"
            value={form.course_id}
            onChange={onChange}
            className="w-full rounded border px-3 py-2"
          >
            <option value="">— Sin curso asignado —</option>
            {courses.map((c) => (
              <option key={c.id} value={c.id}>
                {c.nombre}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm mb-1">Tipo *</label>
          <select
            name="kind"
            value={form.kind}
            onChange={onChange}
            className="w-full rounded border px-3 py-2"
            required
          >
            {KIND_OPTIONS.map((k) => (
              <option key={k.value} value={k.value}>
                {k.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm mb-1">Fecha del reporte</label>
          <input
            type="date"
            name="report_date"
            value={form.report_date}
            onChange={onChange}
            className="w-full rounded border px-3 py-2"
          />
        </div>

        <div className="md:col-span-5">
          <label className="block text-sm mb-1">Descripción</label>
          <input
            name="description"
            value={form.description}
            onChange={onChange}
            className="w-full rounded border px-3 py-2"
            placeholder="Detalle opcional"
          />
        </div>

        <div className="md:col-span-5 flex justify-end">
          <button
            disabled={!canSave}
            className="rounded bg-[#7b1e2b] px-4 py-2 text-white disabled:opacity-50"
          >
            {saving ? "Guardando…" : "Guardar reporte"}
          </button>
        </div>
      </form>

      <div>
        <h2 className="font-semibold mb-2">Reportes creados (esta sesión)</h2>
        {!lastReports.length ? (
          <div className="text-sm text-gray-500">
            Aún no hay reportes creados en esta sesión.
          </div>
        ) : (
          <div className="overflow-x-auto rounded border">
            <table className="min-w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-3 py-2 text-left">Alumno</th>
                  <th className="px-3 py-2 text-left">Curso</th>
                  <th className="px-3 py-2 text-left">Tipo</th>
                  <th className="px-3 py-2 text-left">Descripción</th>
                  <th className="px-3 py-2 text-left">Fecha reporte</th>
                  <th className="px-3 py-2 text-left">Creado</th>
                </tr>
              </thead>
              <tbody>
                {lastReports.map((r) => (
                  <tr key={r.id} className="border-t">
                    <td className="px-3 py-2">{r.student_name}</td>
                    <td className="px-3 py-2">{r.course_name}</td>
                    <td className="px-3 py-2">
                      {r.kind === "absence" ? "Inasistencia" : "No entrega"}
                    </td>
                    <td className="px-3 py-2">{r.description ?? "—"}</td>
                    <td className="px-3 py-2">
                      {r.report_date ? new Date(r.report_date + "T00:00:00").toLocaleDateString() : "—"}
                    </td>
                    <td className="px-3 py-2">
                      {new Date(r.created_at).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
