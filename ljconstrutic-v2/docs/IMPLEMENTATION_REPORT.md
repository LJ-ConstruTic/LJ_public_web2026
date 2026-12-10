# Informe de implementación

Fecha: 2026-12-10. Carpeta nueva: `ljconstrutic-v2`. La aplicación original no fue sobrescrita ni publicada.

## Baseline verificado

- Angular CLI/build 20.3.16, Angular 20.3.x, TypeScript 5.9.
- SPA estática (`ssr: false`, `prerender: false`).
- API desarrollo `/v2`; producción `https://ap-v2-1.ljconstrutic.com/v2`.
- Contratos: idiomas, páginas/secciones/bloques/medios, formulario y metadatos ETag.
- Rutas públicas inventariadas en `app.routes.ts` y `sitemap.xml`.
- Idiomas existentes: `pt`, `es`, `en`, `umb`.
- Build original: correcto; bundle inicial 953.78 kB (transferencia estimada 216.16 kB).
- Avisos originales: presupuesto inicial excedido en 453.78 kB y `RouterLink` sin usar en `FooterComponent`.
- No se encontraron archivos `*.spec.ts`, E2E ni documentación de esquema SQL/API adicional.
- El código original incorporaba proyectos/testimonios ilustrativos hardcodeados; la nueva versión no los publica.

## Cambios realizados

- Arquitectura standalone y lazy, sin PrimeNG en el camino crítico.
- Diseño corporativo responsive con cabecera, menú móvil, progreso, tema, hero, secciones CMS, oCuBo6D, contacto, pie y 404.
- Registro permitido de bloques, compatibilidad con claves legacy y omisión segura de desconocidos.
- Normalización tipada, límite de anidación, filtros de visibilidad y validación de protocolos.
- Caché por idioma/slug, TTL, deduplicación, timeout y reintento solo para GET seguro.
- Cuatro idiomas; fallback portugués visible y pendientes Umbundu inventariados.
- Formulario real `/contact-requests`, honeypot, Turnstile de producción, estados y conservación de datos en error.
- SEO runtime: title, description, canonical y Open Graph.
- Fixture de desarrollo aislado; desactivado por configuración de producción.
- Placeholder SVG original e inventario de activos.
- Diez pruebas unitarias para orden/visibilidad CMS, registro, URLs y fallback.
- Revisión visual de armonía: paleta consolidada en azul tinta/azul corporativo/turquesa, tipografía de sistema realmente disponible y tratamiento fotográfico consistente.
- Retirada de `new.jpg` de la composición por ser una captura de la web anterior; se mantiene el archivo para no romper referencias heredadas.

## Resultados

| Comprobación | Resultado |
|---|---|
| `ng build` original | pasa con 2 avisos |
| `ng build` V2 | pasa, sin avisos |
| bundle inicial V2 | 289.18 kB raw / 81.77 kB estimados |
| reducción raw inicial | 664.60 kB, aproximadamente 70 % |
| Karma/Jasmine | 15/15 tests correctos |
| HTTP local `http://127.0.0.1:4210/` | 200, título `LJConstruTic` |
| Lighthouse/Core Web Vitals | no medidos; no se inventan cifras |
| revisión visual CUA | bloqueada: host de navegador no disponible |
| API remota desde terminal | bloqueada por restricción de red del entorno |

ChromeHeadless necesitó el launcher `ChromeHeadlessSafe` porque el proceso GPU del entorno fallaba antes de arrancar Jasmine. Con GPU desactivada, la suite completó 10/10.

## Riesgos y pendientes

1. Validar visualmente escritorio (1440 px), tablet, 320/375 px y modo oscuro en un navegador disponible.
2. Probar la API real, CORS y Turnstile desde el dominio final. No se pudo comprobar respuesta CMS ni formulario en esta sesión.
3. Confirmar si el backend requiere autenticación pública JWT; el proyecto original contiene servicios de login pero no registra el interceptor.
4. Confirmar contratos de publicación, slugs traducidos, navegación dinámica, preview, versiones y auditoría.
5. Revisar todas las traducciones Umbundu con hablante competente.
6. Sustituir recursos de preview por fotografías/capturas reales autorizadas registradas en API.
7. Añadir plantillas completas para gallery, statistics, testimonials, certifications, video, downloads y jobs antes de utilizarlas editorialmente.
8. Definir prerender/webhook solo después de confirmar disponibilidad CMS en build y capacidades del hosting.
9. Ejecutar auditoría Lighthouse y pruebas E2E contra un entorno autorizado.

## Corrección de disponibilidad y medios

- El host configurado `ap-v2-1.ljconstrutic.com` resolvió a `79.143.90.204`, pero no aceptó conexiones TCP en 80 ni 443 durante la comprobación. El backend no está contenido en este repositorio y no se modificó ni reinició.
- El proxy de desarrollo devuelve ahora JSON con estado `502` y código `CMS_UPSTREAM_UNAVAILABLE`; el fixture sigue limitado al entorno de desarrollo.
- La cabecera tiene fondo estable, posición fija y menú mínimo traducido cuando el CMS no entrega `page-menu`.
- Las imágenes conservan proporción, utilizan sus dimensiones CMS reales y cambian a un placeholder local si la URL falla.
- Se añadió una prueba específica que demuestra que el menú permanece disponible sin respuesta del CMS.
- Se comparó `../src` y se portó su patrón de conexión: token de base URL, transporte común, endpoints bootstrap/slug/route, `HttpClient` con `fetch` y normalización de errores.
- Cuatro pruebas HTTP verifican método, URL, parámetros y cuerpo de las llamadas reales.

## Decisiones

- Se creó una segunda carpeta porque el usuario lo pidió explícitamente; no se tocó el árbol `src` original.
- Se mantuvo Angular y la API/CMS existentes.
- No se añadió infraestructura, dependencia, migración SQL ni publicación.
- El contenido editorial de preview está marcado por entorno y no entra en producción.
