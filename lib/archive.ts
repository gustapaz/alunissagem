export const photos = [
  {
    id: "6550",
    code: "AS11-44-6550",
    title: "A Terra, do outro lado.",
    phase: "Órbita",
    date: "16–24 JUL 1969",
    caption:
      "A Terra aparece sobre o horizonte lunar, vista da órbita antes do pouso.",
    alt: "Terra azul e branca sobre a borda cinzenta da Lua, em um céu negro.",
    note: "A distância muda o enquadramento. A superfície lunar ocupa a base; a Terra, pequena no alto, devolve uma referência de casa.",
  },
  {
    id: "6574",
    code: "AS11-44-6574",
    title: "Uma nave entre dois mundos.",
    phase: "Órbita",
    date: "JULHO DE 1969",
    caption:
      "O módulo lunar é fotografado durante a inspeção após a separação.",
    alt: "Módulo lunar Eagle isolado contra a superfície da Lua.",
    note: "Sem uma linha de chão sob a nave, o olhar procura detalhes: as pernas abertas, a geometria dos painéis, o contraste dos materiais.",
  },
  {
    id: "6611",
    code: "AS11-44-6611",
    title: "A superfície escreve.",
    phase: "Órbita",
    date: "JULHO DE 1969",
    caption: "A cratera identificada como 308, registrada da órbita lunar.",
    alt: "Terreno lunar marcado por uma cratera extensa e pequenas crateras ao redor.",
    note: "O relevo se revela nas sombras. É uma paisagem que pode ser lida devagar, do contorno maior às pequenas marcas.",
  },
  {
    id: "5454",
    code: "AS11-37-5454",
    title: "A vista pela janela.",
    phase: "Superfície",
    date: "20 JUL 1969",
    caption:
      "Vista da janela do módulo lunar logo após a chegada à superfície.",
    alt: "Solo lunar visto da janela do módulo, com partes da nave no enquadramento.",
    note: "Antes de caminhar, olhar. A janela transforma uma paisagem distante em um lugar próximo, limitado pela estrutura da nave.",
  },
  {
    id: "5880",
    code: "AS11-40-5880",
    title: "O peso de uma marca.",
    phase: "Superfície",
    date: "JULHO DE 1969",
    caption: "Bota e pegada de Aldrin no solo lunar, em fotografia da missão.",
    alt: "Uma bota espacial ao lado de uma pegada bem definida na poeira lunar.",
    note: "Não é preciso ver um rosto para perceber a presença humana. A textura do solo e a forma da sola contam o encontro.",
  },
  {
    id: "5924",
    code: "AS11-40-5924",
    title: "Do chão, olhar para casa.",
    phase: "Superfície",
    date: "JULHO DE 1969",
    caption: "Estágio de ascensão do módulo lunar com a Terra acima, no céu.",
    alt: "Parte superior do módulo lunar contra o céu negro, com a pequena Terra acima.",
    note: "Uma máquina em primeiro plano, um planeta ao fundo. Os dois parecem ocupar a mesma página, embora pertençam a distâncias muito diferentes.",
  },
];
export const events = [
  {
    day: "16",
    month: "JUL",
    title: "Partida",
    text: "A Apollo 11 é lançada em 16 de julho de 1969. Armstrong, Aldrin e Collins seguem rumo à Lua.",
  },
  {
    day: "20",
    month: "JUL",
    title: "Chegada",
    text: "O módulo Eagle pousa na Lua em 20 de julho. Armstrong e Aldrin chegam à superfície; Collins permanece em órbita.",
  },
  {
    day: "21",
    month: "JUL",
    title: "O primeiro passo em UTC",
    text: "A primeira caminhada começa em 21 de julho no horário UTC. Nos Estados Unidos, ainda era a noite do dia 20.",
  },
  {
    day: "24",
    month: "JUL",
    title: "De volta",
    text: "A tripulação retorna à Terra em 24 de julho de 1969, encerrando a missão.",
  },
];
export type Collection = {
  version: 1;
  saved: string[];
  notes: Record<string, string>;
};
export const emptyCollection = (): Collection => ({
  version: 1,
  saved: [],
  notes: {},
});
export function parseCollection(raw: string | null): Collection | null {
  try {
    if (!raw || raw.length > 15000) return null;
    const c = JSON.parse(raw);
    if (
      c.version !== 1 ||
      !Array.isArray(c.saved) ||
      c.saved.length > 6 ||
      new Set(c.saved).size !== c.saved.length ||
      c.saved.some((id: unknown) => !photos.some((p) => p.id === id)) ||
      !c.notes ||
      typeof c.notes !== "object" ||
      Array.isArray(c.notes) ||
      Object.entries(c.notes).some(
        ([id, n]) =>
          !photos.some((p) => p.id === id) ||
          typeof n !== "string" ||
          n.length > 600,
      )
    )
      return null;
    return c;
  } catch {
    return null;
  }
}
export function filterPhotos(
  query: string,
  phase: string,
  savedOnly: boolean,
  saved: string[],
) {
  const normalize = (s: string) =>
    s
      .normalize("NFD")
      .replace(/\p{Diacritic}/gu, "")
      .toLowerCase();
  return photos.filter(
    (p) =>
      (phase === "Todas" || phase === p.phase) &&
      (!savedOnly || saved.includes(p.id)) &&
      normalize(`${p.title} ${p.code} ${p.caption}`).includes(
        normalize(query.trim()),
      ),
  );
}
export function collectionText(c: Collection) {
  return `ALUNISSAGEM · Meu recorte\n\n${
    photos
      .filter((p) => c.saved.includes(p.id))
      .map(
        (p) =>
          `${p.code} · ${p.title}\n${c.notes[p.id] || "Sem anotação."}\nFoto: NASA / History Office / JSC Media Services Center`,
      )
      .join("\n\n") || "Nenhuma fotografia guardada."
  }\n\nhttps://gustapaz.github.io/alunissagem/\nUm projeto independente; sem vínculo ou endosso da NASA.`;
}
