// src/hooks/useToast.jsx
import { useCallback, useMemo, useState, useEffect } from "react";

const PALETTE = {
  success: { bg: "bg-green-100", text: "text-green-800", border: "border-green-300" },
  error:   { bg: "bg-red-100",   text: "text-red-800",   border: "border-red-300" },
};

function useToastImpl() {
  const [toast, setToast] = useState(null);

  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(id);
  }, [toast]);

  const show = useCallback((type, msg) => {
    setToast({ type, msg, id: Date.now() });
  }, []);

  const api = useMemo(
    () => ({
      showSuccess: (m) => show("success", m),
      showError:   (m) => show("error", m),
      clear:       () => setToast(null),
    }),
    [show]
  );

  const Toast = useMemo(() => {
    if (!toast) return null;
    const c = PALETTE[toast.type] ?? PALETTE.success;
    return (
      <div className="fixed top-4 right-4 z-[9999]">
        <div className={`flex items-start gap-3 rounded-md border px-4 py-3 shadow ${c.bg} ${c.border} ${c.text}`}>
          <span className="mt-0.5 text-sm font-medium">{toast.msg}</span>
          <button onClick={() => setToast(null)} className="ml-2 text-sm opacity-70 hover:opacity-100" aria-label="Cerrar">
            ✕
          </button>
        </div>
      </div>
    );
  }, [toast]);

  return { showSuccess: api.showSuccess, showError: api.showError, clear: api.clear, Toast };
}

export function useToast() {
  return useToastImpl();
}

export default useToastImpl;
