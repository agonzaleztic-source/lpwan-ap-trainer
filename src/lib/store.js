/* Persistencia del progreso y programacion de repaso espaciado.

   Todo vive en localStorage, en este dispositivo. Las lecturas y escrituras
   van envueltas en try/catch: en modo privado, con cuota agotada o con el
   almacenamiento bloqueado, la app debe seguir funcionando sin progreso
   guardado en lugar de romperse. */

const KEY = "lorawan-ap-trainer/v1";

/* Cajas del sistema Leitner y tope del historial de tests que se conserva. */
export const BOXES = 5;
const RUNS_KEPT = 30;

/* Estado inicial. `doms` son los ids de dominio, que se pasan desde fuera
   para no acoplar esta capa a los datos del temario. */
export function emptyState(doms) {
  return {
    v: 1,
    stats: Object.fromEntries(doms.map((d) => [d, { seen: 0, right: 0 }])),
    studied: [],
    cards: {},   // anverso -> { box, due }
    failed: {},  // id de pregunta -> fallos acumulados pendientes
    runs: [],    // historial de tests: { at, score, n, mock }
  };
}

/* ---------- Saneado de lo que vuelve del almacen ----------

   localStorage no es una fuente de confianza: lo edita cualquiera desde la
   consola del navegador, y en GitHub Pages el origen es compartido por todos
   los proyectos publicados bajo el mismo usuario, asi que otra pagina del
   mismo dominio escribe en la misma caja. Nada de esto permite ejecutar
   codigo —React escapa todo lo que pinta y aqui no se interpola HTML— pero
   un objeto con la forma equivocada si rompe la app o falsea el progreso.

   Por eso el estado se reconstruye campo a campo con el tipo esperado en vez
   de volcar el JSON con un spread, que copiaba tal cual cualquier clave que
   hubiera en el almacen. */

const isPlain = (x) => x !== null && typeof x === "object" && !Array.isArray(x);

/* Una clave "__proto__" que venga del almacen no crea una propiedad normal:
   sustituye el prototipo del objeto destino. No contamina Object.prototype
   —JSON.parse la deja como propiedad propia—, pero si envenena este mapa:
   a partir de ahi cualquier tarjeta no vista heredaria esos valores en vez
   del {box:0, due:0} por defecto, y el mazo entero saldria mal contado. */
const SEGURA = (k) => k !== "__proto__" && k !== "constructor" && k !== "prototype";

const count = (x) =>
  typeof x === "number" && x <= Number.MAX_SAFE_INTEGER && x >= 0 ? Math.floor(x) : 0;

function cleanStats(base, saved) {
  const out = { ...base };
  if (!isPlain(saved)) return out;
  // Solo dominios que existen hoy: los que se hayan retirado del temario caen.
  for (const d of Object.keys(base)) {
    const s = saved[d];
    if (isPlain(s)) out[d] = { seen: count(s.seen), right: Math.min(count(s.right), count(s.seen)) };
  }
  return out;
}

const RENAMED = new Map([
  ["DevNonce ≥ 1.0.3", "DevNonce (1.0.4 y 1.1)"],
]);

function cleanCards(saved) {
  const out = {};
  if (!isPlain(saved)) return out;
  for (const [front, c] of Object.entries(saved)) {
    if (!SEGURA(front) || !isPlain(c)) continue;
    const box = Math.min(count(c.box), BOXES);
    const key = RENAMED.get(front) ?? front;
    if (key === front || !out[key]) out[key] = { box, due: count(c.due) };
  }
  return out;
}

function cleanFailed(saved) {
  const out = {};
  if (!isPlain(saved)) return out;
  for (const [id, n] of Object.entries(saved)) {
    if (!SEGURA(id)) continue;
    const v = count(n);
    if (v > 0) out[id] = v;
  }
  return out;
}

