import { describe, it, expect, beforeEach, vi } from "vitest";
import {
  readProgressFile, cardTransition, watchState, archiveRun, studiedLessons, hasProgress,
  emptyState, loadState, saveState, clearState, exportState, importState,
  cardState, isDue, scheduleCard, deckStatus, recordAnswer, BOXES,
} from "./store.js";

const DOMS = ["phy", "sec", "mac"];
const KEY = "lorawan-ap-trainer/v1";

/* Doble de localStorage: la implementacion real no existe en Node y ademas
   interesa poder simular que revienta (modo privado, cuota agotada). */
function stubStorage() {
  const map = new Map();
  const st = {
    fallar: false,
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => { if (st.fallar) throw new Error("QuotaExceededError"); map.set(k, String(v)); },
    removeItem: (k) => { if (st.fallar) throw new Error("SecurityError"); map.delete(k); },
    _put: (obj) => map.set(KEY, JSON.stringify(obj)),
    _raw: (s) => map.set(KEY, s),
  };
  return st;
}

beforeEach(() => { globalThis.localStorage = stubStorage(); });

describe("lectura del almacen", () => {
  it("parte de cero cuando no hay nada guardado", () => {
    expect(loadState(DOMS)).toEqual(emptyState(DOMS));
  });

  it("no revienta con JSON corrupto", () => {
    localStorage._raw("{esto no es json");
    expect(loadState(DOMS)).toEqual(emptyState(DOMS));
  });

  it("descarta un estado de otra version", () => {
    localStorage._put({ v: 99, studied: ["phy1"] });
    expect(loadState(DOMS).studied).toEqual([]);
  });

  it("no deja pasar claves que la app no conoce", () => {
    localStorage._put({ v: 1, studied: [], colada: "valor ajeno" });
    expect(loadState(DOMS)).not.toHaveProperty("colada");
  });

  it("normaliza contadores negativos, NaN y textos a cero", () => {
    localStorage._put({
      v: 1,
      stats: { phy: { seen: -5, right: "muchos" }, sec: { seen: 3.7, right: 2 } },
    });
    const s = loadState(DOMS);
    expect(s.stats.phy).toEqual({ seen: 0, right: 0 });
    expect(s.stats.sec).toEqual({ seen: 3, right: 2 });
    expect(s.stats.mac).toEqual({ seen: 0, right: 0 });   // dominio nuevo, a cero
  });

  it("olvida dominios que ya no existen en el temario", () => {
    localStorage._put({ v: 1, stats: { phy: { seen: 1, right: 1 }, retirado: { seen: 9, right: 9 } } });
    expect(Object.keys(loadState(DOMS).stats).sort()).toEqual(["mac", "phy", "sec"]);
  });

  it("recorta la caja de una tarjeta al maximo de Leitner", () => {
    localStorage._put({ v: 1, cards: { "Que es ADR": { box: 9999, due: "pronto" } } });
    expect(loadState(DOMS).cards["Que es ADR"]).toEqual({ box: BOXES, due: 0 });
  });

  it("una clave __proto__ no envenena el mapa de tarjetas", () => {
    localStorage._raw(JSON.stringify({ v: 1, cards: { __proto__: { box: 5, due: 0 }, real: { box: 2, due: 10 } } }));
    const { cards } = loadState(DOMS);
    expect(cards.real).toEqual({ box: 2, due: 10 });
    expect(Object.getPrototypeOf(cards)).toBe(Object.prototype);
    // Lo que importa: una tarjeta nunca vista sigue empezando de cero.
    expect(cardState(cards, "tarjeta que no existe")).toEqual({ box: 0, due: 0 });
    expect({}.box).toBeUndefined();
  });

  it("tira los fallos con cuenta no positiva y las entradas que no son objeto", () => {
    localStorage._put({ v: 1, failed: { 7: 2, 8: 0, 9: -1, 10: null }, runs: [{ at: 1, score: 5, n: 10, mock: true }, "basura", 42] });
    const s = loadState(DOMS);
    expect(s.failed).toEqual({ 7: 2 });
    expect(s.runs).toEqual([{ at: 1, score: 5, n: 10, mock: true }]);
  });

  it("conserva solo los 30 ultimos intentos", () => {
    const runs = Array.from({ length: 80 }, (_, i) => ({ at: i, score: 1, n: 1, mock: false }));
    localStorage._put({ v: 1, runs });
    const s = loadState(DOMS);
    expect(s.runs).toHaveLength(30);
    expect(s.runs[29].at).toBe(79);
  });

  it("acepta listas donde toca y las rechaza donde no", () => {
    localStorage._put({ v: 1, studied: ["phy1", 42, null, "sec2"], cards: ["no", "soy", "objeto"] });
    const s = loadState(DOMS);
    expect(s.studied).toEqual(["phy1", "sec2"]);
    expect(s.cards).toEqual({});
  });
});

