# AGENTS.md — LJConstruTic Web V2.0

## 1. Misión y alcance

Actúa como arquitecto de software, desarrollador Angular senior y especialista en UX/UI, CMS, internacionalización, accesibilidad y SEO. Evoluciona https://ljconstrutic.com/ hacia una web corporativa moderna de construcción civil y soluciones tecnológicas, preparada para crecer durante años. No crees una maqueta aislada: implementa sobre el proyecto existente, con datos reales de sus APIs. Mantén la identidad de LJConstruTic y presenta oCuBo6D como producto propio cuando el contenido esté aprobado.

## 2. Reglas obligatorias antes de modificar código

- Lee los AGENTS.md existentes, README, package.json, angular.json, configuración de entornos, rutas, servicios, modelos, estilos, pruebas y documentación de API. Respeta las instrucciones de ámbito más específico. Si este documento se incorpora a un AGENTS.md existente, fusiona las reglas sin eliminar las anteriores.
- Identifica la versión real de Angular (se espera Angular 20), el mecanismo de renderizado, alojamiento, contratos de API, CMS, traducciones, recursos, autenticación y formularios. No supongas endpoints ni columnas. Examina el esquema disponible, incluida `cms.block_translation` si existe.
- Documenta el estado inicial, dependencias, funcionalidades, URLs públicas, idiomas y resultados de build/test. Identifica cambios necesarios y riesgos antes de implementar.
- Conserva funcionalidades, identificadores, enlaces, datos, traducciones y contratos existentes. No migres a React ni sustituyas el CMS. No borres trabajo ajeno ni ejecutes operaciones destructivas. No publiques en producción sin autorización.
- Implementa por fases pequeñas verificables. No te limites a redactar recomendaciones: modifica el código, ejecuta las comprobaciones disponibles y documenta lo que no puedas verificar.

## 3. Arquitectura y crecimiento

Usa la organización existente; la siguiente es una referencia adaptable, no una obligación de mover archivos:

```text
src/app/
  core/             # API, configuración, errores, caché, idioma, SEO
  shared/           # UI, directivas, pipes, utilidades
  layout/           # cabecera, navegación, pie, shell
  features/         # empresa, servicios, productos, proyectos, carreras...
  cms/              # modelos, adaptadores, registro y renderizado de bloques
  design-system/    # tokens, temas y componentes visuales
```

Separa transporte HTTP, adaptación de DTO, estado, presentación y lógica de negocio. Usa componentes standalone si encajan con el proyecto, carga diferida por rutas, tipado estricto, signals/RxJS según el patrón existente y servicios con responsabilidades claras. Evita suscripciones sin limpieza, peticiones duplicadas y dependencias circulares. No introduzcas librerías sin justificar necesidad, licencia y coste de mantenimiento.

## 4. CMS y edición sin recompilar

La API existente es la fuente de verdad para contenido editorial, traducciones y recursos. No dupliques el CMS con archivos JSON estáticos ni incrustes textos comerciales en plantillas. Mantén únicamente configuración técnica y fallback mínimo de interfaz en código.

El objetivo es poder crear, editar, ordenar, activar, desactivar y publicar páginas y bloques desde el CMS existente sin modificar Angular, dentro del catálogo de componentes soportados. Una nueva clase de componente sí puede requerir desarrollo y despliegue.

Reutiliza el modelo de páginas, secciones, bloques padre/hijo, claves estables, orden, propiedades JSON, estado y recursos. Define adaptadores tipados para los contratos reales. El siguiente ejemplo es conceptual, no una nueva API obligatoria:

```ts
interface CmsBlock {
  key: string;
  type: string;
  order: number;
  properties: Record<string, unknown>;
  children?: CmsBlock[];
}
```

Crea un registro explícito de tipos permitidos: hero, rich-text, service-grid, product-showcase, gallery, project-grid, statistics, timeline, faq, testimonials, certifications, contact, call-to-action, video, downloads, jobs y bloques existentes. Cada tipo tendrá propiedades validadas, variantes visuales limitadas y documentación para editores. No ejecutes código, HTML arbitrario, estilos arbitrarios ni nombres de componentes provenientes del CMS. Sanitiza contenido enriquecido y valida URLs y protocolos. Nunca uses bypass de seguridad para contenido no confiable.

