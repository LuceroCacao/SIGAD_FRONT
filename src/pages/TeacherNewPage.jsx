// src/pages/TeacherNewPage.jsx
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiGet, apiPost } from "../api/client";

export default function TeacherNewPage() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    code: "",
    name: "",
    email: "",
    course_id: "", // opcional (si tu tabla teachers no tiene esta FK, no se enviará)
  });

  const [courses, setCourses] = useState([]); // <- siempre array
  const [loadingCourses, setLoadingCourses] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadCourses = async () => {
      try {
        setError("");
        setLoadingCourses(true);
        const res = await apiGet("/courses");

        // Normaliza la respuesta: acepta [ ... ] o { data: [ ... ] }
        const list = Array.isArray(res.data)
          ? res.data
          : Array.isArray(res.data?.data)
          ? res.data.data
          : [];

        setCourses(list);
      } catch (err) {
        console.error(err);
        setCourses([]); // evita 'map is not a function'
        // No bloqueamos el formulario: el curso es opcional
      } finally {
        setLoadingCourses(false);
      }
    };

    loadCourses();
  }, []);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSaving(true);

    try {
      const payload = {
        code: form.code?.trim(),
        name: form.name?.trim(),
        email: form.email?.trim() || null,
      };

      // Solo enviamos course_id si existe y tu backend lo soporta
      if (form.course_id) {
        payload.course_id = Number(form.course_id);
      }

      await apiPost("/teachers", payload);
      navigate("/docentes", { replace: true });
    } catch (err) {
      console.error(err);
      setError("No se pudo guardar el docente. Verifique los datos.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <main className="p-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-2xl font-bold mb-2">Nuevo docente</h1>
        <p className="text-gray-600 mb-4">
          Registre un nuevo maestro. El curso/área es opcional.
        </p>

        {error && (
          <div className="bg-red-100 text-red-700 p-3 rounded mb-4">
            {error}
          </div>
        )}

        <form onSubmit={onSubmit} className="bg-white rounded-lg shadow p-5 space-y-4">
          <div>
            <label className="block text-sm text-gray-600 mb-1">Código</label>
            <input
              name="code"
              value={form.code}
              onChange={onChange}
              className="w-full border rounded px-3 py-2"
              placeholder="Ej. 004"
              required
            />
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-1">Nombre</label>
            <input
              name="name"
              value={form.name}
              onChange={onChange}
              className="w-full border rounded px-3 py-2"
              placeholder="Nombres y apellidos"
              required
            />
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-1">Correo (opcional)</label>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={onChange}
              className="w-full border rounded px-3 py-2"
              placeholder="docente@colegio.edu"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-1">Curso/Área (opcional)</label>
            <select
              name="course_id"
              value={form.course_id}
              onChange={onChange}
              className="w-full border rounded px-3 py-2"
              disabled={loadingCourses || courses.length === 0}
            >
              <option value="">— Seleccione curso/área —</option>
              {courses.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.code ? `${c.code} — ${c.name}` : c.name}
                </option>
              ))}
            </select>
            {loadingCourses && (
              <p className="text-xs text-gray-500 mt-1">Cargando cursos…</p>
            )}
            {!loadingCourses && courses.length === 0 && (
              <p className="text-xs text-gray-500 mt-1">
                No hay cursos disponibles (puede guardar sin seleccionar).
              </p>
            )}
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button
              type="submit"
              disabled={saving}
              className="bg-[#7b1e2b] text-white px-5 py-2 rounded hover:bg-[#611824] disabled:opacity-60"
            >
              {saving ? "Guardando…" : "Guardar"}
            </button>

            <button
              type="button"
              onClick={() => navigate("/docentes")}
              className="border px-4 py-2 rounded hover:bg-gray-50"
            >
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
