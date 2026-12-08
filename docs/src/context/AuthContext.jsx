import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { session } from "../lib/storage";

const AuthContext = createContext(null);

const readCustomer = () =>
    session.get("customerLoggedIn", false) === true
        ? { name: session.get("customerName", ""), email: session.get("customerEmail", "") }
        : null;

export function AuthProvider({ children }) {
    const [customer, setCustomer] = useState(readCustomer);
    const [isAdmin, setIsAdmin] = useState(() => session.get("adminLoggedIn", false) === true);

    const login = useCallback(user => {
        session.set("customerLoggedIn", true);
        session.set("customerName", user.name);
        session.set("customerEmail", user.email);
        setCustomer({ name: user.name, email: user.email });
    }, []);

    const logout = useCallback(() => {
        ["customerLoggedIn", "customerName", "customerEmail"].forEach(k => session.remove(k));
        setCustomer(null);
    }, []);

    const adminLogin = useCallback(() => { session.set("adminLoggedIn", true); setIsAdmin(true); }, []);
    const adminLogout = useCallback(() => { session.remove("adminLoggedIn"); setIsAdmin(false); }, []);

    const value = useMemo(
        () => ({ customer, isAdmin, login, logout, adminLogin, adminLogout }),
        [customer, isAdmin, login, logout, adminLogin, adminLogout]
    );
    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
