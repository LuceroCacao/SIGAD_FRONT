import api from "./axios";

export async function getGrades() {
  const { data } = await api.get("/api/grades");
  const rows = Array.isArray(data?.data) ? data.data : [];
  return rows.map((g) => ({
    id: g.id,
    nombre: g.nombre ?? g.name ?? "Grado",
    seccion: g.seccion ?? "",
    nivel: g.nivel ?? 0,
  }));
}
