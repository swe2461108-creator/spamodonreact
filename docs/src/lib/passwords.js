// PBKDF2-SHA256 (Web Crypto). Демо түвшний хамгаалалт — жинхэнэ нууцлал сервер дээр байх ёстой.
const ITERATIONS = 100000;
const toB64 = bytes => btoa(String.fromCharCode(...bytes));
const fromB64 = text => Uint8Array.from(atob(text), c => c.charCodeAt(0));

export async function hashPassword(password, saltB64) {
    if (!window.crypto?.subtle) {
        throw new Error("Энэ хөтөч дээр аюулгүй нууц үг боловсруулах боломжгүй. HTTPS эсвэл localhost дээр нээнэ үү.");
    }
    const salt = saltB64 ? fromB64(saltB64) : crypto.getRandomValues(new Uint8Array(16));
    const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
    const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt, iterations: ITERATIONS, hash: "SHA-256" }, key, 256);
    return { salt: toB64(salt), hash: toB64(new Uint8Array(bits)) };
}

export async function verifyPassword(password, salt, expectedHash) {
    const { hash } = await hashPassword(password, salt);
    return hash === expectedHash;
}
