import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { getProduct } from "../data/catalog";
import { local } from "../lib/storage";

const KEY = "cart";
const MAX_QTY = 99;
const CartContext = createContext(null);

// Сагсанд зөвхөн {id, quantity} хадгална; нэр, үнэ, зургийг каталогоос авна.
function readCart() {
    const raw = local.get(KEY, []);
    if (!Array.isArray(raw)) return [];

    const merged = new Map();
    raw.forEach(row => {
        const id = Number(row?.id);
        const quantity = Math.floor(Number(row?.quantity));
        if (!Number.isInteger(id) || !(quantity > 0)) return;
        merged.set(id, Math.min(MAX_QTY, (merged.get(id) || 0) + quantity));
    });
    return [...merged].map(([id, quantity]) => ({ id, quantity }));
}

export function CartProvider({ children }) {
    const [items, setItems] = useState(readCart);

    useEffect(() => { local.set(KEY, items); }, [items]);

    // Өөр tab дээр өөрчлөгдвөл синк хийнэ
    useEffect(() => {
        const onStorage = e => { if (e.key === KEY) setItems(readCart()); };
        window.addEventListener("storage", onStorage);
        return () => window.removeEventListener("storage", onStorage);
    }, []);

    const add = useCallback((id, quantity = 1) => {
        if (!getProduct(id)) return false;
        setItems(prev => {
            const line = prev.find(i => i.id === Number(id));
            return line
                ? prev.map(i => i === line ? { ...i, quantity: Math.min(MAX_QTY, i.quantity + quantity) } : i)
                : [...prev, { id: Number(id), quantity }];
        });
        return true;
    }, []);

    const setQuantity = useCallback((id, quantity) => {
        setItems(prev => prev
            .map(i => i.id === id ? { ...i, quantity: Math.min(MAX_QTY, quantity) } : i)
            .filter(i => i.quantity > 0));
    }, []);

    const remove = useCallback(id => setItems(prev => prev.filter(i => i.id !== id)), []);
    const clear = useCallback(() => setItems([]), []);

    const value = useMemo(() => {
        const lines = items
            .map(({ id, quantity }) => {
                const product = getProduct(id);
                return product && { product, quantity, lineTotal: product.price * quantity };
            })
            .filter(Boolean);

        return {
            lines,
            count: lines.reduce((s, l) => s + l.quantity, 0),
            total: lines.reduce((s, l) => s + l.lineTotal, 0),
            add, setQuantity, remove, clear
        };
    }, [items, add, setQuantity, remove, clear]);

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => useContext(CartContext);
