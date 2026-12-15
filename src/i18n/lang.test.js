import { afterEach, expect, it, vi } from "vitest";
import { languageSelector } from "./lang.jsx";
import { loadEnglish } from "./content.js";

vi.mock("./content.js", () => ({ englishLoaded: () => false, loadEnglish: vi.fn() }));
afterEach(() => vi.unstubAllGlobals());

it("una carga de inglés tardía no deshace la última elección", async () => {
  const setItem = vi.fn();
  vi.stubGlobal("localStorage", { setItem });
  const apply = vi.fn();
  const select = languageSelector(apply);
  let finish;
  loadEnglish.mockReturnValueOnce(new Promise((resolve) => { finish = resolve; }));
  const pending = select("en");
  expect(setItem).not.toHaveBeenCalled();
  await select("es");
  finish();
  await pending;
  expect(apply.mock.calls).toEqual([["es"]]);
  expect(setItem.mock.calls).toEqual([["lorawan-ap-trainer/lang", "es"]]);
});

it("solo persiste el inglés tras cargarlo con éxito", async () => {
  const setItem = vi.fn();
  vi.stubGlobal("localStorage", { setItem });
  const select = languageSelector(vi.fn());
  loadEnglish.mockRejectedValueOnce(Error("sin red")).mockResolvedValueOnce({});
  await select("en");
  expect(setItem).not.toHaveBeenCalled();
  await select("en");
  expect(setItem).toHaveBeenCalledWith("lorawan-ap-trainer/lang", "en");
});
