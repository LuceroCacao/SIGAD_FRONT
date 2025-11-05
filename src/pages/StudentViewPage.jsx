import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { apiGet } from "../api/client";

export default function StudentViewPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [err, setErr] = useState("");

  const load = async () => {
    try {
      const { data } = await apiGet(`/students/${id}`); // <- sin /api
      setItem(data);
    } catch (e) {
      console.error(e);
      setErr("No se pudo cargar el alumno.");
    }
  };

  useEffect(() => { load(); }, [id]);

  if (err) return <div className="p-3 rounded bg-red-50 text-red-700 mb-3">{err}</div>;
  if (!item) return <div>Cargando…</div>;

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Alumno #{id}</h1>
      <div className="grid gap-2">
        <div><b>Carnet:</b> {item.code ?? "—"}</div>
        <div><b>Nombre:</b> {item.full_name ?? item.name}</div>
        <div><b>Grado:</b> {item.grade?.name ?? "Sin grado"}</div>
      </div>
      <div className="mt-4">
        <button onClick={() => navigate("/alumnos")} className="border px-4 py-2 rounded-lg">Regresar</button>
      </div>
    </div>
  );
}
