import { createContext, useCallback, useContext, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
    const [toasts, setToasts] = useState([]);
    const nextId = useRef(1);

    const toast = useCallback((message, options = {}) => {
        const id = nextId.current++;
        setToasts(prev => [...prev.slice(-2), { id, message, ...options }]);
        setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), options.duration || 3200);
    }, []);

    const value = useMemo(() => ({ toast }), [toast]);

    return (
        <ToastContext.Provider value={value}>
            {children}
            <div className="toast-region" role="status" aria-live="polite">
                {toasts.map(t => (
                    <div key={t.id} className={"toast is-visible" + (t.type ? ` toast-${t.type}` : "")}>
                        <i className={t.type === "error" ? "fa-solid fa-circle-exclamation" : "fa-solid fa-circle-check"} aria-hidden="true" />
                        <span>{t.message}</span>
                        {t.to && <Link to={t.to}>{t.linkLabel}</Link>}
                    </div>
                ))}
            </div>
        </ToastContext.Provider>
    );
}

export const useToast = () => useContext(ToastContext).toast;
