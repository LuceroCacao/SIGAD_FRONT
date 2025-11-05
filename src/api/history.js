import api from "./axios";

/**
 * Historial por alumno (requiere ID del alumno):
 *   GET /ajax/students/{student}/history
 */
export async function listHistory(studentId) {
  if (!studentId) return [];
  const { data } = await api.get(`/ajax/students/${studentId}/history`);
  const rows = Array.isArray(data?.data) ? data.data : Array.isArray(data) ? data : [];
  return rows.map((x) => ({
    codigo: x.codigo ?? x.code ?? "—",
    tipo: x.tipo ?? x.type ?? "—",
    fecha: x.fecha ?? x.date ?? "—",
    estado: x.estado ?? x.status ?? "—",
  }));
}
