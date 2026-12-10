# SEO y despliegue

## Situación actual

- Build de producción: `npm.cmd run build`; salida `dist/construtic/browser` dentro del output de Angular.
- Aplicación SPA con `ssr: false` y `prerender: false`.
- Apache redirige deep links a `index.html` con `public/.htaccess`.
- `robots.txt` permite rastreo y declara `https://ljconstrutic.com/sitemap.xml`.
- El sitemap actual contiene rutas estáticas, pero no variantes lingüísticas ni detalles dinámicos.

`src/index.html` define título, descripción, idioma inicial `pt-AO`, viewport y color de tema. Los metadatos de `Page.seo` aún no se aplican dinámicamente.

## Despliegue seguro

1. Ejecutar build y tests; no desplegar si el build falla o no hay contenido público válido.
2. Verificar `environment.prod.ts`, CSP de `.htaccess`, Turnstile y conectividad HTTPS con la API.
3. Copiar el artefacto de navegador al hosting conservando `.htaccess`, `robots.txt`, sitemap e imágenes.
4. Probar `/`, deep links, 404, formulario, selector de idioma, modo oscuro y políticas.
5. Rollback: conservar el artefacto anterior versionado y restaurarlo completo; el frontend no ejecuta migraciones de datos.

## Evolución recomendada

Antes de activar SSG, confirmar que la API está disponible de forma reproducible durante el build y definir snapshot/versionado. Un webhook de publicación puede lanzar build, regenerar HTML/sitemap y purgar caché. La actualización por API en el navegador es inmediata según sesión, pero el HTML prerenderizado solo cambia tras regenerar.

Por cada página publicada generar title, description, canonical, hreflang recíproco (`pt-AO`, `es`, `en`, `umb`) y `x-default`, Open Graph y sitemap. No indexar preview, borradores, errores ni 404. Añadir datos estructurados solo con información verificable.

## Verificación pendiente

No se ejecutó Lighthouse ni se midieron Core Web Vitals porque la API fue bloqueada en el entorno local. El bundle inicial avisa a 965,97 kB; la prioridad técnica es reducir PrimeNG/tema global y revisar la carga inicial antes de declarar objetivos de rendimiento alcanzados.
