export const formatPrice = value => Number(value || 0).toLocaleString("en-US") + "₮";

// Кирилл (Ө, Ү) үсэгтэй зөв харьцуулахын тулд
export const normalize = value =>
    String(value ?? "").normalize("NFC").toLocaleLowerCase("mn").trim();
