# Guía editorial del CMS

## Qué existe hoy

La web pública consume páginas publicadas por slug. Cada página contiene secciones y cada sección bloques ordenados con este contrato real: `id`, `key`, `type`, `htmlTag`, `order`, `content`, `altText`, `ariaLabel`, `properties`, `media` y `children`.

El repositorio no incluye una interfaz administrativa ni endpoints de escritura. Por tanto, las operaciones de crear/publicar deben hacerse en el CMS existente. No se han inventado rutas de administración.

## Crear o reordenar una sección de inicio

1. Abrir la página con slug estable `page-home` en el CMS.
2. Añadir un bloque dentro de la primera sección.
3. Elegir uno de los valores soportados en `properties.section`: `carousel`, `presentation`, `our-products`, `our-services`, `strategy`, `goals` o `contact`.
4. Completar `content`, `children` y `media` según el tipo.
5. Asignar `order`; el frontend ordena bloques e hijos de menor a mayor.
6. Guardar las traducciones válidas y publicar. Los tipos desconocidos se omiten de forma segura.

## Añadir un servicio sin tocar Angular

1. En el bloque `our-services`, crear un hijo con una `key` estable y título localizado en `content`.
2. Añadir `properties.productId` con el identificador real y `properties.page` con el slug de la página de detalle existente.
3. Añadir como hijo un bloque `type: text` con la descripción breve.
4. Asociar el recurso visual como primer elemento de `media`.
5. Repetir el contenido en las traducciones `pt`, `es`, `en` y `umb`; Umbundu queda pendiente hasta revisión humana.
6. Publicar y comprobar que el botón abre `/service-detail/{productId}`.

## Destacar oCuBo6D en la portada

La sección de productos reconoce el producto cuyo título, `key`, `name`, `code` o `productKey` normalizado contiene `ocubo6d`. Reutiliza su título, identificador, descripción hija y primer recurso `media`, lo separa del listado común y muestra el estado editorial autorizado “en desarrollo”. Si el producto no existe o no tiene `productId`, la sección destacada no se publica.

## Añadir una página y una imagen

1. Crear la página en el CMS con `slug`, `route`, `pageType`, título, descripción, SEO y estado publicado.
2. Crear secciones y bloques usando el catálogo soportado por esa plantilla. Crear un tipo nuevo requiere desarrollo y despliegue.
3. Subir WebP/AVIF al gestor de recursos, registrar MIME, ancho, alto, rol, origen/licencia y alt localizado.
4. Asociar el recurso al `media` del bloque. No pegar URLs de producción en plantillas Angular.
5. Añadir el enlace al menú `page-menu` mediante el formato de URL ya utilizado por `parseMenuLinkUrl`.

## Traducciones

Usar los identificadores reales devueltos por `GET /languages`. El frontend trabaja actualmente con `pt`, `es`, `en` y `umb`; la presentación HTML mapea `pt` a `pt-AO`. Mantener la misma `key` estable entre idiomas. No publicar texto Umbundu generado sin revisión competente.

## Publicación y vista previa

El contrato público no expone estados, versionado, auditoría ni preview autenticado. Antes de ampliar el CMS se necesitan, como mínimo: filtro público solo para publicados, vista previa protegida, historial de revisiones, autor/fecha, restauración y webhook autenticado para regenerar SEO estático si se adopta prerender.
