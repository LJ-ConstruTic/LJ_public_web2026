# SEO y despliegue

## Renderizado actual

La versión se mantiene como SPA estática para conservar compatibilidad con el alojamiento existente. `ssr` y `prerender` están desactivados: no se confirmó un runtime Node en One.com ni disponibilidad estable del CMS durante build. El HTML inicial contiene título, descripción, viewport, idioma y tema; cada página actualiza title, description, canonical y Open Graph cuando llega el CMS.

No se declara `Organization`, `Service` o `Product` con datos inventados. Deben generarse solo cuando el CMS entregue razón social, URL, logotipo, contacto y propiedades verificables.

## Compilación

Desde `ljconstrutic-v2`:

```powershell
..\node_modules\.bin\ng.cmd build
```

Salida: `dist/ljconstrutic-v2/browser`. Publique el contenido de esa carpeta en el document root del entorno nuevo. No sustituya producción sin validación y autorización.

## Configuración del hosting

- HTTPS obligatorio.
- Reescribir rutas sin extensión a `/index.html` para deep links.
- Servir archivos existentes antes de la reescritura.
- Cache larga e inmutable para archivos con hash; cache corta para `index.html`, `robots.txt` y `sitemap.xml`.
- MIME correcto para JS, CSS, SVG, WebP y AVIF.
- Compresión Brotli/Gzip.
- CSP que permita el dominio API y, para el formulario, `https://challenges.cloudflare.com` en script/frame cuando Turnstile esté activo.

La redirección `/privated` → `/privacy` es cliente. Conviene añadir 301 en hosting. Una SPA devuelve 200 para rutas desconocidas si el servidor solo hace fallback; configure 404 real cuando One.com lo permita. `not-found` debe llevar `noindex` en una iteración con soporte de respuesta HTTP o prerender.

## Sitemap, canonical y hreflang

Se conserva el sitemap actual con rutas públicas conocidas. Los detalles dinámicos no deben añadirse hasta que la API pueda enumerar slugs publicados. El pipeline recomendado es:

1. Webhook autenticado tras publicación CMS.
2. Obtener únicamente páginas publicadas para los cuatro idiomas.
3. Generar snapshot validado, sitemap, canonical y equivalencias.
4. Construir/prerenderizar.
5. Ejecutar pruebas y publicar de forma atómica.
6. Invalidar CDN.

`hreflang` no se genera todavía porque el contrato no proporciona URL equivalente por idioma. Añadirlo con la misma URL para cuatro idiomas sería incorrecto. Cuando exista el contrato, genere referencias recíprocas y `x-default` a portugués de Angola.

## Actualización editorial

El contenido del navegador cambia por API según TTL (cinco minutos). El HTML inicial, sitemap y metadatos prerenderizados solo cambian al regenerar el build. No confundir ambos ciclos.

## Rollback

Conserve el artefacto anterior y la configuración de hosting. Un despliegue debe ser versionado y atómico. Para revertir, restaure el directorio versionado anterior y purgue únicamente la caché asociada. No modifique base de datos ni API como parte del despliegue frontend.

## Validación antes de release

- Deep links y 404 reales.
- API/CORS/Turnstile en dominio final.
- Canonical y Open Graph por ruta.
- Sitemap contra contenido publicado.
- Navegación con teclado y lectores de pantalla.
- Lighthouse móvil en red/CPU representativas. Los objetivos del proyecto no son resultados garantizados y no se registran como alcanzados sin medición.
