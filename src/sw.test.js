import { runInNewContext } from "node:vm";
import { expect, it, vi } from "vitest";
import config from "../vite.config.js";

function build(html = "inicio") {
  const plugin = config.plugins.find((p) => p.name === "service-worker");
  let source;
  plugin.generateBundle.call({ emitFile: (asset) => { source = asset.source; } }, {}, {
    "index.html": { type: "asset", source: html },
    "app.js": { type: "chunk", code: "" },
    "app.css": { type: "asset", source: "" },
    "otrosjs": { type: "asset", source: "" },
  });
  return source;
}

// El Request de Node no admite rutas relativas, que en el navegador sí valen.
function FakeRequest(url, opts) { Object.assign(this, { url, ...opts }); }

function worker(response = new Response("red")) {
  const handlers = {};
  const self = {
    location: { origin: "https://app.test" },
    addEventListener: (type, fn) => { handlers[type] = fn; },
    skipWaiting: vi.fn(),
    clients: { claim: vi.fn() },
  };
  const current = { addAll: vi.fn(), match: vi.fn(), put: vi.fn() };
  const previous = { match: vi.fn() };
  const caches = {
    keys: async () => ["ajena", "lorawan-ap-v1", "lorawan-ap-v2", name],
    open: vi.fn(async (key) => key === "lorawan-ap-v2" ? previous : current),
    delete: vi.fn(),
  };
  const name = runInNewContext(build() + "\nCACHE", {
    self, caches, URL, Response, Request: FakeRequest, fetch: async () => response,
  });
  function dispatch(type, mode = "navigate") {
    const pending = [];
    let result;
    handlers[type]({
      request: { url: "https://app.test/app.js", method: "GET", mode },
      waitUntil: (p) => pending.push(p),
      respondWith: (p) => { result = p; },
    });
    return { done: Promise.all(pending), result };
  }
  return { dispatch, current, previous, caches, self, name };
}

it("precarga el índice y solo extensiones válidas, con versión ligada al HTML", async () => {
  const { dispatch, current, name } = worker();
  await dispatch("install").done;
  const pedidos = current.addAll.mock.calls[0][0];
  expect(pedidos.map((r) => r.url)).toEqual(["./app.js", "./app.css", "./index.html"]);
  expect(pedidos.every((r) => r.cache === "reload")).toBe(true);
  expect(build("otro")).not.toContain(name.slice(-8));
});

it("rechaza la instalación si falla la precaché", async () => {
  const { dispatch, current, self } = worker();
  current.addAll.mockRejectedValue(Error("sin red"));
  await expect(dispatch("install").done).rejects.toThrow("sin red");
  expect(self.skipWaiting).not.toHaveBeenCalled();
});

it("respeta otras aplicaciones y conserva la versión anterior para sus chunks", async () => {
  const { dispatch, caches, previous } = worker(new Response(null, { status: 404 }));
  await dispatch("activate").done;
  expect(caches.delete.mock.calls).toEqual([["lorawan-ap-v1"]]);
  previous.match.mockResolvedValue("chunk anterior");
  const e = dispatch("fetch", "cors");
  expect(await e.result).toBe("chunk anterior");
  await e.done;
});

it.each([404, 503])("no almacena errores %i y recupera el índice ante un 5xx", async (status) => {
  const response = new Response(null, { status });
  const { dispatch, current, caches, name } = worker(response);
  current.match.mockImplementation((req) => req === "./index.html" ? "índice" : undefined);
  const e = dispatch("fetch");
  expect(await e.result).toBe(status === 503 ? "índice" : response);
  await e.done;
  expect(current.put).not.toHaveBeenCalled();
  expect(caches.open.mock.calls).toEqual([[name]]);
});

it.each(["navigate", "cors"])("mantiene viva la escritura en modo %s", async (mode) => {
  const response = new Response("red");
  Object.defineProperty(response, "type", { value: "basic" });
  const { dispatch, current } = worker(response);
  let finish;
  current.put.mockReturnValue(new Promise((resolve) => { finish = resolve; }));
  current.match.mockResolvedValue("copia");
  const e = dispatch("fetch", mode);
  const done = vi.fn();
  e.done.then(done);
  expect(await e.result).toBe(mode === "navigate" ? response : "copia");
  expect(current.put).toHaveBeenCalledOnce();
  expect(done).not.toHaveBeenCalled();
  finish();
  await e.done;
  expect(done).toHaveBeenCalledOnce();
});
