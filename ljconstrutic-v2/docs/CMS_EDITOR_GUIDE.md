# Guía editorial del CMS

## Antes de publicar

Trabaje sobre el sitio `main` y cree las traducciones con los identificadores reales que devuelve `/languages`. Use claves estables, orden numérico y recursos registrados en la API. La web pública debe recibir únicamente versiones publicadas.

## Crear una página sin tocar Angular

1. Cree la página con `slug`, `route`, `pageType`, título, descripción y SEO.
2. Añada una sección `scope: page`.
3. Añada bloques soportados con `id`, `key`, `type`, `order`, `properties`, `media` y `children`.
4. Repita el contenido para `pt`, `es`, `en` y `umb`, dejando Umbundu en estado pendiente hasta revisión competente.
5. Previsualice en el CMS si esa función está disponible, publique y espere como máximo el TTL cliente de cinco minutos o fuerce recarga.

Ejemplo basado en el contrato real (sin endpoint administrativo inventado):

```json
{
  "id": "service-engineering",
  "key": "service-engineering",
  "type": "heading",
  "order": 1,
  "content": "Título aprobado",
  "properties": {
    "productId": "engineering",
    "page": "page-service-details",
    "published": true
  },
  "media": [],
  "children": [
    { "id": "service-engineering-copy", "key": "copy", "type": "text", "order": 1, "content": "Descripción aprobada", "properties": {}, "media": [], "children": [] }
  ]
}
```

## Añadir un servicio

En el bloque `service-grid`/sección legacy `our-services`, cree un hijo con `properties.productId` estable y `properties.page: page-service-details`. Añada descripción como hijo `text` y asocie una imagen con rol `cover`. Cree el bloque de detalle con el mismo `productId` en `page-service-details`.

## Añadir una imagen

1. Suba el recurso al repositorio de medios autorizado.
2. Registre `id`, `type: image`, URL HTTPS, MIME, ancho, alto, rol y orden.
3. Asócielo al bloque mediante `media`; no pegue una URL en la plantilla.
4. Complete `altText` traducido. Use alt vacío solo si la imagen es decorativa.
5. Compruebe los recortes de escritorio y móvil. Cuando la API soporte variantes, use la misma clave estable con roles `desktop`, `mobile` y `social`.

## Traducir

Mantenga los mismos identificadores de página/bloque entre idiomas. Cambie contenido, alt, aria, SEO y slug traducido si el backend lo soporta. No copie textos de otro idioma como traducción definitiva de Umbundu; marque el pendiente editorial.

## Catálogo de bloques

Soportados: `hero`, `rich-text`, `service-grid`, `product-showcase`, `gallery`, `project-grid`, `statistics`, `timeline`, `faq`, `testimonials`, `certifications`, `contact`, `call-to-action`, `video`, `downloads`, `jobs`, además de los bloques base `heading`, `text`, `image`, `link`, `group` y `section`. Las claves legacy `carousel`, `presentation`, `our-services`, `our-products`, `strategy`, `goals` y `contact` se mapean para compatibilidad.

Algunos tipos están permitidos en el contrato pero requieren una plantilla visual específica antes de poder mostrar todos sus campos. Si un tipo nuevo no encaja, desarróllelo en `block-registry.ts` y `cms-section.component.*`, añada pruebas y despliegue. Un nombre remoto desconocido nunca se ejecuta.

## Funciones pendientes del backend

No se encontraron contratos verificables para preview autenticada, versionado, auditoría o restauración. Deben añadirse de forma compatible en el CMS/API antes de documentar botones o flujos administrativos. No se propone SQL porque el esquema, incluida `cms.block_translation`, no está disponible en este repositorio.
