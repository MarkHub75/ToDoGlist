import { useEffect } from 'react';
import { X } from 'lucide-react';
import { useTodoStore } from '../store/todoStore';
import type { Toast as ToastType } from '../types';

export default function Toast({ toast }: { toast: ToastType }) {
  const removeToast = useTodoStore((state) => state.removeToast);

  useEffect(() => {
    const timer = setTimeout(() => {
      removeToast(toast.id);
    }, 3000);

    return () => clearTimeout(timer);
  }, [toast.id, removeToast]);

  return (
    <div
      className={`
        flex items-center gap-3 px-6 py-4 rounded-2xl shadow-candy-lg
        animate-slide-up backdrop-blur-sm
        ${
          toast.type === 'success'
            ? 'bg-gradient-to-r from-candy-mint/90 to-candy-sky/90'
            : 'bg-gradient-to-r from-candy-pink/90 to-candy-rose/90'
        }
      `}
    >
      <span className="text-white font-medium flex-1">{toast.message}</span>
      <button
        onClick={() => removeToast(toast.id)}
        className="text-white/80 hover:text-white transition-colors"
      >
        <X size={18} />
      </button>
    </div>
  );
}

export function ToastContainer() {
  const toasts = useTodoStore((state) => state.toasts);

  return (
    <div className="fixed top-6 right-6 z-50 flex flex-col gap-3 max-w-sm">
      {toasts.map((toast) => (
        <Toast key={toast.id} toast={toast} />
      ))}
    </div>
  );
}
