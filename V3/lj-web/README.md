# LJConstruTic Corporate Edition V3

Node 22.12+ (ou 20.19+), npm. Execute `npm install`, `npm start`, abra http://localhost:4200. `npm run build` gera dist/web/browser. Não inclui node_modules.

## Edição
- Textos: public/i18n/*.json. Umbundu aguarda revisão humana; fallback português.
- API futura: public/config.json, provider api e apiBaseUrl; GET /translations/{language}, objeto JSON plano com as mesmas chaves. Sem segredos no config público.
- Estilos: src/styles.css. Imagens: public/images. SVG técnicos originais são placeholders; substituir por fotografias autorizadas, mantendo caminhos ou alterando template.
- Simulador: valores fictícios em src/app/app.ts, não publicar como preços reais. Exportação abre cliente de email sem destinatário; não envia nem guarda dados. Configurar destinatário e backend antes de produção. Instalação privada é apenas exemplo mensal, não modelo comercial aprovado.
- Próximos passos: rotas localizadas, prerendering SEO, CMS, formulários reais, simuladores adicionais, testes automatizados, fontes locais e tradução umbundu.

## Recursos sugeridos
hero: fotografia documental de edifício contemporâneo em Angola, luz natural, 2400x1350 WebP; construção: obra real com EPI, 1200x900; tecnologia: técnico em escritório real, 1200x900; produto: capturas reais do oCuBo6D, sem dados pessoais, 1600x1000. Sem brilho, neón, gradientes ou texto embutido. Não apresentar imagens ilustrativas como projetos executados.

## Revisão V3.1
Em Windows, executar start-windows.cmd para instalar dependências e abrir a aplicação. A compilação não foi validada neste ambiente: os pacotes Angular não estão disponíveis na cache npm. É necessária ligação ao registry npm para instalar.
