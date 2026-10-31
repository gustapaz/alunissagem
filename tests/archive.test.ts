import { it, expect } from "vitest";
import {
  photos,
  events,
  emptyCollection,
  parseCollection,
  filterPhotos,
  collectionText,
} from "../lib/archive";
it("mantém seis registros reais identificados e quatro marcos históricos", () => {
  expect(new Set(photos.map((p) => p.id)).size).toBe(6);
  expect(events.map((e) => e.day)).toEqual(["16", "20", "21", "24"]);
  for (const p of photos) {
    expect(p.code).toMatch(/^AS11-/);
    expect(p.alt.length).toBeGreaterThan(30);
  }
});
it("combina busca sem acentos e fase", () => {
  expect(filterPhotos("orbita", "Todas", false, [])).toHaveLength(2);
  expect(filterPhotos("", "Órbita", false, [])).toHaveLength(3);
  expect(filterPhotos("5880", "Superfície", false, [])[0].id).toBe("5880");
});
it("filtra só a seleção real e admite índice vazio", () => {
  expect(filterPhotos("", "Todas", true, ["6550"])).toHaveLength(1);
  expect(filterPhotos("ausente", "Todas", false, [])).toEqual([]);
});
it("preserva anotações literais e exporta somente fotos guardadas", () => {
  const c = {
    ...emptyCollection(),
    saved: ["5880"],
    notes: { "5880": "<b>Sombras</b>" },
  };
  expect(parseCollection(JSON.stringify(c))).toEqual(c);
  expect(collectionText(c)).toContain("<b>Sombras</b>");
  expect(collectionText(c)).not.toContain("AS11-44-6550");
});
it.each([
  null,
  "",
  "null",
  "{}",
  "{",
  JSON.stringify({ ...emptyCollection(), saved: ["falsa"] }),
  JSON.stringify({ ...emptyCollection(), saved: ["6550", "6550"] }),
  JSON.stringify({ ...emptyCollection(), notes: { "6550": "x".repeat(601) } }),
])("rejeita estado corrompido %s", (raw) =>
  expect(parseCollection(raw)).toBeNull(),
);
