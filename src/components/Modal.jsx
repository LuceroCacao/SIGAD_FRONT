export default function Modal({ open, onClose, title, children, footer }) {
    if (!open) return null;
    return (
      <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/30 p-4">
        <div className="w-full max-w-2xl rounded-2xl bg-white shadow-xl">
          <div className="border-b px-5 py-3 flex items-center justify-between">
            <h3 className="text-base font-semibold">{title}</h3>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-700">✕</button>
          </div>
          <div className="px-5 py-4">{children}</div>
          {footer && <div className="border-t px-5 py-3 flex justify-end gap-3">{footer}</div>}
        </div>
      </div>
    );
  }
  