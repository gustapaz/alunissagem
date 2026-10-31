import {
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  NavLink,
  useLocation,
} from "react-router";
import { useEffect } from "react";
import "./style.css";
export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#e7e5dd" />
        <link rel="icon" href="/alunissagem/favicon.svg" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}
export default function Root() {
  const location = useLocation();
  useEffect(() => {
    document.getElementById("main")?.focus({ preventScroll: true });
  }, [location.pathname]);
  return (
    <>
      <a className="skip" href="#main">
        Pular para o conteúdo
      </a>
      <header className="masthead">
        <NavLink to="/" className="brand">
          ALUNISSAGEM<span>ARQUIVO FOTOGRÁFICO / 1969</span>
        </NavLink>
        <nav aria-label="Navegação principal">
          <NavLink to="/" end>
            As imagens
          </NavLink>
          <NavLink to="/missao/">A missão</NavLink>
          <NavLink to="/creditos/">Fontes & créditos ↗</NavLink>
        </nav>
      </header>
      <Outlet />
      <footer>
        <p>UM OLHAR DE HOJE. FOTOGRAFIAS DE 1969.</p>
        <span>Projeto independente · fotografias NASA</span>
        <a
          href="https://github.com/gustapaz/alunissagem"
          target="_blank"
          rel="noreferrer"
        >
          Gustavo Paz · código ↗
        </a>
      </footer>
    </>
  );
}
export function ErrorBoundary() {
  return (
    <main className="text-page" id="main">
      <h1>Este quadro não está no arquivo.</h1>
      <p>Use a navegação para voltar às fotografias.</p>
      <a href="/alunissagem/">Voltar ao arquivo →</a>
    </main>
  );
}
