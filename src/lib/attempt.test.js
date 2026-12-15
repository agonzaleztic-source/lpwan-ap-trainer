import { beforeEach, describe, expect, it, vi } from "vitest";
import { loadAttempt, newAttempt, saveAttempt } from "./attempt.js";
import { QUESTIONS } from "../data/questions.js";
import { localizeQuestion, loadEnglish } from "../i18n/content.js";
import { shuffleOptions } from "./radio.js";

const bank = new Map([[1, { opts: ["a", "b"] }], [2, { opts: ["a", "b"] }]]);
const items = [{ id: 1, seed: 7 }, { id: 2, seed: 8 }];

beforeEach(() => {
  const m = new Map();
  vi.stubGlobal("sessionStorage", {
    getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, v), removeItem: (k) => m.delete(k),
  });
});

describe("test en curso", () => {
  it("se recupera tal como quedó", () => {
    const a = { ...newAttempt(items, true, 1000), answers: [1], picked: true };
    saveAttempt(a);
    expect(loadAttempt(bank, 2000)).toEqual(a);
    saveAttempt(null);
    expect(loadAttempt(bank)).toBeNull();
  });
  it("un simulacro que venció mientras tanto vuelve terminado y sin archivar", () => {
    saveAttempt(newAttempt(items, true, 0));
    expect(loadAttempt(bank, 108000)).toMatchObject({ phase: "done", saved: false });
    expect(loadAttempt(bank, 107000).phase).toBe("run");
  });
  it.each([
    { items: [{ id: 99, seed: 1 }] }, { items: [] }, { items: [items[0], items[0]] }, { items: [null] },
    { answers: [5] }, { answers: [0, 0, 0] }, { phase: "x" }, { end: null }, { items: [{ id: 1, seed: "x" }] },
  ])("descarta un intento manipulado: %j", (cambio) => {
    saveAttempt({ ...newAttempt(items, false), ...cambio });
    expect(loadAttempt(bank)).toBeNull();
  });
  it("sin almacenamiento no falla", () => {
    vi.stubGlobal("sessionStorage", undefined);
    expect(() => saveAttempt(newAttempt(items, false))).not.toThrow();
    expect(loadAttempt(bank)).toBeNull();
  });
  it("cambiar de idioma conserva la posición de la correcta", async () => {
    await loadEnglish();
    for (const q of QUESTIONS) {
      expect(shuffleOptions(localizeQuestion(q, "en"), q.id).a).toBe(shuffleOptions(q, q.id).a);
    }
  });
});
