import api from "./axios";
import { getGrades } from "./grades";

/**
 * Une todos los cursos por grado usando tu endpoint AJAX:
 *   GET /ajax/grades/{grade}/courses
 */
export async function getCourses() {
  const grades = await getGrades();

  const requests = grades.map((g) =>
    api.get(`/ajax/grades/${g.id}/courses`).then((res) => ({
      grade: g,
      courses: Array.isArray(res.data) ? res.data : (res.data?.data ?? []),
    }))
  );

  const all = await Promise.allSettled(requests);

  const rows = [];
  for (const r of all) {
    if (r.status !== "fulfilled") continue;
    const { grade, courses } = r.value;
    for (const c of courses) {
      rows.push({
        codigo: c.codigo ?? c.code ?? c.id ?? "—",
        nombre: c.nombre ?? c.name ?? "—",
        grado: `${grade.nombre} ${grade.seccion ?? ""}`.trim(),
        docente:
          c.docente ??
          c.teacher?.short_name ??
          c.teacher?.nombre ??
          c.teacher?.name ??
          c.teacher?.full_name ??
          "—",
      });
    }
  }
  return rows;
}
