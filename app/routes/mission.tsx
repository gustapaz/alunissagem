import { Link } from "react-router";
import { events } from "../../lib/archive";
export const meta = () => [
  { title: "A missão — Alunissagem" },
  {
    name: "description",
    content:
      "Quatro marcos da Apollo 11, de 16 a 24 de julho de 1969, com referências oficiais da NASA.",
  },
  {
    tagName: "link",
    rel: "canonical",
    href: "https://gustapaz.github.io/alunissagem/missao/",
  },
];
export default function Mission() {
  return (
    <main id="main" tabIndex={-1} className="mission-page">
      <div className="page-label">CONTEXTO / APOLLO 11</div>
      <h1>
        Oito dias.
        <br />
        <em>Uma nova perspectiva.</em>
      </h1>
      <p className="page-lead">
        As fotografias são fragmentos de uma viagem real. Esta linha do tempo
        ajuda a colocar cada olhar no caminho.
      </p>
      <div className="timeline">
        {events.map((e) => (
          <article key={e.day}>
            <div className="event-date">
              <b>{e.day}</b>
              <span>
                {e.month}
                <br />
                1969
              </span>
            </div>
            <div>
              <h2>{e.title}</h2>
              <p>{e.text}</p>
            </div>
          </article>
        ))}
      </div>
      <div className="mission-bottom">
        <img
          src="/alunissagem/photos/6574.webp"
          alt="Módulo lunar Eagle em voo sobre a Lua."
          width="800"
          height="800"
          loading="lazy"
        />
        <div>
          <p className="page-label">OS TRÊS, EM UMA MISSÃO</p>
          <h2>
            Armstrong.
            <br />
            Aldrin.
            <br />
            Collins.
          </h2>
          <p>
            O pouso e a caminhada fazem parte de uma operação maior. Na órbita,
            no módulo e na Terra, o trabalho era coletivo.
          </p>
          <a
            href="https://www.nasa.gov/mission/apollo-11/"
            target="_blank"
            rel="noreferrer"
          >
            Ler a história na NASA ↗
          </a>
          <Link to="/">Voltar às fotografias →</Link>
        </div>
      </div>
    </main>
  );
}
