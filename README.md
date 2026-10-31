# Alunissagem

**Antes de ser história, foi um lugar.** Um arquivo fotográfico independente sobre a Apollo 11, com seis fotografias reais do acervo oficial da NASA.

[Explorar o arquivo](https://gustapaz.github.io/alunissagem/)

![Arquivo Alunissagem](docs/arquivo.jpg)

## A experiência completa

- Seis fotografias históricas, com identificadores, contexto e fontes originais.
- Índice em tira de negativos, navegação anterior/próxima, busca sem acentos e filtros combinados por fase e seleção pessoal.
- Ampliação de 100 a 300% com rolagem nativa e controle por teclado.
- Recorte pessoal com fotografias favoritas, anotações de até 600 caracteres e exportação TXT.
- Página da missão com quatro marcos e página de fontes/créditos.
- URLs diretas por fotografia, persistência local e estados vazios.

## Stack e execução

React Router 8 em Framework Mode + React + TypeScript + Vite. Todas as três rotas são pré-renderizadas; runtime SSR desligado. Fontes locais Barlow Condensed e IBM Plex Mono.

```sh
npm ci
npm run dev
npm test
npm run check
npm run typecheck
npm run build
npm run preview
```

Node.js 24. Preview: `http://127.0.0.1:5193/alunissagem/`. `scripts/pages.mjs` normaliza a exportação do React Router para o subdiretório do repositório, incluindo referências de assets. Saída final: `dist/`. O workflow valida e publica apenas arquivos estáticos no GitHub Pages, sem servidor ou faturamento.

## Fotografias reais, conteúdo verificável

Fotografias: NASA / NASA History Office / JSC Media Services Center, obtidas da [galeria oficial Apollo 11](https://www.nasa.gov/wp-content/uploads/static/history/ap11ann/kippsphotos/apollo.html). Imagens locais redimensionadas e convertidas para WebP, sem geração, restauração por IA ou alteração de conteúdo. A resolução reflete as digitalizações disponíveis; zoom não cria detalhes novos.

A procedência, a política de uso, os hashes dos originais e as conversões estão em [docs/assets.json](docs/assets.json). As [diretrizes NASA](https://www.nasa.gov/nasa-brand-center/images-and-media/) informam que seu conteúdo em geral não é protegido por copyright nos Estados Unidos, com exceções e restrições de marcas e pessoas. Não usamos a marca NASA como identidade nem sugerimos endosso. Foram escolhidas imagens sem rostos identificáveis. O conteúdo histórico é referenciado; os textos de observação são autorais.

## Dados locais e serviços mockados

Não há conta, API de aplicação, banco, analytics ou sincronização. O acervo é um conjunto estático de dados reais; seleção e anotações são serviços locais demonstrativos. O armazenamento é validado antes da restauração. Texto digitado não é interpretado como HTML. Limpar dados do site remove o recorte. O TXT é um registro para leitura, sem importação/restauração.

## Design, validação e licença

[Direção visual](docs/design.md) · [Validação](docs/validacao.md).

Código e textos próprios: MIT, Gustavo Paz. As fontes e dependências mantêm suas licenças; documentos das fontes estão em `docs/`. A licença do código não substitui as condições das fotografias e não implica parceria com a NASA.