Soporta secciones reutilizables, composición anidada con límites, navegación dinámica, slugs, orden, visibilidad y estados vacíos. Un bloque desconocido no debe romper la página: registra diagnóstico y omítelo de forma segura. No muestres borradores en la web pública. Si faltan capacidades de edición, documenta las extensiones mínimas compatibles; no inventes un backend operativo. Propón vista previa autenticada, publicación, versionado, auditoría y restauración si no existen. Cualquier migración SQL será incremental, revisable, idempotente cuando proceda y con estrategia de reversión; no se ejecutará contra producción sin permiso.

## 5. Internacionalización obligatoria

| Idioma | Código de referencia |
|---|---|
| Portugués de Angola | pt-AO |
| Español | es |
| Inglés | en |
| Umbundu | umb |

Los códigos son referencias BCP 47: conserva los identificadores reales de la API y crea un mapeo si difieren. Portugués de Angola es el fallback propuesto, salvo que el sistema ya tenga otro definido. Centraliza el catálogo de idiomas para añadir otros sin duplicar componentes.

- Traduce navegación, páginas, botones, formularios, validaciones, mensajes de error, estados vacíos, accesibilidad, metadatos, textos alternativos y pies de imágenes.
- Conserva la página equivalente al cambiar de idioma; usa identificadores estables y slugs traducidos cuando estén soportados. Persiste la preferencia sin impedir enlaces directos. Actualiza `html lang` y el título de la página.
- Usa Intl para fechas, números y moneda AOA, con fallback de locale compatible cuando el runtime no soporte umbundu. No supongas que todos los locales están disponibles.
- Define fallback por clave y registra traducciones faltantes. No sobrescribas traducciones válidas. Las nuevas traducciones umbundu requieren revisión de un hablante competente; no presentes traducciones inventadas como definitivas. Mantén el estado pendiente en el CMS o en un informe editorial.
- Evita banderas como único identificador de idioma. Usa Português, Español, English y Umbundu. Prueba textos largos, diacríticos, navegación y formularios en los cuatro idiomas.

## 6. Sistema visual corporativo

Conserva el logotipo oficial, sus proporciones y variantes existentes. Dirección visual: ingeniería contemporánea, confianza, precisión, innovación y claridad. No imites literalmente otra marca.

Tokens propuestos (ajusta al sistema existente y verifica contraste):

| Token | Valor inicial |
|---|---|
| Primary | #141269 |
| Deep navy | #0C1026 |
| Technology blue | #343CA0 |
| Accent | #76E1DB |
| Neutral | #6A6A6A |
| Light surface | #F4F6FA |
| White | #FFFFFF |

Usa aproximadamente 60/30/10 como guía compositiva, no como regla rígida. Turquesa para acentos, no texto de bajo contraste sobre blanco. Manrope para títulos e Inter para interfaz como propuesta; reutiliza tipografías existentes si ofrecen mejor coherencia. Fuentes locales con licencia adecuada y cobertura de caracteres. Centraliza tokens CSS/SCSS: colores semánticos, espaciado, tipografía, radios, sombras, capas, breakpoints, foco y movimiento. Modo claro/oscuro coherente si ya existe o puede incorporarse sin regresiones; respeta preferencia del usuario.

Diseña cabecera responsive, menú accesible, breadcrumbs, botones primarios/secundarios, tarjetas, iconos consistentes, formularios, skeletons, avisos, galerías, tablas, paginación, CTA y pie. Evita exceso de tarjetas, sombras, degradados y animaciones. Prioriza jerarquía, espacio en blanco y fotografías de calidad. Usa animaciones discretas y respeta prefers-reduced-motion.

## 7. Páginas y composición

Conserva las rutas reales y amplía mediante CMS; los nombres siguientes son conceptuales. Si cambias una URL pública, prepara redirección permanente y actualiza enlaces.

Inicio: cabecera con navegación e idiomas; hero con mensaje «Construímos soluções. Transformamos o futuro.» como propuesta editorial; CTA de presupuesto y servicios; dos áreas de negocio; presentación institucional; servicios destacados; producto oCuBo6D; proyectos reales; ventajas verificables; noticias si existen; CTA final y pie corporativo.

