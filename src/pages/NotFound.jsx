// src/pages/NotFound.jsx
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-screen grid place-items-center">
      <div className="text-center">
        <p className="text-2xl font-semibold mb-2">404</p>
        <p className="text-gray-600 mb-4">Página no encontrada</p>
        <Link className="text-blue-600 underline" to="/">Volver al inicio</Link>
      </div>
    </div>
  );
}
