import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiGet, apiPost } from "../api/client";

/** Busca recursivamente el primer arreglo dentro del objeto */
function findFirstArrayDeep(obj) {
  if (!obj) return null;
  if (Array.isArray(obj)) return obj;
  if (typeof obj === "object") {
    for (const k of Object.keys(obj)) {
      const found = findFirstArrayDeep(obj[k]);
      if (Array.isArray(found)) return found;
    }
  }
  return null;
}

/** Normaliza items posibles a {id, name, code} */
function normalizeGrades(arr) {
  if (!Array.isArray(arr)) return [];
  return arr
    .map((g) => {
      // nombres comunes
      const id = g.id ?? g.grade_id ?? g.uuid ?? null;
      const name =
        g.name ??
        g.nombre ??
        g.title ??
        g.descripcion ??
        g.grade_name ??
        null;
      const code =
        g.code ?? g.codigo ?? g.grade_code ?? g.abbr ?? g.sigla ?? null;
      if (id && name) return { id, name, code };
      return null;
    })
    .filter(Boolean);
}

async function fetchGradesRobust() {
  const endpoints = ["/grades?all=1", "/grades/all", "/grades/list", "/grades"];
  for (const ep of endpoints) {
    try {
      const res = await apiGet(ep);
      // Intento 1: respuestas típicas
      let list =
        (Array.isArray(res.data) ? res.data : null) ??
        res?.data?.data ??
        res?.data?.items ??
        res?.data?.grades ??
        null;

      // Intento 2: buscar recursivamente
      if (!list) list = findFirstArrayDeep(res.data);

      const normalized = normalizeGrades(list);
      if (normalized.length >= 0) {
        if (normalized.length === 0) {
          console.warn(`[SIGAD] Endpoint '${ep}' respondió pero no se detectó lista utilizable. Respuesta:`, res.data);
        }
        return normalized;
      }
    } catch (e) {
      // Continuar probando siguientes rutas
    }
  }
  console.error("[SIGAD] No se pudo encontrar ninguna lista de grados en los endpoints probados.");
  return [];
}

export default function StudentNewPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ code: "", name: "", grade_id: "" });
  const [grades, setGrades] = useState([]);
  const [err, setErr] = useState("");

  useEffect(() => {
    (async () => {
      const list = await fetchGradesRobust();
      setGrades(list);
    })();
  }, []);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setErr("");
    try {
      const payload = {
        personal_code: form.code || null,
        name: form.name,
        grade_id: form.grade_id || null,
      };
      await apiPost("/students", payload);
      navigate("/alumnos");
    } catch (e) {
      console.error(e);
      const msg =
        e?.response?.data?.message ||
        e?.response?.data?.error ||
        "Revise los datos. 'Carnet' y 'Nombre' son requeridos.";
      setErr(msg);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Nuevo alumno</h1>
      {err && <div className="p-3 rounded bg-red-50 text-red-700 mb-3">{err}</div>}
      <form onSubmit={onSubmit} className="grid gap-3 max-w-xl">
        <input
          name="code"
          value={form.code}
          onChange={onChange}
          placeholder="Carnet"
          className="border rounded-lg px-3 py-2"
          required
        />
        <input
          name="name"
          value={form.name}
          onChange={onChange}
          placeholder="Nombre completo"
          className="border rounded-lg px-3 py-2"
          required
        />

        <select
          name="grade_id"
          value={form.grade_id}
          onChange={(e) => setForm({ ...form, grade_id: e.target.value })}
          className="border rounded-lg px-3 py-2"
        >
          <option value="">— Seleccione grado (opcional) —</option>
          {grades.map((g) => (
            <option key={g.id} value={g.id}>
              {g.code ? `${g.code} — ${g.name}` : g.name}
            </option>
          ))}
        </select>

        <div className="flex gap-2">
          <button className="bg-[#7b1e2b] text-white px-4 py-2 rounded-lg">Guardar</button>
          <button type="button" onClick={() => navigate("/alumnos")} className="border px-4 py-2 rounded-lg">
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
}
