# Validação

12 testes Vitest aprovados: catálogo, marcos, busca, filtros combinados, recorte, exportação e rejeição de dados corrompidos. TypeScript estrito aprovado. Build com três páginas pré-renderizadas e normalização do subdiretório aprovado.

Revisão em navegador: navegação de fotos, seleção, anotação, persistência após reload, texto com marcação mantido literal e exportação TXT conferida em disco. Link direto `?foto=5880` restaurado. Zoom até 300% pelo teclado; Escape fecha a janela. Busca sem resultado e filtros de fase/recorte conferidos. Navegação à missão e refresh direto da rota aprovados.

Desktop, 768, 390 e 320 px conferidos, incluindo ampliação no menor formato. As medições DOM não mostraram rolagem horizontal acidental. Fontes, fotografias e scripts locais. Npm audit não reportou vulnerabilidades na instalação utilizada.

Limites: sem medição Lighthouse ou auditoria formal por leitor de tela. Fotografias vêm de digitalizações históricas de resolução limitada. Nenhum zoom gera informação ausente no original. Seleção e anotações não sincronizam entre dispositivos.