Empresa: historia, misión, visión, valores, equipo, presencia local, documentación y certificaciones vigentes. No inventes año de fundación, cifras, clientes, testimonios, acreditaciones ni contactos.

Construcción civil: catálogo de servicios, fichas individuales, metodología, galerías, proyectos y presupuesto. TIC: desarrollo de software, soporte, infraestructura, equipos y digitalización. Productos: ficha oCuBo6D, funcionalidades reales, demostración y modalidades comerciales aprobadas. Proyectos: filtros por sector, ficha con alcance, fotografías y resultados verificables. Noticias: artículos con fecha, autor y categorías. Carreras: vacantes y candidatura según flujo existente. Contactos: datos oficiales, ubicación y formularios. Páginas legales: privacidad, cookies y condiciones según requisitos aplicables. Páginas 404/errores traducidas.

No publiques secciones vacías, métricas falsas ni botones sin destino. Si una sección depende de datos pendientes, permite ocultarla desde CMS. No inventes ofertas ni precios.

## 8. Imágenes, vídeos, iconos e ilustraciones

No te limites a los recursos actuales. Audita su calidad, proporciones, licencias y coherencia. Propón fotografías, composiciones, ilustraciones SVG, diagramas, iconos, vídeos y capturas reales de producto cuando aporten valor. Puedes crear SVG originales sencillos y placeholders locales accesibles; no simules fotografías reales de obras o trabajadores. Si tienes capacidad autorizada de generar imágenes, puedes producir recursos conceptuales claramente identificados; si no, entrega prompts y especificaciones completas. No descargues recursos sin licencia comprobada ni uses hotlinks de terceros como solución permanente.

La API de recursos debe seguir siendo la fuente de verdad. Resuelve por identificador/clave y variante; no incrustes URLs de producción en componentes. Usa los directorios reales de assets públicos del repositorio. Los archivos que el propietario suba posteriormente deberán poder asociarse al CMS sin modificar la plantilla. No rompas referencias actuales. Si falta un recurso, usa fallback local o composición CSS/SVG y deja la página funcional.

Crea `docs/IMAGE_ASSETS.md` y, si encaja, `docs/image-assets.json` con inventario de recursos existentes y propuestos: clave estable, página/bloque, ruta propuesta, formato, dimensiones, peso objetivo, descripción, prompt detallado, composición y zona segura, variantes, alt por idioma o estado pendiente, origen/licencia y estado (`existing`, `proposed`, `pending_upload`, `approved`). Incluye instrucciones para registrar cada recurso en la API real.

| Clave sugerida | Archivo sugerido | Dimensiones | Dirección artística |
|---|---|---|---|
| home.hero.desktop | home-hero.webp | 1920×1080 | Arquitectura contemporánea, ingeniería y tecnología; espacio para texto |
| home.hero.mobile | home-hero-mobile.webp | 900×1200 | Encuadre vertical específico, sin texto incrustado |
| services.construction | construction.webp | 1200×800 | Obra civil, técnicos con EPI, entorno angolano plausible |
| services.technology | technology.webp | 1200×800 | Infraestructura y desarrollo tecnológico profesional |
| company.team | company-team.webp | 1200×800 | Preferir fotografía real de la plantilla |
| products.ocubo.dashboard | ocubo-dashboard.webp | 1600×1000 | Captura real anonimizada del ERP |
| projects.cover | project-cover.webp | 1200×800 | Fotografía real de proyecto autorizado |
| social.default | social-cover.webp | 1200×630 | Composición corporativa para compartir |
| fallback.image | image-placeholder.svg | escalable | Geometría neutra de marca |

Usa WebP/AVIF para fotografías y SVG seguro para vectores; srcset/sizes, picture cuando corresponda, dimensiones explícitas, lazy loading fuera del primer viewport, prioridad para imagen LCP, y recortes por dispositivo. Objetivos orientativos: hero ≤350 KB cuando sea viable, tarjetas ≤150 KB. No sacrifiques legibilidad ni calidad. Alt localizado y vacío para imágenes decorativas. Vídeos con poster, controles y subtítulos; evita autoplay pesado. No incrustes textos traducibles en imágenes.

## 9. SEO y renderizado

