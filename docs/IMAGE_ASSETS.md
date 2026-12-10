# Inventario y plan de imágenes

La fotografía debe parecer trabajo real, no publicidad genérica generada. Priorizar archivos propios de LJConstruTic, con autorización escrita de personas, clientes, obras y pantallas. No incrustar texto en las imágenes. Registrar cada archivo en el gestor de recursos de la API y asociarlo al `media` del bloque correspondiente; no añadir nuevas URLs fijas en Angular.

## Recursos existentes

| Clave | Archivo | Dimensiones | Peso | Uso actual | Estado/licencia |
|---|---|---:|---:|---|---|
| `home.hero.construction` | `public/img/carrusel/construcao.jpg` | 1672×941 | 235 kB | fallback hero | `existing`; origen/licencia por confirmar |
| `home.hero.renovation` | `public/img/carrusel/reabilitacao.jpg` | 1672×941 | 483 kB | fallback hero | `existing`; optimización y licencia pendientes |
| `home.hero.technology` | `public/img/carrusel/informatica.jpg` | 1672×941 | 239 kB | fallback hero | `existing`; origen/licencia por confirmar |
| `news.cover.default` | `public/img/new.jpg` | 1238×924 | 180 kB | noticia actual | `existing`; origen/licencia por confirmar |
| `brand.logo.primary` | `public/img/logo_v3.svg` | vector | 13 kB | cabecera/pie | `existing`; logo oficial |

Las cuatro imágenes de `public/img/trabalho-realizado/` ya no se muestran: estaban acompañadas de proyectos ficticios. Conservarlas hasta que el propietario confirme origen, proyecto, derechos y datos editoriales reales.

## Tomas recomendadas

| Clave propuesta | Formato/dimensiones | Peso objetivo | Dirección fotográfica | Alt / estado |
|---|---|---:|---|---|
| `home.hero.desktop` | AVIF/WebP 1920×1080 | ≤350 kB | Obra real en Angola al amanecer; estructura y técnico con EPI vistos de forma natural; 45% izquierdo con poco detalle para el titular; luz cálida, color documental, sin pose publicitaria | localizado en CMS; `pending_upload` |
| `home.hero.mobile` | AVIF/WebP 900×1200 | ≤260 kB | Recorte vertical de la misma sesión; sujeto en tercio superior; zona segura inferior para texto | localizado en CMS; `pending_upload` |
| `services.construction` | AVIF/WebP 1200×800 | ≤150 kB | Equipo LJ en inspección real, planos o estación total; EPI correcto; entorno identificable pero sin logotipos de terceros | revisión legal; `pending_upload` |
| `services.technology` | AVIF/WebP 1200×800 | ≤150 kB | Profesional trabajando con infraestructura o software real de la empresa; pantalla sin datos personales; luz natural, no neón | revisión de privacidad; `pending_upload` |
| `company.team` | AVIF/WebP 1600×1067 | ≤220 kB | Retrato ambiental del equipo real en oficina/obra; personas interactuando, no fila frontal; vestuario coherente | consentimiento y alt pendientes |
| `products.ocubo.dashboard` | WebP 1600×1000 | ≤220 kB | Captura real anonimizada de oCuBo6D en contexto de portátil; UI nítida; sin datos de cliente | aprobación de producto; `pending_upload` |
| `projects.cover` | AVIF/WebP 1200×800 | ≤150 kB | Fotografía real antes/después o detalle final; conservar líneas verticales; fecha, lugar y autorización documentados | datos de proyecto pendientes |
| `social.default` | WebP 1200×630 | ≤180 kB | Composición del logo sobre textura real de hormigón/planos, con contraste y zona segura central | `proposed` |
| `fallback.image` | SVG | ≤12 kB | Geometría técnica neutra basada en marca; sin simular personas u obra | `proposed` |

## Especificación de carga

1. Exportar fotografía máster en sRGB, sin metadatos personales.
2. Crear variantes 480, 768, 1200 y 1920 px cuando corresponda; conservar ancho y alto en la respuesta `Media`.
3. Registrar clave, rol, MIME, ancho, alto, alt por idioma y licencia/origen en el recurso real de la API.
4. Asociar el recurso al bloque publicado. El hero lee primero el `media` del hijo; cards de servicio/producto leen el primer `media` del bloque.
5. Verificar encuadre a 360, 768, 1440 y 1920 px. Las imágenes fuera del primer viewport deben usar lazy loading.

No se recomienda generar fotos sintéticas de trabajadores u obras: contradice la búsqueda de autenticidad. Si se usa IA para una composición conceptual, etiquetarla como conceptual y no presentarla como proyecto ejecutado.
