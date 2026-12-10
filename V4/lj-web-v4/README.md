# LJConstruTic Corporate V4
Web institucional Angular 20, independente. Node 22.12+ (22.x).

```bash
npm install
npm start
npm run build
```
Abrir http://localhost:4200. Produção: dist/web/browser. Configurar fallback SPA para index.html no alojamento.

Rotas: /, /empresa, /construcao, /tecnologia, /servicos, /produtos, /ocubo6d, /projectos, /simuladores, /simuladores/ocubo6d, /noticias, /carreiras, /contactos, /orcamento, /privacidade e 404.

Traduções: public/i18n; pt-AO, es, en completos para os textos principais; umb vazio deliberadamente, com aviso e fallback português. API futura: public/config.json, provider=api e apiBaseUrl, GET /translations/{language}, dicionário JSON plano. Não inserir segredos. Recursos SVG provisórios em public/images. Substituir por fotografias autorizadas. Fontes Rubik e Source Sans 3 previstas, fallback Arial até instalar fontes licenciadas localmente.

Simulador: preços fictícios, exportação TXT local. Formulário: exportação TXT local, sem envio. Portfólio, notícias e vagas não inventados. Revisar textos, preços, contactos, política legal e SEO antes de publicar. SSR/SSG não implementado. Compilação depende de npm; ver estado de validação na resposta.