Audita el HTML inicial y renderizado, rutas, sitemap, robots, canonical, metadatos y Search Console cuando exista acceso. No confundas incapacidad de un extractor con ausencia de indexación. Mantén compatibilidad con el alojamiento estático actual (One.com si sigue vigente). Evalúa SSG/prerender de Angular para páginas públicas y cuatro idiomas; SSR solo si hay runtime compatible y aprobación. No cambies infraestructura por defecto.

Para contenido dinámico, documenta cómo regenerar HTML, sitemap y metadatos al publicar contenido (por ejemplo webhook autenticado y pipeline de build), con caché e invalidación. Distingue actualización editorial inmediata por API de actualización de HTML prerenderizado; no prometas que SSG se actualiza sin regeneración. Si la API no está disponible en build, usa una estrategia aprobada de snapshot válido o falla el build sin reemplazar producción.

Genera title, description, canonical, hreflang recíproco y x-default, Open Graph, sitemap de URLs publicadas y robots adecuados. Usa datos estructurados Organization, BreadcrumbList, Service o Product solo cuando sean pertinentes y veraces. Una H1 descriptiva, jerarquía semántica y enlaces rastreables. No indexar previews, errores ni borradores. Gestiona 404 reales y redirecciones en hosting cuando sea posible; documenta limitaciones del hosting. Revisa duplicación con media.ljconstrutic.com sin modificar ese dominio sin autorización.

Objetivos: Lighthouse móvil ≥90 en rendimiento, ≥95 accesibilidad, ≥95 buenas prácticas y SEO, LCP ≤2,5 s, INP ≤200 ms y CLS ≤0,1 en condiciones representativas (Core Web Vitals de campo al percentil 75 cuando haya datos). Son objetivos, no resultados garantizados. Mide antes y después; no inventes puntuaciones.

## 10. API, resiliencia y seguridad

Reutiliza clientes HTTP y contratos existentes. Centraliza base URL por entorno; no guardes secretos ni credenciales en frontend, repositorio o logs. Usa HTTPS, CORS limitado en servidor, validación de entradas, timeouts, reintentos limitados solo para operaciones seguras y cancelación de solicitudes obsoletas. Implementa caché por página, idioma y versión, invalidación al publicar, ETag/TTL si la API lo permite; evita mezclar idiomas o cachear datos privados. Usa último contenido público válido cuando esté permitido y fallback seguro cuando no haya datos. No muestres stack traces al visitante.

Los endpoints públicos deben devolver únicamente información publicada y necesaria. Las operaciones administrativas requieren autorización real del servidor. Sanitiza HTML y SVG, valida recursos y enlaces, evita XSS, revisa CSP y dependencias. No relajes seguridad para solucionar problemas de integración.

## 11. Formularios e integración empresarial

Conserva los formularios existentes. Facilita contacto, presupuesto, demostración oCuBo6D y candidaturas mediante los endpoints reales. Integra CRM/ERP y n8n únicamente cuando existan contratos autorizados; no simules éxito ni envíes datos a servicios no aprobados. Valida en cliente y servidor, protege contra spam, limita tamaño/tipo de adjuntos, evita duplicados, muestra estados de envío/error/éxito traducidos y permite reintento seguro. Minimiza datos personales y define consentimiento/retención según la finalidad y normativa aplicable. No expongas credenciales ERP ni endpoints administrativos. WhatsApp y redes sociales solo con datos corporativos verificados.

## 12. Accesibilidad, responsive y calidad de código

WCAG 2.2 AA como objetivo: teclado, foco visible, skip link, landmarks, etiquetas, errores asociados, contraste, zoom, lectores de pantalla y reducción de movimiento. Prueba desde 320 px hasta pantallas grandes; evita scroll horizontal, menús inaccesibles y elementos táctiles demasiado pequeños. Diseña para conexiones móviles lentas.

Escribe código legible siguiendo convenciones del lenguaje y formatter del proyecto. No minifiques fuentes manualmente (la optimización automática del build de producción es válida). Evita código obsoleto, funciones gigantes, duplicación, abstracciones innecesarias y comentarios genéricos. Usa nombres claros, bloques y saltos de línea conforme a las convenciones TypeScript/HTML/SCSS. No introduzcas any sin justificación. Usa TODO concretos con motivo y condición de cierre; no dejes funcionalidades esenciales simuladas. Conserva licencias y atribuciones.

