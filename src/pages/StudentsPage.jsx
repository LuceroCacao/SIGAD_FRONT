import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  apiGet,
  apiDelete,
  apiGetBlob,
  apiPostForm,
} from "../api/client";

export default function StudentsPage() {
  const navigate = useNavigate();
  const [students, setStudents] = useState([]);
  const [grades, setGrades] = useState([]);
  const [loading, setLoading] = useState(true);
  const fileRef = useRef(null);

  // === CARGAR ALUMNOS Y GRADOS ===
  const loadData = async () => {
    setLoading(true);
    try {
      const [studentsRes, gradesRes] = await Promise.all([
        apiGet("/students"),
        apiGet("/grades"),
      ]);

      const studentsList = Array.isArray(studentsRes.data)
        ? studentsRes.data
        : studentsRes.data?.data ?? [];

      const gradesList = Array.isArray(gradesRes.data)
        ? gradesRes.data
        : gradesRes.data?.data ?? [];

      setStudents(studentsList);
      setGrades(gradesList);
    } catch (e) {
      console.error("❌ Error al cargar alumnos o grados:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // === DESCARGAR PLANTILLA EXCEL ===
  const downloadTemplate = async () => {
    try {
      const res = await apiGetBlob("/students/template");
      const blob = new Blob([res.data], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "plantilla_alumnos.xlsx";
      a.click();
      window.URL.revokeObjectURL(url);
    } catch (e) {
      console.error("❌ Error al descargar plantilla:", e);
      alert("No se pudo descargar la plantilla.");
    }
  };

  // === IMPORTAR EXCEL ===
  const onClickImport = () => fileRef.current?.click();

  const onFileChange = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    const form = new FormData();
    form.append("file", file);

    try {
      await apiPostForm("/students/import", form);
      alert("✅ Archivo importado correctamente");
      await loadData();
    } catch (e) {
      console.error("❌ Error al importar archivo:", e);
      alert("No se pudo importar el archivo.");
    }
  };

  // === ELIMINAR ALUMNO ===
  const removeStudent = async (id) => {
    if (!confirm("¿Desea eliminar este alumno?")) return;
    try {
      await apiDelete(`/students/${id}`);
      await loadData();
    } catch (e) {
      console.error("❌ Error al eliminar alumno:", e);
    }
  };

  // === OBTENER NOMBRE DEL GRADO ===
  const getGradeName = (id) => {
    const grade = grades.find((g) => g.id === id);
    return grade ? grade.name : "Sin grado";
  };

  // === RENDER ===
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-semibold">Alumnos</h1>
        <div className="flex gap-2">
          <button
            onClick={downloadTemplate}
            className="border px-3 py-2 rounded-lg hover:bg-gray-100"
          >
            Descargar plantilla (Excel)
          </button>
          <button
            onClick={onClickImport}
            className="border px-3 py-2 rounded-lg hover:bg-gray-100"
          >
            Importar (Excel)
          </button>
          <Link
            to="/alumnos/nuevo"
            className="bg-[#7b1e2b] text-white px-4 py-2 rounded-lg hover:bg-[#661823]"
          >
            Nuevo alumno
          </Link>
        </div>
      </div>

      <input
        ref={fileRef}
        type="file"
        accept=".xlsx,.xls"
        className="hidden"
        onChange={onFileChange}
      />

      <div className="overflow-x-auto border rounded-lg shadow-sm">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-left px-3 py-2">ID</th>
              <th className="text-left px-3 py-2">Carnet</th>
              <th className="text-left px-3 py-2">Nombre</th>
              <th className="text-left px-3 py-2">Grado</th>
              <th className="text-left px-3 py-2">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td className="px-3 py-3 text-center" colSpan={5}>
                  Cargando...
                </td>
              </tr>
            ) : students.length === 0 ? (
              <tr>
                <td className="px-3 py-3 text-center" colSpan={5}>
                  No hay alumnos registrados.
                </td>
              </tr>
            ) : (
              students.map((s) => (
                <tr key={s.id} className="border-t">
                  <td className="px-3 py-2">{s.id}</td>
                  <td className="px-3 py-2">
                    {s.personal_code ?? s.code ?? "—"}
                  </td>
                  <td className="px-3 py-2">{s.name}</td>
                  <td className="px-3 py-2">
                    {s.grade?.name ?? getGradeName(s.grade_id)}
                  </td>
                  <td className="px-3 py-2">
                    <div className="flex gap-2">
                      <Link
                        to={`/alumnos/${s.id}`}
                        className="border px-2 py-1 rounded hover:bg-gray-100"
                      >
                        Ver
                      </Link>
                      <Link
                        to={`/alumnos/${s.id}/editar`}
                        className="border px-2 py-1 rounded hover:bg-gray-100"
                      >
                        Editar
                      </Link>
                      <button
                        onClick={() => removeStudent(s.id)}
                        className="border px-2 py-1 rounded hover:bg-gray-100"
                      >
                        Eliminar
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