function cleanRuns(saved) {
  if (!Array.isArray(saved)) return [];
  return saved
    .filter((r) => isPlain(r) && count(r.n) > 0)
    .slice(-RUNS_KEPT)
    .map((r) => ({
      at: count(r.at),
      score: Math.min(100, count(r.score)),
      n: count(r.n),
      mock: r.mock === true,
    }));
}

/* Reconstruye un estado válido campo a campo a partir de cualquier objeto,
   tanto si viene de localStorage como de un fichero importado a mano: ambos
   son entrada no confiable con la misma forma esperada. Devuelve null si
   `saved` no tiene pinta de ser un estado de esta app. */
function sanitizeState(doms, saved) {
  if (!isPlain(saved) || saved.v !== 1) return null;
  const base = emptyState(doms);
  return {
    v: 1,
    // Si el temario gana dominios nuevos, los que falten arrancan a cero.
    stats: cleanStats(base.stats, saved.stats),
    studied: Array.isArray(saved.studied)
      ? [...new Set(saved.studied.filter((x) => typeof x === "string"))]
      : [],
    cards: cleanCards(saved.cards),
    failed: cleanFailed(saved.failed),
    runs: cleanRuns(saved.runs),
  };
}

// Si la lectura falla, solo una nueva lectura correcta permite volver a guardar.
let readable = true;

export function loadState(doms) {
  let raw;
  try {
    raw = localStorage.getItem(KEY);
    readable = true;
  } catch {
    readable = false;
    return emptyState(doms);
  }
  try {
    return sanitizeState(doms, JSON.parse(raw ?? "null")) ?? emptyState(doms);
  } catch {
    return emptyState(doms);
  }
}

function protectOriginal() {
  if (!readable) return false;
  const raw = localStorage.getItem(KEY);
  if (raw !== null && !parseExport(raw)) localStorage.setItem(KEY + ".bak", raw);
  return true;
}

export function hasProgress({ stats, studied, cards, failed, runs }) {
  return studied.length > 0 || runs.length > 0 || Object.keys(cards).length > 0 ||
    Object.keys(failed).length > 0 || Object.values(stats).some((s) => s.seen > 0);
}

export function studiedLessons(studied, lessons) {
  const ids = new Set(lessons.map((l) => l.id));
  return studied.filter((id) => ids.has(id));
}

/* Progreso listo para volcar a un fichero .json descargable. */
export function exportState(state) {
  return JSON.stringify(state, null, 2);
}

/* Progreso que vuelve de un fichero elegido por quien estudia: mismo
   saneado que localStorage, porque el fichero se pudo editar a mano o venir
   de otra versión de la app. Devuelve null si el texto no es un estado
   válido, para que quien llama pueda avisar en vez de machacar el progreso
   actual con algo roto. */
function parseExport(text) {
  try {
    const saved = JSON.parse(text);
    if (!isPlain(saved) || saved.v !== 1 || !isPlain(saved.stats) || !isPlain(saved.cards) ||
        !isPlain(saved.failed) || !Array.isArray(saved.studied) || !Array.isArray(saved.runs)) return null;
    return saved;
  } catch {
    return null;
  }
}

export function importState(doms, text) {
  return sanitizeState(doms, parseExport(text));
}

export async function readProgressFile(file, onImport) {
  if (file.size > 1024 * 1024) return "tooLarge";
  try {
    return onImport(await file.text());
  } catch {
    return "error";
  }
}

export function watchState(doms, adopt) {
  const sync = (event) => {
    if (event.storageArea !== localStorage || (event.key !== KEY && event.key !== null)) return;
    // Leer el valor actual evita aplicar eventos que ya se han quedado atrás.
    adopt(loadState(doms));
  };
  window.addEventListener("storage", sync);
  return () => window.removeEventListener("storage", sync);
}