## 13. Pruebas y criterios de aceptación

Ejecuta los scripts reales de lint, typecheck, unit tests y build. Añade pruebas con las herramientas existentes: adaptadores CMS, registro de bloques, fallback de traducciones, resolución de recursos, caché, errores API, navegación y formularios. Si hay E2E, cubre escritorio/móvil y cuatro idiomas. Prueba API lenta, caída, contenido vacío, recurso ausente, bloque desconocido, cambio rápido de idioma, deep links, 404, contraste y navegación por teclado. No uses datos de clientes reales en fixtures.

La entrega se acepta cuando:
- Las funcionalidades previas siguen operativas y el build de producción pasa.
- Una página o sección soportada puede añadirse/reordenarse desde CMS sin editar componentes; se demuestra con datos de prueba o entorno autorizado.
- Cambiar una traducción o asociar una imagen mediante API se refleja según la política de caché/publicación documentada.
- Los cuatro idiomas funcionan sin mezcla accidental y los faltantes están inventariados.
- Las imágenes pendientes no rompen el diseño y existe un inventario accionable.
- Las rutas, SEO y formularios se verifican; no hay errores críticos de seguridad/accesibilidad conocidos sin documentar.
- Los resultados reales, limitaciones y pendientes se entregan por escrito.

## 14. Plan de ejecución

1. Auditoría y baseline: inventario de rutas, CMS/API, recursos, idiomas, hosting y pruebas.
2. Fundaciones: tokens, layout, componentes, adaptadores y registro CMS compatible.
3. Implementación: inicio y páginas interiores, contenido dinámico, recursos y responsive.
4. Internacionalización: catálogo, fallbacks, metadatos y revisión editorial.
5. SEO y rendimiento: renderizado compatible, caché, imágenes, sitemap y accesibilidad.
6. Integración y validación: formularios reales, pruebas de regresión, documentación y preparación de release.

En cada fase registra archivos cambiados, decisiones, comandos y resultados. Si faltan API, permisos o datos, avanza en lo que sea seguro, usa fixtures solo en desarrollo/pruebas y documenta el bloqueo. Solicita aprobación antes de cambios destructivos, infraestructura, contratos incompatibles o publicación.

## 15. Entregables y mantenimiento

Además del código funcional, entrega documentación actualizada (reutiliza documentos existentes si procede):

- `docs/WEB_ARCHITECTURE.md`: arquitectura real, rutas, flujo API/CMS, renderizado y caché.
- `docs/DESIGN_SYSTEM.md`: tokens, variantes y catálogo de componentes con ejemplos.
- `docs/CMS_EDITOR_GUIDE.md`: guía paso a paso para crear páginas, bloques, menús, traducciones, recursos, vista previa y publicación, indicando qué funciones existen y cuáles están pendientes.
- `docs/IMAGE_ASSETS.md`: inventario y prompts de recursos visuales.
- `docs/I18N.md`: mapeo de idiomas, fallback, claves pendientes y cómo añadir un idioma.
- `docs/SEO_DEPLOYMENT.md`: build, hosting, prerender, regeneración, sitemap, redirecciones, configuración y rollback.
- `docs/IMPLEMENTATION_REPORT.md`: cambios, pruebas ejecutadas, resultados medidos, riesgos, migraciones propuestas y TODO pendientes.

La guía editorial debe demostrar cómo añadir un nuevo servicio, una página, una imagen y sus cuatro traducciones sin tocar código cuando se usen bloques soportados. Incluye ejemplos basados en los contratos reales, sin credenciales. Documenta cómo añadir un nuevo tipo de bloque mediante desarrollo cuando el catálogo no sea suficiente.

## 16. Instrucción final al agente

Empieza inspeccionando el repositorio y ejecuta el plan. No sustituyas datos reales por contenido estático ni construyas una segunda aplicación innecesaria. Prioriza una web corporativa mantenible, extensible, rápida y segura, con edición centralizada por CMS/API. El resultado debe ser una evolución funcional de LJConstruTic.com, no solo un rediseño visual. Informa de cualquier decisión que no haya sido autorizada explícitamente y de cualquier requisito que no hayas podido implementar o comprobar.
