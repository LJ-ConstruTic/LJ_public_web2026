# Arquitectura web

## Estado y alcance

La aplicación es Angular 20.3, standalone, zoneless y con tipado estricto. Se compila como SPA estática porque el alojamiento actual no se ha confirmado como compatible con runtime SSR. Todas las rutas de pantalla se cargan de forma diferida. No se añadió ninguna dependencia.

## Flujo de datos

```text
CMS API /v2
  ├─ GET /languages
  ├─ GET /pages/{slug}?site=main&lang={code}
  └─ POST /contact-requests
           │
           ▼
CmsApiService → CmsFacade (caché idioma:slug, TTL 5 min)
           │
           ▼
normalisePage → registro de bloques → componentes de presentación
```

Los contratos reales preservados son `PageResponse`, `CmsPage`, `CmsSection`, `CmsBlock`, `MediaItem`, `LanguagesResponse`, `ContactRequest` y `ContactResponse`. La normalización ordena secciones, bloques, hijos y medios, elimina bloques marcados `draft`, `active: false` o `published: false`, y limita la profundidad a cinco niveles.

El registro en `src/app/cms/block-registry.ts` acepta un catálogo explícito. Nunca ejecuta nombres de componentes ni estilos procedentes del CMS. Los tipos desconocidos se clasifican como `unknown` y se omiten. Las URL de medios y enlaces se validan por protocolo. El contenido se interpola como texto; no se utiliza bypass de seguridad.

## Caché y resiliencia

- Clave: `{idioma}:{slug}`.
- TTL cliente: 300 segundos, configurable por entorno.
- Las respuestas de idiomas distintos nunca comparten entrada.
- Una petición duplicada en curso se ignora.
- Los GET tienen timeout de 12 segundos y un único reintento para error de red o 5xx.
- Los POST no se reintentan para evitar solicitudes duplicadas.
- Un cambio de idioma mantiene la ruta y carga la misma clave editorial.
- En desarrollo únicamente, una caída de API activa `preview-content.fixture.ts`. Producción muestra un error recuperable y no sustituye el CMS por datos locales.

La API devuelve `meta.etag`, pero el contrato observado no expone todavía una operación de validación condicional en el cliente. Cuando el servidor confirme `If-None-Match`, debe integrarse sin alterar el modelo de página.

## Rutas conservadas

| Ruta | Slug CMS |
|---|---|
| `/` | `page-home` |
| `/about/about-detail` | `page-history` |
| `/service-detail/:id` | `page-service-details` |
| `/product-detail/:id` | `page-product` |
| `/news/news-detail` | `page-news` |
| `/privacy` y redirección `/privated` | `page-privated` |
| `/term-condition` | `page-term-condition` |
| `/date-protect` | `page-date-protect` |
| `/cookies` | `page-cookies` |
| `/pagina/:slug` | slug dinámico |

## Formularios

El formulario envía el contrato real a `/contact-requests`, conserva los datos si falla, impide dobles envíos, usa honeypot y, en producción, Cloudflare Turnstile con la clave pública existente. No simula éxito.

La navegación principal continúa siendo CMS-first. Si `page-menu` no puede cargarse, el shell presenta cuatro enlaces técnicos mínimos y traducidos para evitar una cabecera vacía; desaparecen automáticamente en cuanto llega un menú publicado válido. En desarrollo, el proxy transforma fallos de conexión al host CMS en una respuesta JSON `502 CMS_UPSTREAM_UNAVAILABLE`, evitando confundir una caída del servicio remoto con un error interno del frontend.

## Paridad de conexión con el proyecto padre

La conexión replica el patrón comprobado en `../src`: `API_BASE_URL` inyectado por entorno, `HttpClient` con backend `fetch`, servicio de transporte común y proxy `/v2`. El cliente expone los mismos contratos públicos:

- `GET /languages`
- `GET /site/bootstrap?site={site}&lang={lang}`
- `GET /pages/{slug}?site={site}&lang={lang}`
- `GET /pages/by-route?site={site}&lang={lang}&route={route}`
- `POST /contact-requests`

`apiErrorInterceptor` adapta tanto el error anidado del backend como la respuesta plana del proxy a `ApiErrorDetail`. `apiResilienceInterceptor` conserva timeout y un único reintento para GET; nunca reintenta automáticamente formularios POST.

## Pendientes que requieren contrato o infraestructura

- Confirmar si los endpoints públicos requieren el flujo `/Login` y `/Refresh`; la configuración original no registraba el interceptor JWT.
- Confirmar estados de publicación y permisos en el servidor. La web consume únicamente el endpoint público.
- Añadir preview autenticada/versionado/auditoría solo cuando existan endpoints documentados.
- Decidir una estrategia de rutas localizadas antes de generar `hreflang` con URL única.
