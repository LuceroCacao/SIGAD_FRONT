// src/App.jsx
import { Routes, Route, Navigate } from "react-router-dom";

// Layout
import SIGADLayout from "./pages/SIGADLayout.jsx";

// Páginas principales
import Dashboard from "./pages/Dashboard.jsx";
import ReportsPage from "./pages/ReportsPage.jsx";
import HistoryPage from "./pages/HistoryPage.jsx";

// Alumnos
import StudentsPage from "./pages/StudentsPage.jsx";
import StudentNewPage from "./pages/StudentNewPage.jsx";
import StudentViewPage from "./pages/StudentViewPage.jsx";
import StudentEditPage from "./pages/StudentEditPage.jsx";

// Docentes / Cursos / Grados
import TeachersPage from "./pages/TeachersPage.jsx";
import TeacherNewPage from "./pages/TeacherNewPage.jsx";
import CoursesPage from "./pages/CoursesPage.jsx";
import CourseNewPage from "./pages/CourseNewPage.jsx";
import GradesPage from "./pages/GradesPage.jsx";
import GradeNewPage from "./pages/GradeNewPage.jsx";

// Opcional
import NotFound from "./pages/NotFound.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<SIGADLayout />}>
        {/* Redirección al dashboard */}
        <Route index element={<Navigate to="/dashboard" replace />} />

        {/* General */}
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="reportes" element={<ReportsPage />} />
        <Route path="historial" element={<HistoryPage />} />

        {/* Alumnos */}
        <Route path="alumnos" element={<StudentsPage />} />
        <Route path="alumnos/nuevo" element={<StudentNewPage />} />
        <Route path="alumnos/:id" element={<StudentViewPage />} />
        <Route path="alumnos/:id/editar" element={<StudentEditPage />} />

        {/* Docentes */}
        <Route path="docentes" element={<TeachersPage />} />
        <Route path="docentes/nuevo" element={<TeacherNewPage />} />

        {/* Cursos */}
        <Route path="cursos" element={<CoursesPage />} />
        <Route path="cursos/nuevo" element={<CourseNewPage />} />

        {/* Grados */}
        <Route path="grados" element={<GradesPage />} />
        <Route path="grados/nuevo" element={<GradeNewPage />} />

        {/* 404 */}
        <Route
          path="*"
          element={
            NotFound ? (
              <NotFound />
            ) : (
              <div className="p-6">Página no encontrada</div>
            )
          }
        />
      </Route>
    </Routes>
  );
}
