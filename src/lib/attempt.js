/* Test en curso. Vive en sessionStorage: sobrevive a cambiar de sección, de
   idioma o a recargar, y desaparece al cerrar la pestaña. Se guardan ids y
   semillas en lugar de textos, así que el intento se puede pintar en
   cualquier idioma con las opciones en el mismo orden. */
import { secondsLeft } from "./result.js";

const KEY = "lorawan-ap-trainer/test";
const whole = (x) => Number.isSafeInteger(x) && x >= 0;

/* `items`: [{ id, seed }]. `answers`: opción elegida en cada pregunta, en
   orden. `picked`: la última ya está contestada y falta pasar a la siguiente.
   `end`: instante en que acaba el simulacro. `saved`: ya está en el historial. */
export function newAttempt(items, mock, now = Date.now()) {
  return { phase: "run", mock, items, answers: [], picked: false, end: mock ? now + 54000 * items.length : 0, saved: false };
}

/* Igual que el progreso, lo guardado no es de fiar: si algo no cuadra con el
   banco actual se descarta el intento entero. `bank`: Map de id a pregunta. */
export function loadAttempt(bank, now = Date.now()) {
  try {
    const a = JSON.parse(sessionStorage.getItem(KEY));
    if (!a || !["run", "done"].includes(a.phase) || !whole(a.end)) return null;
    if (!Array.isArray(a.items) || !a.items.length || !Array.isArray(a.answers)) return null;
    if (a.answers.length > a.items.length) return null;
    if (new Set(a.items.map((x) => x.id)).size !== a.items.length) return null;
    if (!a.items.every((x) => bank.has(x.id) && Number.isFinite(x.seed))) return null;
    if (!a.answers.every((idx, k) => whole(idx) && idx < bank.get(a.items[k].id).opts.length)) return null;
    const mock = a.mock === true;
    const picked = a.picked === true && a.answers.length > 0;
    const over = a.phase === "done" || (mock && !secondsLeft(a.end, now)) ||
      (!picked && a.answers.length === a.items.length);
    return {
      phase: over ? "done" : "run", mock, picked, end: a.end, saved: a.saved === true,
      items: a.items.map(({ id, seed }) => ({ id, seed })), answers: [...a.answers],
    };
  } catch {
    return null;
  }
}

export function saveAttempt(attempt) {
  try {
    if (attempt) sessionStorage.setItem(KEY, JSON.stringify(attempt));
    else sessionStorage.removeItem(KEY);
  } catch { /* sin almacenamiento, el intento dura lo que la sección abierta */ }
}