describe("escritura del almacen", () => {
  it("guarda y relee sin perder nada", () => {
    const s = { ...emptyState(DOMS), studied: ["phy1"], failed: { 3: 1 } };
    expect(saveState(s)).toBe(true);
    expect(loadState(DOMS).studied).toEqual(["phy1"]);
  });

  it("devuelve false en vez de romper la app si el almacen falla", () => {
    localStorage.fallar = true;
    expect(saveState(emptyState(DOMS))).toBe(false);
    expect(clearState()).toBe(false);
  });
});

describe("exportar e importar progreso", () => {
  it("lo que exporta se puede volver a importar sin perder nada", () => {
    const s = { ...emptyState(DOMS), studied: ["phy1"], failed: { 3: 1 }, cards: { f: { box: 2, due: 10 } } };
    expect(importState(DOMS, exportState(s))).toEqual(s);
  });

  it("aplica el mismo saneado que loadState a un fichero con basura", () => {
    const texto = JSON.stringify({ ...emptyState(DOMS), studied: ["phy1", 42], cards: { __proto__: { box: 5, due: 0 } } });
    const s = importState(DOMS, texto);
    expect(s.studied).toEqual(["phy1"]);
    expect(Object.getPrototypeOf(s.cards)).toBe(Object.prototype);
  });

  it("no acepta un fichero que no es JSON", () => {
    expect(importState(DOMS, "esto no es json")).toBeNull();
  });

  it("no acepta un fichero de otra version ni de otra app", () => {
    expect(importState(DOMS, JSON.stringify({ v: 2, studied: ["x"] }))).toBeNull();
    expect(importState(DOMS, JSON.stringify({ otraCosa: true }))).toBeNull();
  });
});

describe("repaso espaciado (Leitner)", () => {
  const AHORA = 1_700_000_000_000;

  it("una tarjeta nunca vista toca hoy", () => {
    expect(isDue({}, "nueva", AHORA)).toBe(true);
  });

  it("acertar sube de caja y aleja la siguiente vuelta", () => {
    let cards = {};
    const esperado = [10 * 60e3, 24 * 3600e3, 3 * 24 * 3600e3, 7 * 24 * 3600e3, 21 * 24 * 3600e3];
    for (let i = 0; i < BOXES; i++) {
      cards = scheduleCard(cards, "f", true, AHORA);
      expect(cards.f.box).toBe(i + 1);
      expect(cards.f.due - AHORA).toBe(esperado[i]);
    }
    // No pasa de la ultima caja por mucho que se siga acertando.
    cards = scheduleCard(cards, "f", true, AHORA);
    expect(cards.f.box).toBe(BOXES);
  });

  it("fallar la devuelve a la caja 1 y la trae de vuelta en la misma sesion", () => {
    let cards = scheduleCard({}, "f", true, AHORA);
    cards = scheduleCard(cards, "f", true, AHORA);
    cards = scheduleCard(cards, "f", false, AHORA);
    expect(cards.f.box).toBe(1);
    expect(cards.f.due - AHORA).toBe(10 * 60e3);
    expect(isDue(cards, "f", AHORA + 11 * 60e3)).toBe(true);
  });

  it("no muta el mapa anterior", () => {
    const antes = {};
    scheduleCard(antes, "f", true, AHORA);
    expect(antes).toEqual({});
  });

  it("el reparto del mazo cuenta pendientes, vistas y asentadas", () => {
    const deck = [{ f: "a" }, { f: "b" }, { f: "c" }];
    let cards = {};
    cards = scheduleCard(cards, "a", true, AHORA);                       // caja 1
    for (let i = 0; i < 4; i++) cards = scheduleCard(cards, "b", true, AHORA); // caja 4
    const d = deckStatus(cards, deck, AHORA);
    expect(d.due.map((c) => c.f)).toEqual(["c"]);   // solo la que no se ha visto
    expect(d.seen).toBe(2);
    expect(d.mastered).toBe(1);
    expect(d.nextDue).toBe(AHORA + 10 * 60e3);
  });
});

