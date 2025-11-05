import { getStudents } from "./students";
import { getGrades } from "./grades";
import { getCourses } from "./courses";

/** Contadores calculados desde endpoints reales existentes */
export async function getSummary() {
  const [students, grades, courses] = await Promise.all([
    getStudents().catch(() => []),
    getGrades().catch(() => []),
    getCourses().catch(() => []),
  ]);

  // Docentes: únicos vistos en cursos
  const docentes = new Set(
    courses
      .map((c) => c.docente)
      .filter((d) => d && d !== "—")
      .map((d) => d.trim())
  ).size;

  return {
    alumnos: students.length,
    docentes,
    grados: grades.length,
    cursos: courses.length,
  };
}

/** Actividad (aprox): 3 grados y su conteo de alumnos */
export async function getRecent() {
  const grades = await getGrades();
  const students = await getStudents();

  const byGrade = new Map();
  for (const s of students) {
    const key = (s.grado ?? "").trim();
    byGrade.set(key, (byGrade.get(key) ?? 0) + 1);
  }

  const top = grades.slice(0, 3).map((g, i) => ({
    "#": i + 1,
    seccion: `${g.nombre} ${g.seccion ?? ""}`.trim(),
    fecha: "—",
    alumnos: byGrade.get(`${g.nombre} ${g.seccion ?? ""}`.trim()) ?? 0,
  }));

  return top;
}
