# Sistema visual LJConstruTic

## Dirección

La interfaz comunica ingeniería, precisión y tecnología con fotografía documental, composición editorial y pocos efectos. Se evita la estética de plantilla: no hay gradientes decorativos indiscriminados, métricas falsas, testimonios ilustrativos ni bloques repetidos sin jerarquía.

## Tokens

Los tokens viven en `src/styles.scss` y mantienen alias para los componentes existentes.

| Uso | Token | Valor claro |
|---|---|---|
| Marca | `--color-brand-700` | `#141269` |
| Tecnología | `--color-tech-500` | `#343CA0` |
| Fondo profundo | `--color-navy-950` | `#080C22` |
| Fondo secundario | `--color-navy-900` | `#0C1026` |
| Acento | `--color-accent-300` | `#76E1DB` |
| Acento accesible | `--color-accent-500` | `#25AAA4` |
| Superficie | `--color-surface-50` | `#F8FAFC` |
| Banda | `--color-surface-100` | `#F2F5F9` |

El turquesa se reserva para reglas, foco, indicadores e iconos. Los CTA utilizan un índigo desaturado (`#2D3A70`) para integrarse con las superficies sin competir con el contenido; el color de marca más intenso queda reservado a detalles puntuales.

## Tipografía y medidas

- Display e interfaz: Montserrat, conservando la identidad tipográfica que ya tenía el proyecto. Open Sans y fuentes del sistema actúan como fallback.
- Ancho máximo: `78rem`; gutter fluido `1.1rem–3rem`; separación de secciones `4.5rem–7.5rem`.
- Radios: 0,55 / 0,9 / 1,35 rem. Sombras suaves reservadas para elementos elevados.

## Patrones

- Cabecera oscura y translúcida, logo oficial, subrayado activo discreto y controles de 44 px.
- Hero fotográfico con overlay legible y trama técnica tenue. Los titulares se limitan a tres líneas y se truncan con puntos suspensivos sin alterar el contenido del CMS. El movimiento se desactiva con `prefers-reduced-motion`.
- Títulos con regla de acento y composición izquierda; cards con borde fino y elevación mínima al interactuar.
- Formularios con etiquetas visibles, estado de foco y mensajes asociados ya existentes.
- Pie de página en azul noche neutro con agrupación clara de marca, redes, contacto y legales. En modo oscuro utiliza una diferencia tonal contenida y un borde neutro, suficiente para separarse sin formar una banda dominante.

## Temas y accesibilidad

La clase `html.app-dark` redefine superficies, texto, bordes y contacto. El foco global usa un contorno turquesa de 3 px. Existe skip link a `#main-content`, objetivos táctiles mínimos de 44 px y reducción global de movimiento.
