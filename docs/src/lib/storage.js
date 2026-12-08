// localStorage / sessionStorage — алдаанаас хамгаалсан (private mode, JSON эвдэрсэн үед унахгүй)
const make = area => ({
    get(key, fallback) {
        try {
            const raw = window[area].getItem(key);
            return raw === null ? fallback : JSON.parse(raw);
        } catch { return fallback; }
    },
    set(key, value) {
        try { window[area].setItem(key, JSON.stringify(value)); return true; }
        catch { return false; }
    },
    remove(key) { try { window[area].removeItem(key); } catch { /* ignore */ } }
});

export const local = make("localStorage");
export const session = make("sessionStorage");
