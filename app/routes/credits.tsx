import { photos } from "../../lib/archive";
export const meta = () => [
  { title: "Fontes e créditos — Alunissagem" },
  {
    name: "description",
    content:
      "Procedência das fotografias, referências históricas e condições de uso dos materiais do projeto Alunissagem.",
  },
  {
    tagName: "link",
    rel: "canonical",
    href: "https://gustapaz.github.io/alunissagem/creditos/",
  },
];
export default function Credits() {
  return (
    <main id="main" tabIndex={-1} className="text-page">
      <p className="page-label">A PROCEDÊNCIA FAZ PARTE DA IMAGEM</p>
      <h1>
        Crédito
        <br />
        onde é devido.
      </h1>
      <p className="page-lead">
        São fotografias históricas reais, sem geração por IA, cenários 3D ou
        substituição de conteúdo.
      </p>
      <section>
        <h2>Fotografias</h2>
        <p>
          NASA / NASA History Office / JSC Media Services Center. As seis
          imagens foram obtidas da galeria oficial Apollo 11. Os arquivos locais
          foram apenas redimensionados e convertidos em WebP. O visualizador
          permite escolher o enquadramento, mas a ampliação preserva a imagem
          integral.
        </p>
        <ul className="credit-list">
          {photos.map((p) => (
            <li key={p.id}>
              <span>{p.code}</span>
              <a
                href={`https://www.nasa.gov/wp-content/uploads/static/history/ap11ann/kippsphotos/${p.id}.jpg`}
                target="_blank"
                rel="noreferrer"
              >
                Arquivo de origem ↗
              </a>
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h2>Uso e independência</h2>
        <p>
          Material NASA em geral não é protegido por copyright nos Estados
          Unidos, conforme as diretrizes da agência. Os identificadores, as
          fontes e os créditos estão preservados. Não usamos o logotipo da NASA
          como identidade, nem sugerimos parceria ou endosso.
        </p>
        <a
          href="https://www.nasa.gov/nasa-brand-center/images-and-media/"
          target="_blank"
          rel="noreferrer"
        >
          Diretrizes oficiais de imagens e mídia ↗
        </a>
      </section>
      <section>
        <h2>Referências históricas</h2>
        <p>
          As datas da missão foram conferidas na página oficial Apollo 11. A
          caminhada começou em 21 de julho em UTC, ainda dia 20 nos Estados
          Unidos. Legendas seguem o contexto dos registros originais; datas
          imprecisas permanecem indicadas como mês ou intervalo.
        </p>
        <a
          href="https://www.nasa.gov/mission/apollo-11/"
          target="_blank"
          rel="noreferrer"
        >
          Apollo 11 — NASA ↗
        </a>
      </section>
      <section>
        <h2>Sobre esta demonstração</h2>
        <p>
          Curadoria, textos de observação e interface próprios. A seleção e as
          anotações são locais: não há conta, API, banco ou sincronização. O
          arquivo TXT é um registro de leitura, sem função de restauração. Dados
          de uso não são coletados.
        </p>
        <p>
          Código MIT — Gustavo Paz. Fontes Barlow Condensed e IBM Plex Mono com
          licenças preservadas no repositório. A licença MIT não muda as
          condições dos materiais NASA.
        </p>
      </section>
    </main>
  );
}
