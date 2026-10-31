import { useEffect, useState, useRef } from "react";
import { useSearchParams, Link } from "react-router";
import {
  photos,
  emptyCollection,
  parseCollection,
  filterPhotos,
  collectionText,
} from "../../lib/archive";
export const meta = () => [
  { title: "Alunissagem — fotografias de uma viagem real" },
  {
    name: "description",
    content:
      "Seis fotografias reais da Apollo 11. Um arquivo independente com história, observação e um recorte pessoal salvo neste navegador.",
  },
  {
    tagName: "link",
    rel: "canonical",
    href: "https://gustapaz.github.io/alunissagem/",
  },
  {
    property: "og:title",
    content: "Alunissagem — antes de ser história, foi um lugar",
  },
  {
    property: "og:description",
    content:
      "Fotografias reais da Apollo 11, em um arquivo para olhar de perto.",
  },
  { property: "og:type", content: "website" },
  { property: "og:url", content: "https://gustapaz.github.io/alunissagem/" },
  {
    property: "og:image",
    content: "https://gustapaz.github.io/alunissagem/social.jpg",
  },
  { name: "twitter:card", content: "summary_large_image" },
];
export default function Archive() {
  const [collection, setCollection] = useState(emptyCollection),
    [ready, setReady] = useState(false),
    [notice, setNotice] = useState(""),
    [query, setQuery] = useState(""),
    [phase, setPhase] = useState("Todas"),
    [savedOnly, setSavedOnly] = useState(false),
    [selected, setSelected] = useState("6550"),
    [zoom, setZoom] = useState(1),
    [modal, setModal] = useState<"image" | "collection" | null>(null),
    [draft, setDraft] = useState("");
  const [params, setParams] = useSearchParams();
  const dialog = useRef<HTMLDialogElement>(null);
  const filtered = filterPhotos(query, phase, savedOnly, collection.saved),
    active = filtered.find((p) => p.id === selected) || filtered[0],
    activeIndex = active ? filtered.indexOf(active) : -1;
  useEffect(() => {
    try {
      const raw = localStorage.getItem("alunissagem:recorte:1");
      const parsed = parseCollection(raw);
      if (parsed) setCollection(parsed);
      else if (raw)
        setNotice(
          "O recorte salvo não pôde ser lido. Você pode começar outro.",
        );
    } catch {
      setNotice(
        "O armazenamento está indisponível. Seu recorte ficará só nesta visita.",
      );
    }
    setReady(true);
  }, []);
  useEffect(() => {
    const id = params.get("foto");
    if (photos.some((p) => p.id === id)) setSelected(id!);
  }, [params]);
  useEffect(() => {
    if (ready)
      try {
        localStorage.setItem(
          "alunissagem:recorte:1",
          JSON.stringify(collection),
        );
      } catch {
        setNotice(
          "Não foi possível salvar. Baixe seu recorte para guardar as anotações.",
        );
      }
  }, [collection, ready]);
  useEffect(() => {
    if (modal) dialog.current?.showModal();
  }, [modal]);
  useEffect(() => {
    setDraft(active ? collection.notes[active.id] || "" : "");
  }, [active?.id, collection.notes]);
  function select(id: string) {
    setSelected(id);
    setParams({ foto: id }, { preventScrollReset: true, replace: true });
    setZoom(1);
  }
  function toggle() {
    if (!active) return;
    setCollection((c) => ({
      ...c,
      saved: c.saved.includes(active.id)
        ? c.saved.filter((id) => id !== active.id)
        : [...c.saved, active.id],
    }));
  }
  function saveNote() {
    if (!active) return;
    setCollection((c) => ({
      ...c,
      saved: [...new Set([...c.saved, active.id])],
      notes: { ...c.notes, [active.id]: draft.trim() },
    }));
    setNotice("Anotação salva no seu recorte.");
  }
  function download() {
    const u = URL.createObjectURL(
        new Blob([collectionText(collection)], {
          type: "text/plain;charset=utf-8",
        }),
      ),
      a = document.createElement("a");
    a.href = u;
    a.download = "alunissagem-meu-recorte.txt";
    a.click();
    setTimeout(() => URL.revokeObjectURL(u), 1000);
  }
  function close() {
    dialog.current?.close();
    setModal(null);
    setZoom(1);
  }
  return (
    <main id="main" tabIndex={-1} className="archive-page">
      <section className="opening">
        <div>
          <p className="eyebrow">
            APOLLO 11 / SEIS FRAGMENTOS DE UMA VIAGEM REAL
          </p>
          <h1>
            ANTES DE SER HISTÓRIA,
            <br />
            <span>FOI UM LUGAR.</span>
          </h1>
        </div>
        <div className="date-mark">
          <b>
            19
            <br />
            69
          </b>
          <span>
            16—24
            <br />
            JULHO
          </span>
        </div>
      </section>
      <div className="archive-bar">
        <p>
          <span className="live-dot" /> ARQUIVO ABERTO <b>06 FOTOGRAFIAS</b>
        </p>
        <button onClick={() => setModal("collection")}>
          Meu recorte{" "}
          <span>{collection.saved.length.toString().padStart(2, "0")}</span> ↗
        </button>
      </div>
      <section className="photo-viewer" aria-label="Fotografia em observação">
        {active ? (
          <>
            <div className="photo-stage">
              <div className="negative-label">APOLLO XI / {active.code}</div>
              <img
                src={`/alunissagem/photos/${active.id}.webp`}
                alt={active.alt}
                width="800"
                height="790"
                fetchPriority="high"
              />
              <div className="stage-controls">
                <button
                  aria-label="Fotografia anterior"
                  disabled={activeIndex === 0}
                  onClick={() => select(filtered[activeIndex - 1].id)}
                >
                  ←
                </button>
                <span>
                  {String(photos.indexOf(active) + 1).padStart(2, "0")} / 06
                </span>
                <button
                  aria-label="Próxima fotografia"
                  disabled={activeIndex === filtered.length - 1}
                  onClick={() => select(filtered[activeIndex + 1].id)}
                >
                  →
                </button>
                <button onClick={() => setModal("image")}>Ampliar ↗</button>
              </div>
              <span className="photo-credit">FOTO: NASA</span>
            </div>
            <div className="photo-caption" aria-live="polite">
              <div>
                <p className="frame-id">
                  {active.code}
                  <span>
                    {active.phase.toUpperCase()} / {active.date}
                  </span>
                </p>
                <h2>{active.title}</h2>
              </div>
              <div>
                <p>{active.caption}</p>
                <p className="source-line">
                  NASA History Office / JSC Media Services Center
                </p>
              </div>
              <button
                className="save-button"
                aria-pressed={collection.saved.includes(active.id)}
                onClick={toggle}
              >
                {collection.saved.includes(active.id)
                  ? "✓ No meu recorte"
                  : "+ Guardar este olhar"}
              </button>
            </div>
          </>
        ) : (
          <div className="archive-empty">
            <span>Ø</span>
            <h2>Nenhum quadro nesse recorte.</h2>
            <p>Busque outro termo ou volte a todas as fotografias.</p>
            <button
              onClick={() => {
                setQuery("");
                setPhase("Todas");
                setSavedOnly(false);
              }}
            >
              Limpar filtros →
            </button>
          </div>
        )}
      </section>
      <section className="contact-section" aria-label="Índice das fotografias">
        <div className="contact-heading">
          <h2>O ROLO COMPLETO.</h2>
          <div>
            <label>
              <span className="sr-only">Buscar fotografia</span>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar no arquivo…"
                maxLength={50}
              />
            </label>
            <label>
              <span className="sr-only">Fase da missão</span>
              <select value={phase} onChange={(e) => setPhase(e.target.value)}>
                <option>Todas</option>
                <option>Órbita</option>
                <option>Superfície</option>
              </select>
            </label>
            <button
              aria-pressed={savedOnly}
              onClick={() => setSavedOnly((v) => !v)}
            >
              Só meu recorte
            </button>
          </div>
        </div>
        <div className="contact-sheet">
          {filtered.map((p) => (
            <button
              key={p.id}
              aria-label={`Observar ${p.code}`}
              aria-pressed={active?.id === p.id}
              onClick={() => select(p.id)}
            >
              <span className="contact-number">
                {String(photos.indexOf(p) + 1).padStart(2, "0")}{" "}
                <b>{collection.saved.includes(p.id) ? "★" : "+"}</b>
              </span>
              <img
                src={`/alunissagem/photos/${p.id}-thumb.webp`}
                alt=""
                width="240"
                height="190"
                loading="lazy"
              />
              <span className="contact-code">{p.code}</span>
            </button>
          ))}
        </div>
        <p className="index-count" role="status">
          {filtered.length} de 6 fotografias neste índice.
        </p>
      </section>
      {active && (
        <section className="observation">
          <div className="observation-label">
            <span>
              NOTAS
              <br />
              DE OBSERVAÇÃO
            </span>
            <b>↘</b>
          </div>
          <div>
            <p className="observation-text">{active.note}</p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                saveNote();
              }}
            >
              <label htmlFor="personal-note">
                O que você percebe nesta fotografia?
              </label>
              <textarea
                id="personal-note"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                maxLength={600}
                rows={3}
                placeholder="Um detalhe, uma pergunta, um outro jeito de olhar…"
              />
              <div>
                <span>Até 600 caracteres · só neste navegador</span>
                <button type="submit" disabled={!ready}>
                  Guardar anotação →
                </button>
              </div>
            </form>
          </div>
        </section>
      )}
      <div className="closing">
        <p>
          UMA IMAGEM NÃO CONTA TUDO.
          <br />
          <span>MAS ABRE UM BOM COMEÇO.</span>
        </p>
        <Link to="/missao/">Ver o contexto da missão ↗</Link>
      </div>
      {notice && (
        <div className="notice" role="status">
          <span>{notice}</span>
          <button aria-label="Fechar aviso" onClick={() => setNotice("")}>
            ×
          </button>
        </div>
      )}
      {modal && (
        <dialog
          ref={dialog}
          className={modal === "image" ? "image-dialog" : "collection-dialog"}
          aria-labelledby="modal-title"
          onCancel={(e) => {
            e.preventDefault();
            close();
          }}
        >
          <div className="dialog-heading">
            <h2 id="modal-title">
              {modal === "image" && active ? active.code : "MEU RECORTE"}
            </h2>
            <button aria-label="Fechar janela" onClick={close}>
              Fechar ×
            </button>
          </div>
          {modal === "image" && active ? (
            <>
              <div className="zoom-toolbar">
                <label>
                  Ampliação{" "}
                  <input
                    type="range"
                    min={1}
                    max={3}
                    step={0.25}
                    value={zoom}
                    onChange={(e) => setZoom(Number(e.target.value))}
                  />
                  <span>{Math.round(zoom * 100)}%</span>
                </label>
                <p>Role a imagem ampliada para observar os detalhes.</p>
              </div>
              <div
                className="zoom-surface"
                tabIndex={0}
                role="region"
                aria-label="Imagem ampliada com rolagem"
              >
                <img
                  src={`/alunissagem/photos/${active.id}.webp`}
                  alt={active.alt}
                  style={{ width: `${zoom * 100}%`, maxWidth: "none" }}
                />
              </div>
              <p className="source-line">
                {active.caption} · Foto NASA. Ampliação da digitalização
                disponível, sem reconstrução por IA.
              </p>
            </>
          ) : (
            <>
              <p>
                Fotografias e pensamentos que você escolheu guardar. Este
                caderno existe apenas neste navegador.
              </p>
              <div className="collection-list">
                {photos
                  .filter((p) => collection.saved.includes(p.id))
                  .map((p) => (
                    <article key={p.id}>
                      <img
                        src={`/alunissagem/photos/${p.id}-thumb.webp`}
                        alt=""
                        width="100"
                        height="80"
                      />
                      <div>
                        <h3>{p.title}</h3>
                        <p>{collection.notes[p.id] || "Ainda sem anotação."}</p>
                        <button
                          onClick={() => {
                            setQuery("");
                            setPhase("Todas");
                            setSavedOnly(false);
                            select(p.id);
                            close();
                          }}
                        >
                          Voltar à fotografia ↗
                        </button>
                      </div>
                    </article>
                  ))}
              </div>
              {!collection.saved.length && (
                <p className="collection-empty">
                  Seu recorte ainda está em branco. Guarde uma fotografia ou
                  escreva uma anotação para começar.
                </p>
              )}
              <button className="download-button" onClick={download}>
                Baixar meu recorte .txt ↓
              </button>
              <p className="source-line">
                Registro para leitura. Não é um arquivo de restauração.
              </p>
            </>
          )}
        </dialog>
      )}
    </main>
  );
}
