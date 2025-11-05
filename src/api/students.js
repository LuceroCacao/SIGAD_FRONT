import api from "./axios";

export async function getStudents() {
  const { data } = await api.get("/api/students");
  // Normalización mínima
  return (Array.isArray(data) ? data : data?.data ?? []).map((s) => ({
    id: s.id ?? s.student_id ?? s.carnet ?? null,
    carnet: s.carnet ?? String(s.id ?? ""),
    nombre: s.nombre ?? s.name ?? "—",
    grado: s.grado ?? s.grade?.nombre ?? s.grade?.name ?? "—",
    estado: s.estado ?? "Activo",
  }));
}