describe("fallos pendientes", () => {
  it("acumula al fallar y se descuenta al acertar", () => {
    let f = recordAnswer({}, 12, false);
    expect(f[12]).toBe(1);
    f = recordAnswer(f, 12, false);
    expect(f[12]).toBe(2);
    f = recordAnswer(f, 12, true);
    expect(f[12]).toBe(1);
    f = recordAnswer(f, 12, true);
    expect(f).not.toHaveProperty("12");
  });

  it("acertar algo que no se habia fallado no lo mete en la lista", () => {
    expect(recordAnswer({}, 5, true)).toEqual({});
  });
});

describe("protección del progreso", () => {
  it.each(["v", "stats", "studied", "cards", "failed", "runs"])("exige %s y su tipo", (key) => {
    const s = emptyState(DOMS);
    delete s[key];
    expect(importState(DOMS, exportState(s))).toBeNull();
    s[key] = ["studied", "runs"].includes(key) ? {} : [];
    expect(importState(DOMS, exportState(s))).toBeNull();
  });

  it("limita contadores e historial y cuenta solo lecciones vigentes", () => {
    const s = emptyState(DOMS);
    expect(hasProgress(s)).toBe(false);
    s.stats.phy = { seen: 2.8, right: 7 };
    s.failed = { a: 1e30 };
    s.runs = [{ n: 0 }, { n: 2, score: 104 }, { n: 1, score: -3 }];
    s.studied = ["a", "a", "antigua"];
    const clean = importState(DOMS, exportState(s));
    expect(hasProgress(clean)).toBe(true);
    expect(clean.stats.phy).toEqual({ seen: 2, right: 2 });
    expect(clean.failed).toEqual({});
    expect(clean.runs.map((r) => r.score)).toEqual([100, 0]);
    expect(clean.studied).toEqual(["a", "antigua"]);
    expect(studiedLessons(clean.studied, [{ id: "a" }])).toEqual(["a"]);
  });

  it.each(["{", "", '{"v":2}'])("conserva el texto original %s", (raw) => {
    localStorage._raw(raw);
    const s = loadState(DOMS);
    expect(saveState(s)).toBe(true);
    expect(localStorage.getItem(KEY + ".bak")).toBe(raw);
    expect(saveState(s)).toBe(true);
    expect(localStorage.getItem(KEY + ".bak")).toBe(raw);
  });

  it("bloquea la escritura tras un fallo de lectura o copia", () => {
    localStorage._raw("{");
    const { getItem, setItem } = localStorage;
    localStorage.getItem = () => { throw Error(); };
    const s = loadState(DOMS);
    localStorage.getItem = getItem;
    expect(saveState(s)).toBe(false);
    loadState(DOMS);
    localStorage.setItem = (key, value) => {
      if (key !== KEY) throw Error();
      setItem(key, value);
    };
    expect(saveState(s)).toBe(false);
    expect(getItem(KEY)).toBe("{");
  });

  it("migra DevNonce sin sobrescribir la caja nueva", () => {
    const old = "DevNonce ≥ 1.0.3";
    const key = "DevNonce (1.0.4 y 1.1)";
    const read = (cards) => importState(DOMS, exportState({ ...emptyState(DOMS), cards })).cards;
    const a = { box: 2, due: 2 }, b = { box: 3, due: 9 };
    expect(read({ [old]: a })).toEqual({ [key]: a });
    // Incluso si la pestaña aún muestra el anverso antiguo, se usa una sola caja.
    const updated = scheduleCard({ [key]: a }, old, true, 0);
    expect(Object.keys(updated)).toEqual([key]);
    expect(cardState(updated, old).box).toBe(3);
    expect(read({ [old]: a, [key]: b })).toEqual({ [key]: b });
    expect(read({ [key]: b, [old]: a })).toEqual({ [key]: b });
  });

  it("archiva un simulacro vacío y suma cada omisión sin tocar dominios", () => {
    const s = { ...emptyState(DOMS), failed: { a: 1 } };
    const next = archiveRun(s, { mock: true, n: 2, score: 0 }, [{ id: "a" }, { id: "b" }], 5);
    expect(next.runs).toEqual([{ mock: true, n: 2, score: 0, at: 5 }]);
    expect(next.failed).toEqual({ a: 2, b: 1 });
    expect(next.stats).toBe(s.stats);
  });
});

