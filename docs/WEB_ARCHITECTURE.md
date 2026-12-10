# Arquitectura web real

## Estado base (10-12-2026)

- Angular 20.3, componentes standalone, TypeScript 5.9 y detección de cambios zoneless.
- Compilación con `@angular/build:application`. Aunque existen entradas de servidor, `angular.json` mantiene `ssr: false` y `prerender: false`; la entrega efectiva es una SPA compatible con Apache/One.com mediante `public/.htaccess`.
- PrimeNG 20 se utiliza para menús, selects, carrusel y campos. NgRx ComponentStore conserva estado de idioma, contenido, tema y contacto.
- Las rutas públicas actuales están en `src/app/app.routes.ts`: inicio, empresa, detalle de servicio, noticia, producto, privacidad, condiciones, protección de datos, cookies y 404.

## Flujo CMS/API

La URL base se inyecta con `API_BASE_URL`: `/v2` en desarrollo y `https://ap-v2-1.ljconstrutic.com/v2` en producción. Los contratos confirmados en el código son:

- `GET /languages`
- `GET /site/bootstrap?site=main&lang={code}`
- `GET /pages/by-route?site=main&lang={code}&route={route}`
- `GET /pages/{slug}?site=main&lang={code}`
- `POST /contact-requests`
- `POST /Login` y `POST /Refresh` para la sesión pública, aunque el interceptor de autenticación no está registrado actualmente en `app.config.ts`.

`ComponentAppStore` guarda secciones por slug. La portada ordena los bloques por `order`, lee `properties.section` y resuelve únicamente componentes de `HOME_SECTION_DICTIONARY`. Los tipos desconocidos se omiten. No se ejecutan nombres de componente, scripts ni estilos recibidos desde el CMS.

## Catálogo de portada soportado

| `properties.section` | Componente |
|---|---|
| `carousel` | `PresentationComponent` |
| `presentation` | `AboutComponent` |
| `our-products` | `ProductsComponent` |
| `our-services` | `ServicesComponent` |
| `strategy` | `StrategyComponent` |
| `goals` | `GoalsComponent` |
| `contact` | `ContactComponent` |

## Contenido, recursos y caché

- El contenido editorial y sus URLs de medios proceden de la API. El hero usa `media` del bloque hijo; las tres imágenes locales son solo fallback si el CMS no entrega ninguna diapositiva.
- No existe una caché HTTP editorial propia en el frontend. El estado vive durante la sesión. La invalidación y ETag están pendientes de definición con el backend.
- `index.html` no se cachea; JS, CSS y fuentes tienen un día de caché en Apache.

## Riesgos confirmados

- La API no fue accesible desde el entorno de validación (`connect EACCES ...:443`), por lo que no se pudo comprobar el contenido remoto ni el esquema de base de datos `cms.block_translation`.
- No hay prerender/SSG activo; los metadatos editoriales no llegan al HTML inicial.
- El bundle inicial de producción es de 965,97 kB sin comprimir y supera el aviso configurado de 500 kB.
- La página 404 tiene plantillas vacías y requiere contenido CMS o implementación posterior.
