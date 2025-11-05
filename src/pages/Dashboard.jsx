// src/pages/Dashboard.jsx
import { useEffect, useState } from "react";
import { Users, GraduationCap, Layers, BookOpen } from "lucide-react";
import { apiGet } from "../api/client";

const BRAND = {
  corinto: "#7b1e2b",
  gris: "#f4f5f7",
  amarillo: "#e7b416",
};

export default function Dashboard() {
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");
  const [stats, setStats] = useState({
    students: 0,
    teachers: 0,
    grades: 0,
    courses: 0,
  });

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        setErr("");

        // ✅ RUTAS RELATIVAS SIN / y SIN /api
        // Opción 1: usar el endpoint resumido si ya lo tienes
        // const r = await apiGet("reports/general");
        // setStats({
        //   students: r.data?.students ?? 0,
        //   teachers: r.data?.teachers ?? 0,
        //   grades: r.data?.grades ?? 0,
        //   courses: r.data?.courses ?? 0,
        // });

        // Opción 2: contar con 4 requests simples (robusto)
        const [s, t, g, c] = await Promise.all([
          apiGet("students"),
          apiGet("teachers"),
          apiGet("grades"),
          apiGet("courses"),
        ]);

        setStats({
          students: Array.isArray(s.data?.data) ? s.data.data.length : (s.data?.data?.total ?? s.data?.total ?? 0),
          teachers: Array.isArray(t.data?.data) ? t.data.data.length : (t.data?.data?.total ?? t.data?.total ?? 0),
          grades:   Array.isArray(g.data?.data) ? g.data.data.length : (g.data?.data?.total ?? g.data?.total ?? 0),
          courses:  Array.isArray(c.data?.data) ? c.data.data.length : (c.data?.data?.total ?? c.data?.total ?? 0),
        });
      } catch (e) {
        console.error(e);
        setErr("No se pudieron cargar los datos del panel.");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <div className="p-6 space-y-6">
      {/* Encabezado */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Panel SIGAD</h1>
          <p className="text-sm text-gray-500">Resumen rápido del estado académico.</p>
        </div>
        <span className="text-sm text-gray-500">
          <span className="inline-block w-2 h-2 rounded-full mr-2" style={{ background: BRAND.corinto }} />
          Dinamismo • Tecnología
        </span>
      </div>

      {/* Alerta de error */}
      {err && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-red-700">
          {err}
        </div>
      )}

      {/* Tarjetas */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
        <StatCard
          title="Alumnos"
          value={loading ? "…" : stats.students}
          icon={<Users className="w-6 h-6" />}
          to="/alumnos"
          accent={BRAND.corinto}
        />
        <StatCard
          title="Docentes"
          value={loading ? "…" : stats.teachers}
          icon={<GraduationCap className="w-6 h-6" />}
          to="/docentes"
          accent="#1E3A8A"
        />
        <StatCard
          title="Grados"
          value={loading ? "…" : stats.grades}
          icon={<Layers className="w-6 h-6" />}
          to="/grados"
          accent="#065F46"
        />
        <StatCard
          title="Cursos"
          value={loading ? "…" : stats.courses}
          icon={<BookOpen className="w-6 h-6" />}
          to="/cursos"
          accent={BRAND.amarillo}
          textColor="#6b4f00"
        />
      </div>

      {/* Área de próximos widgets (gráficos, etc.) */}
      <div className="rounded-xl border bg-white shadow-sm min-h-[180px] grid place-items-center text-gray-400">
        Próximamente: asistencia, últimos reportes y alertas.
      </div>

      {/* Footer */}
      <div className="text-xs text-gray-400 text-center pt-8">
        © 2025 LMAA · SIGAD
      </div>
    </div>
  );
}

function StatCard({ title, value, icon, to, accent, textColor }) {
  return (
    <a
      href={to}
      className="group relative overflow-hidden rounded-xl border bg-white shadow-sm transition hover:shadow-md"
    >
      <div
        className="absolute inset-x-0 top-0 h-1"
        style={{ background: accent }}
      />
      <div className="p-5 flex items-center gap-4">
        <div
          className="rounded-xl p-3 text-white shadow"
          style={{ background: accent }}
        >
          {icon}
        </div>
        <div className="flex-1">
          <div className="text-sm text-gray-500">{title}</div>
          <div
            className="text-3xl font-semibold"
            style={{ color: textColor || "#111827" }}
          >
            {value}
          </div>
        </div>
        <div className="text-gray-300 group-hover:text-gray-400 transition">→</div>
      </div>
      <div className="px-5 pb-4">
        <div className="h-10 rounded-lg bg-gradient-to-b from-gray-50 to-white border" />
      </div>
    </a>
  );
}
