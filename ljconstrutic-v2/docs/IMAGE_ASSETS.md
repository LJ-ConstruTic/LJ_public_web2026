# Recursos visuales

## Inventario actual

| Clave | Archivo | Dimensiones/peso | Uso | Origen/licencia | Estado |
|---|---|---:|---|---|---|
| `brand.logo` | `public/img/logo_v3.svg` | SVG, 13.2 KB | cabecera/pie | repositorio existente; confirmar licencia corporativa | existing |
| `preview.hero.construction` | `public/img/carrusel/construcao.jpg` | 1672×941, 229.5 KB | solo fixture de desarrollo | repositorio existente; confirmar autorización | existing |
| `preview.technology` | `public/img/carrusel/informatica.jpg` | 1672×941, 233.6 KB | solo fixture de desarrollo | repositorio existente; confirmar autorización | existing |
| `preview.editorial` | `public/img/carrusel/reabilitacao.jpg` | 1672×941, 471.8 KB | solo fixture de desarrollo; supera el objetivo de peso | repositorio existente; confirmar autorización | existing |
| `fallback.image` | `public/img/image-placeholder.svg` | escalable | ausencia de recurso | SVG original de marca | approved |

Las cuatro imágenes `trabalho-realizado/*.jpg` se conservan para no romper referencias, pero no se publican en la nueva página: el código anterior las describía como ejemplos ilustrativos y no existe verificación de proyectos/clientes.

`public/img/new.jpg` se conserva para compatibilidad con el proyecto de origen, pero queda excluido de las composiciones: es una captura de la web anterior, no un recurso editorial. Las imágenes de preview reciben un tratamiento común de saturación/contraste y recortes 16:9 o 16:11; el CMS deberá sustituirlas por material real autorizado.

## Recursos propuestos

| Clave | Archivo/dimensiones | Peso objetivo | Brief y zona segura | Alt/estado | Estado |
|---|---|---:|---|---|---|
| `home.hero.desktop` | `home-hero.webp`, 1920×1080 | ≤350 KB | Fotografía real autorizada de ingeniería/construcción en Angola; contraste controlado; sujeto a la derecha y 45 % izquierdo libre para texto; sin texto incrustado | alt pendiente por idioma | pending_upload |
| `home.hero.mobile` | `home-hero-mobile.webp`, 900×1200 | ≤250 KB | Recorte vertical real del mismo proyecto; sujeto centrado abajo; 30 % superior libre | alt pendiente | pending_upload |
| `services.construction` | `construction.webp`, 1200×800 | ≤150 KB | Obra civil real, EPI correcto, geometría estructural, luz natural; sin marcas de terceros | alt pendiente | proposed |
| `services.technology` | `technology.webp`, 1200×800 | ≤150 KB | Infraestructura o equipo real de LJConstruTic; pantallas sin datos personales | alt pendiente | proposed |
| `company.team` | `company-team.webp`, 1200×800 | ≤180 KB | Fotografía real de plantilla con consentimiento; ambiente profesional, composición horizontal | alt pendiente | pending_upload |
| `products.ocubo.dashboard` | `ocubo-dashboard.webp`, 1600×1000 | ≤220 KB | Captura real anonimizada de oCuBo6D; datos ficticios claramente rotulados; área clave centrada | alt pendiente | pending_upload |
| `projects.cover` | `project-cover.webp`, 1200×800 | ≤150 KB | Proyecto real con autorización y ficha verificable; evitar personas identificables | alt pendiente | pending_upload |
| `social.default` | `social-cover.webp`, 1200×630 | ≤180 KB | Composición de marca navy/turquesa con logotipo y arquitectura abstracta; zona segura central 1000×500 | decorativa | proposed |

## Registro en la API

1. Genere WebP y, si el servidor negocia formato, AVIF; mantenga original de archivo.
2. Suba al almacenamiento aprobado, nunca mediante hotlink.
3. Registre la clave estable, URL HTTPS, MIME, ancho, alto, rol (`cover`, `desktop`, `mobile`, `social`) y orden.
4. Asocie el `MediaItem` al bloque CMS.
5. Añada `altText` por idioma y publique la versión.

La plantilla ya usa dimensiones, lazy loading fuera del hero y prioridad en LCP. `srcset`/`picture` debe añadirse cuando el contrato de medios exponga variantes en vez de adivinar sufijos de URL.
