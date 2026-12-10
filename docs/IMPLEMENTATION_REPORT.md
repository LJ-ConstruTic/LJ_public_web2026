# Informe de implementación visual

Fecha: 10-12-2026.

## Baseline

- Angular 20.3.16, SPA, API/CMS remoto y cuatro idiomas (`pt`, `es`, `en`, `umb`).
- Build inicial correcto: 953,78 kB iniciales, con aviso de presupuesto y un import `RouterLink` no usado.
- Recursos locales: logo oficial, tres imágenes de hero, una de noticias y cuatro imágenes de trabajos ilustrativos.
- La API remota no fue accesible desde este entorno (`connect EACCES 79.143.90.204:443`).

## Cambios realizados

- La portada destaca oCuBo6D como producto CRM/ERP en desarrollo cuando existe como producto publicado en el bloque CMS `our-products`; reutiliza sus datos y recurso visual y evita duplicarlo en la rejilla general.

- Nuevo sistema de color corporativo azul noche/azul técnico/turquesa, espaciado, tipografía del sistema, radios, sombras y tema oscuro.
- Cabecera responsive, hero editorial, cards de servicios/productos, presentación institucional, objetivos, contacto, footer, estados de carga y foco renovados.
- Hero conectado correctamente al `media` de cada hijo CMS. Las imágenes locales solo aparecen si el CMS no entrega diapositivas.
- Retirada de proyectos, nombres y testimonios ficticios incrustados en la portada. El contenido visible vuelve a depender del CMS.
- Skip link, idioma HTML inicial, título, descripción, theme color, dimensiones del logo y respeto de movimiento reducido.
- Página 404 responsive en portugués, español e inglés; Umbundu usa el fallback portugués hasta revisión humana.
- Conservación de Montserrat/Open Sans como identidad tipográfica existente y eliminación del import Angular no usado.
- Inventario y briefing de fotografía real en `docs/IMAGE_ASSETS.md`.

## Validación

| Comando | Resultado |
|---|---|
| `npm.cmd run build` (antes) | correcto; 953,78 kB; dos avisos |
| `npm.cmd run build` (después) | correcto; 971,01 kB; solo aviso de presupuesto |
| `npm.cmd test -- --watch=false --browsers=ChromeHeadless` | bundle de test compila; no hay specs detectadas y Chrome no inicia por fallo GPU del entorno |
| petición local `/v2/languages` | no verificable; proxy devuelve 500 por bloqueo de red EACCES |

La revisión visual automatizada en navegador quedó bloqueada porque el host de acceso al navegador no estaba disponible y la página no puede recibir contenido del CMS desde la red del entorno. No se publicaron cambios ni se modificó infraestructura.

## Riesgos y próximos pasos

1. Validar visualmente con la API autorizada en 360, 768, 1440 y 1920 px, ambos temas y cuatro idiomas.
2. Sustituir fallbacks por fotografía real aprobada, confirmar licencias y optimizar `reabilitacao.jpg` (483 kB).
3. Migrar textos de interfaz todavía incrustados (cookies, validación y estados) al sistema i18n/CMS.
4. Implementar SEO dinámico y sitemap editorial.
5. Investigar el bundle inicial y registrar correctamente la autenticación pública si la API la exige.
