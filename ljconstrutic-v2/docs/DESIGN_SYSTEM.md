# Sistema visual

## Dirección

La interfaz combina precisión de ingeniería y lenguaje tecnológico con una paleta contenida: azul tinta, superficies neutras y turquesa reservado a foco y pequeños acentos. Las fotografías comparten saturación, contraste, proporciones y recortes editoriales para que funcionen como una serie coherente. Las animaciones son breves y se desactivan con `prefers-reduced-motion`.

## Tokens

| Token | Claro | Uso |
|---|---|---|
| `--color-primary` | `#173D6D` | acciones y jerarquía corporativa |
| `--color-navy` | `#0F1B2D` | hero, cabecera y pie |
| `--color-primary-light` | `#2F5F92` | visualización tecnológica |
| `--color-accent` | `#55C5BF` | acciones sobre fondos oscuros |
| `--color-accent-strong` | `#187D79` | foco/acento con contraste en claro |
| `--color-surface-soft` | `#F3F5F7` | bandas secundarias |
| `--color-surface-warm` | `#F6F3EE` | apoyo editorial para fotografía |
| `--color-text` | `#172235` | texto principal |

Modo oscuro redefine texto, superficies, bordes y foco mediante `data-theme="dark"`. La preferencia se persiste en `localStorage` y la inicial respeta el sistema.

## Tipografía y composición

Se utiliza una única familia local coherente: `Segoe UI Variable`/`Segoe UI`, con fallback Helvetica/Arial. Así se evita que títulos y cuerpo cambien de personalidad cuando Manrope o Inter no están instaladas. La jerarquía se construye con peso, espacio y escalas fluidas `clamp()`. El contenedor principal mide hasta 1200 px y conserva al menos 12 px de margen en móvil.

## Componentes

- Cabecera sticky/transparente con progreso de lectura, menú móvil, idioma y tema.
- Hero con imagen CMS desaturada, velo azul tinta, máximo dos CTA y prioridad LCP.
- Sección editorial asimétrica con imagen opcional.
- Rejilla de servicios con fotografía 16:9 y contenido sobre superficie clara, escaparate de producto, timeline, FAQ y texto enriquecido seguro.
- Formulario accesible con estados realistas de envío/error/éxito.
- Estados de carga, error, fallback de idioma y 404.
- Pie con enlaces legales conservados.

Los botones tienen al menos 50 px de alto. El foco usa contorno de 3 px y separación exterior. Las imágenes fuera del hero usan `loading="lazy"`, dimensiones explícitas y `object-fit`.

Las imágenes editoriales y de servicios se muestran dentro de marcos 16:9 con `object-fit: contain`, por lo que conservan su proporción completa sin deformación ni recortes agresivos. Si una URL de medios falla, el componente sustituye el recurso por `image-placeholder.svg` y evita el icono de imagen rota.

## Variantes CMS

Las variantes se determinan por tipos del catálogo, no por CSS arbitrario del CMS. Para ampliar variantes, añada un valor enumerado validado en el registro y estilos locales. Nunca interprete clases o código remoto.
