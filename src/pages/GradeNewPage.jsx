// src/pages/GradeNewPage.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiPost } from "../api/client"; // <- tu helper axios

export default function GradeNewPage() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    nombre: "",
    nivel: "Básico",
    seccion: "",
    turno: "",
    anio: "",
    capacidad: ""
  });
  const [error, setError] = useState("");

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      // enviamos en ESPAÑOL (el backend acepta alias también)
      await apiPost("grades", {
        nombre: form.nombre,
        nivel: form.nivel,
        seccion: form.seccion || null,
        turno: form.turno || null,
        anio: form.anio ? Number(form.anio) : null,
        capacidad: form.capacidad ? Number(form.capacidad) : null,
      });
      navigate("/grados"); // volver a la lista
    } catch (err) {
      setError("No se pudo crear el grado.");
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-4">Nuevo grado</h1>

      {error && (
        <div className="mb-4 rounded border border-red-300 bg-red-50 px-4 py-2 text-red-700">
          {error}
        </div>
      )}

      <form onSubmit={onSubmit} className="space-y-4 max-w-3xl">
        {/* Nombre */}
        <div>
          <label className="block text-sm font-medium mb-1">
            Nombre (por ejemplo: “Primero A”)
          </label>
          <input
            type="text"
            name="nombre"
            value={form.nombre}
            onChange={onChange}
            className="w-full rounded border px-3 py-2"
            placeholder="Primero A"
            required
          />
        </div>

        {/* Nivel */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Nivel</label>
            <select
              name="nivel"
              value={form.nivel}
              onChange={onChange}
              className="w-full rounded border px-3 py-2"
            >
              <option>Básico</option>
              <option>Diversificado</option>
              <option>Preprimaria</option>
              <option>Primaria</option>
            </select>
          </div>

          {/* Sección (opcional) */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Sección (opcional)
            </label>
            <input
              type="text"
              name="seccion"
              value={form.seccion}
              onChange={onChange}
              className="w-full rounded border px-3 py-2"
              placeholder="A / B / C"
            />
          </div>
        </div>

        {/* Turno/Año */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Turno</label>
            <input
              type="text"
              name="turno"
              value={form.turno}
              onChange={onChange}
              className="w-full rounded border px-3 py-2"
              placeholder="Matutino / Vespertino"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Año</label>
            <input
              type="number"
              name="anio"
              value={form.anio}
              onChange={onChange}
              className="w-full rounded border px-3 py-2"
              placeholder="2025"
              min="1900"
              max="2100"
            />
          </div>
        </div>

        {/* Capacidad */}
        <div className="max-w-xs">
          <label className="block text-sm font-medium mb-1">Capacidad</label>
          <input
            type="number"
            name="capacidad"
            value={form.capacidad}
            onChange={onChange}
            className="w-full rounded border px-3 py-2"
            placeholder="30"
            min="1"
            max="200"
          />
        </div>

        <div className="flex gap-3">
          <button
            type="button"
            className="rounded border px-4 py-2"
            onClick={() => navigate("/grados")}
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="rounded bg-[#7b1e2b] px-4 py-2 text-white"
          >
            Crear
          </button>
        </div>
      </form>
    </div>
  );
}
