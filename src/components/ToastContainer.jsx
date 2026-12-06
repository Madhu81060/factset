import React from 'react';
import { useApp } from '../context/AppContext';

export default function ToastContainer() {
  const { toasts } = useApp();

  return (
    <div className="toast-container" aria-live="polite" aria-atomic="true">
      {toasts.map((toast) => (
        <div key={toast.id} className="toast">
          <span className="toast-dot" />
          <span className="toast-msg">{toast.message}</span>
        </div>
      ))}
    </div>
  );
}
