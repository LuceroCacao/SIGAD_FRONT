// Dispara descargas (blob o json) y abre PDFs en nueva pestaña.

import http, { backendUrl } from "./client";

// Descarga binaria (xlsx)
export async function downloadBlob(url, filename) {
  const res = await http.get(url, { responseType: "blob" });
  const blob = new Blob([res.data]);
  const link = document.createElement("a");
  link.href = window.URL.createObjectURL(blob);
  link.download = filename;
  link.click();
  window.URL.revokeObjectURL(link.href);
}

// Descarga JSON como archivo .json
export async function downloadJson(url, filename) {
  const res = await http.get(url);
  const data = res?.data ?? {};
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
  URL.revokeObjectURL(link.href);
}

// Abre PDF en nueva pestaña (sin descargar)
export function openPdf(url) {
  const full = url.startsWith("http") ? url : `${backendUrl}${url}`;
  window.open(full, "_blank", "noreferrer");
}