it("adopta cambios y borrados de otra pestaña sin escribir de vuelta", () => {
  const target = new EventTarget();
  vi.stubGlobal("window", target);
  const adopt = vi.fn();
  const stop = watchState(DOMS, adopt);
  const send = (key) => target.dispatchEvent(Object.assign(new Event("storage"), { key, storageArea: localStorage }));
  try {
    localStorage.setItem = vi.fn();
    localStorage._put({ v: 1, studied: ["a"] });
    send("otra");
    expect(adopt).not.toHaveBeenCalled();
    send(KEY);
    expect(adopt.mock.calls[0][0].studied).toEqual(["a"]);
    localStorage.removeItem(KEY);
    send(KEY);
    send(null);
    expect(adopt).toHaveBeenLastCalledWith(emptyState(DOMS));
    expect(localStorage.setItem).not.toHaveBeenCalled();
    stop();
    send(KEY);
    expect(adopt).toHaveBeenCalledTimes(3);
  } finally {
    vi.unstubAllGlobals();
  }
});

it("comprueba el límite de 1 MB antes de leer el fichero", async () => {
  const file = { size: 1024 * 1024 + 1, text: vi.fn().mockResolvedValue("datos") };
  const accept = vi.fn(() => "ok");
  expect(await readProgressFile(file, accept)).toBe("tooLarge");
  expect(file.text).not.toHaveBeenCalled();
  file.size -= 1;
  expect(await readProgressFile(file, accept)).toBe("ok");
  expect(accept).toHaveBeenCalledWith("datos");
  file.text.mockRejectedValueOnce(Error());
  expect(await readProgressFile(file, accept)).toBe("error");
});

it("bloquea la doble valoración y cancela el avance al salir del mazo", () => {
  vi.useFakeTimers();
  try {
    const transition = cardTransition();
    const advance = vi.fn();
    expect(transition.start(advance)).toBe(true);
    expect(transition.start(advance)).toBe(false);
    vi.advanceTimersByTime(120);
    expect(advance).toHaveBeenCalledOnce();
    expect(transition.start(advance)).toBe(true);
    transition.cancel();
    vi.advanceTimersByTime(120);
    expect(advance).toHaveBeenCalledOnce();
  } finally {
    vi.useRealTimers();
  }
});
