export default function Loader({ text = "Cargando…" }) {
    return <div className="p-6 animate-pulse text-gray-600">{text}</div>;
  }
  