export function saveState(state) {
  try {
    if (!protectOriginal()) return false;
    localStorage.setItem(KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

export function clearState() {
  try {
    if (!protectOriginal()) return false;
    localStorage.removeItem(KEY);
    return true;
  } catch {
    return false;
  }
}

/* ---------- Repaso espaciado (Leitner de cinco cajas) ----------
   Una tarjeta acertada sube de caja y tarda mas en volver. Una fallada
   cae a la caja 1 y reaparece en la misma sesion. Es lo que convierte
   el mazo en un sistema de memoria en lugar de un carrusel. */

const MIN = 60 * 1000;
const DAY = 24 * 60 * MIN;
const INTERVAL = { 1: 10 * MIN, 2: DAY, 3: 3 * DAY, 4: 7 * DAY, 5: 21 * DAY };

// Mientras se oculta el reverso, solo se admite una valoración.
export function cardTransition() {
  let timer = null;
  return {
    start(advance) {
      if (timer !== null) return false;
      timer = setTimeout(() => {
        timer = null;
        advance();
      }, 120);
      return true;
    },
    cancel() {
      clearTimeout(timer);
      timer = null;
    },
  };
}

/* Una tarjeta nunca vista esta pendiente desde el principio. */
export function cardState(cards, front) {
  return cards[RENAMED.get(front) ?? front] || { box: 0, due: 0 };
}

export function isDue(cards, front, now = Date.now()) {
  return cardState(cards, front).due <= now;
}

export function scheduleCard(cards, front, ok, now = Date.now()) {
  const cur = cardState(cards, front);
  const box = ok ? Math.min(cur.box + 1, BOXES) : 1;
  return { ...cards, [RENAMED.get(front) ?? front]: { box, due: now + INTERVAL[box] } };
}

/* Reparto del mazo para la interfaz: lo que toca hoy y lo que ya esta asentado. */
export function deckStatus(cards, deck, now = Date.now()) {
  const due = deck.filter((c) => isDue(cards, c.f, now));
  const mastered = deck.filter((c) => cardState(cards, c.f).box >= 4);
  const seen = deck.filter((c) => cardState(cards, c.f).box > 0);
  const nextDue = deck
    .map((c) => cardState(cards, c.f).due)
    .filter((d) => d > now)
    .sort((a, b) => a - b)[0];
  return { due, mastered: mastered.length, seen: seen.length, nextDue };
}

/* "Dentro de cuánto vuelve la tarjeta", en el idioma de la interfaz. Los
   textos viven aquí y no en src/i18n para que este módulo siga sin depender
   de React ni de la capa de cadenas. */
const DELAY_TEXT = {
  es: { now: "ahora", min: (m) => `en ${m} min`, h: (h) => `en ${h} h`, tomorrow: "mañana", days: (d) => `en ${d} días` },
  en: { now: "now", min: (m) => `in ${m} min`, h: (h) => `in ${h} h`, tomorrow: "tomorrow", days: (d) => `in ${d} days` },
};

export function humanDelay(ms, lang = "es") {
  const t = DELAY_TEXT[lang] || DELAY_TEXT.es;
  if (!ms || ms <= 0) return t.now;
  const m = Math.round(ms / MIN);
  if (m < 60) return t.min(m);
  const h = Math.round(m / 60);
  if (h < 24) return t.h(h);
  const d = Math.round(h / 24);
  return d === 1 ? t.tomorrow : t.days(d);
}

/* ---------- Fallos pendientes ----------
   Un fallo entra en la lista y solo sale cuando se acierta la misma
   pregunta mas tarde. Es lo que alimenta el modo de repaso dirigido. */

export function recordAnswer(failed, id, ok) {
  const next = { ...failed };
  if (ok) {
    if (next[id] > 1) next[id] -= 1;
    else delete next[id];
  } else {
    next[id] = Math.min(Number.MAX_SAFE_INTEGER, (next[id] || 0) + 1);
  }
  return next;
}

export function archiveRun(state, run, missing, at = Date.now()) {
  const failed = { ...state.failed };
  for (const { id } of missing) failed[id] = Math.min(Number.MAX_SAFE_INTEGER, (failed[id] || 0) + 1);
  return { ...state, failed, runs: [...state.runs, { ...run, at }].slice(-RUNS_KEPT) };
}
