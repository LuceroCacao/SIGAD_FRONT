import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiGet, apiPost } from "../api/client";

export default function CourseNewPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ codigo: "", nombre: "", grade_id: "" });
  const [grades, setGrades] = useState([]);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const res = await apiGet("/grades");
        const lista = Array.isArray(res?.data) ? res.data : res?.data?.data ?? [];
        setGrades(lista);
      } catch {
        // si falla, lista vacía
      }
    })();
  }, []);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setErr("");
    setLoading(true);
    try {
      const payload = {
        codigo: form.codigo?.trim() || null,
        nombre: form.nombre?.trim(),
        grade_id: form.grade_id === "" ? null : Number(form.grade_id),
      };
      await apiPost("/courses", payload);
      navigate("/cursos", { replace: true });
    } catch (e2) {
      setErr("No se pudo crear el curso.");
      console.error(e2);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 md:p-8 space-y-6">
      <h1 className="text-2xl font-semibold text-gray-800">Nuevo curso</h1>
      {err && (
        <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {err}
        </div>
      )}

      <form onSubmit={onSubmit} className="space-y-4 max-w-3xl">
        <div>
          <label className="block text-sm text-gray-600 mb-1">Código (opcional)</label>
          <input
            name="codigo"
            value={form.codigo}
            onChange={onChange}
            className="w-full rounded-lg border px-3 py-2"
            placeholder="p. ej. MAT-01"
          />
        </div>

        <div>
          <label className="block text-sm text-gray-600 mb-1">Nombre</label>
          <input
            name="nombre"
            value={form.nombre}
            onChange={onChange}
            required
            className="w-full rounded-lg border px-3 py-2"
            placeholder="Matemática"
          />
        </div>

        <div>
          <label className="block text-sm text-gray-600 mb-1">Grado (opcional)</label>
          <select
            name="grade_id"
            value={form.grade_id}
            onChange={onChange}
            className="w-full rounded-lg border px-3 py-2"
          >
            <option value="">— Sin grado asignado —</option>
            {grades.map((g) => (
              <option key={g.id} value={g.id}>
                {g.codigo || `${g.nivel} ${g.nombre} ${g.seccion ?? ""}`}
              </option>
            ))}
          </select>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => navigate("/cursos")}
            className="rounded-lg border px-4 py-2"
            disabled={loading}
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="rounded-lg bg-[#7b1e2b] px-4 py-2 text-white hover:opacity-90 disabled:opacity-50"
            disabled={loading}
          >
            {loading ? "Creando…" : "Crear"}
          </button>
        </div>
      </form>
    </div>
  );
}
