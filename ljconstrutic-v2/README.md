# LJConstruTic Web V2

Evolución Angular 20 de la web corporativa, creada en una carpeta independiente para no alterar la aplicación original. El contenido publicado procede de la API/CMS existente; el fixture incluido solo se activa en desarrollo cuando la API no está disponible.

## Comandos

```powershell
..\node_modules\.bin\ng.cmd serve --port 4210
..\node_modules\.bin\ng.cmd build
..\node_modules\.bin\ng.cmd test --watch=false --browsers=ChromeHeadlessSafe
```

## Estructura

- `src/app/cms`: registro y renderizado permitido de bloques.
- `src/app/core`: contratos, API, idioma, SEO, caché y seguridad.
- `src/app/features`: páginas y rutas cargadas de forma diferida.
- `src/app/layout`: cabecera y pie.
- `docs`: arquitectura, CMS, diseño, i18n, recursos, SEO y resultados.

No se ha publicado ni modificado el proyecto situado en la carpeta padre.
