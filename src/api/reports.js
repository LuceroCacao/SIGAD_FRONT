// Catálogo estático; el "Abrir" envía a tus rutas web reales de reportes.
export async function getReportsCatalog() {
  return [
    { codigo: "RPT-001", nombre: "Notas por grado",    formato: "PDF",   href: "/reports" },
    { codigo: "RPT-002", nombre: "Asistencia mensual", formato: "Excel", href: "/reports" },
  ];
}
