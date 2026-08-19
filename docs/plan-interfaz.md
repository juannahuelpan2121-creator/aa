# Plan de ensamblaje de la interfaz

Retícula única para las nueve páginas. Lienzo **1280 × 720** (16:9).

| Banda | Y | Alto | Contenido |
| --- | --- | --- | --- |
| Barra superior | 0 | 64 | Logo, botón **Filtros** y botón **Menu** |
| Tarjeta de encabezado | 74 | 92 | Título, chips de contexto e ícono de ayuda |
| Contenido | 178 | 478 | Tarjetas, gráficos y matrices |
| Nota al pie | 660 | 30 | Fórmula del Neto y exclusiones |

Los slicers ya no ocupan la banda superior: viven en un panel lateral que se
abre bajo demanda, y eso devuelve ancho completo al contenido.

## Paso 1 · Tema

`StaticResources/RegisteredResources/encuesta_servicio_uss.json`, registrado como
`customTheme` en `report.json`. Fija de una vez tipografía Arial, fondo blanco,
borde `#D9DEE2` con radio 6, cabecera de visual oculta, eje de valores apagado y
etiquetas de datos encendidas.

`dataColors` sigue el orden de las cinco categorías del instrumento, de modo que
la leyenda de «% Neto por pregunta» sale coloreada sin tocar cada barra:

| # | Color | Categoría |
| --- | --- | --- |
| 1 | `#3E5266` | Servicios Generales |
| 2 | `#CFB47C` | Infraestructura Académica |
| 3 | `#8FA8BF` | Gestión estudiantil y apoyo académico |
| 4 | `#A9B0B8` | Plataformas e Internet |
| 5 | `#F0997A` | Satisfacción USS |

## Paso 2 · Barra superior y encabezado

La barra superior resuelve marca y controles globales antes de cualquier
indicador: logo a la izquierda, **Filtros** y **Menu** alineados a la derecha,
en la misma posición en las nueve páginas.

Debajo, una tarjeta blanca con el título de la página, los **chips de contexto**
—que reflejan el estado real de los slicers y muestran «Todas» cuando no hay
selección— y el ícono de información que abre la ayuda contextual.

## Paso 3 · Paneles laterales por marcador

Los tres paneles son **grupos ocultos** que un marcador enciende y apaga, el
mismo patrón del kit MODUSS. Cada grupo lleva un fondo atenuado que además
cierra el panel al pulsarlo.

| Panel | Lado | Ancho | Contenido |
| --- | --- | --- | --- |
| **Filtros** | Derecha | 360 | Título, ✕, **Limpiar filtros** y los slicers de la página |
| **Menu** | Izquierda | 300 | Logo, ✕ y navegador de páginas con barra de acento |
| **Info** | Centro | 680 | Ficha de definiciones: fórmula, exclusiones y estructura |

«Limpiar filtros» usa la acción nativa `ClearAllSlicers`, no un marcador de
datos: así no queda un estado congelado que se desactualice al cambiar el
modelo.

Se generan **cuatro marcadores por página** —`off`, `filtros`, `menu`, `info`—
con `suppressData: true`, de modo que solo alternan visibilidad y nunca tocan
las selecciones del usuario. Son 35 en total: la página de Metodología no lleva
panel Info porque la página entera ya es la ficha metodológica.

## Paso 4 · Tarjetas KPI en HTML

Se adaptó el patrón `Card_Comparativa` del kit: borde izquierdo de acento,
rótulo y descripción arriba, y abajo tres bloques —valor izquierdo, chip de
variación y valor derecho—. El chip cambia de color según el signo cuando subir
es bueno, y se mantiene neutro cuando la brecha es solo informativa.

| Tarjeta | Compara |
| --- | --- |
| `Card Neto HTML` | Neto del periodo contra el periodo anterior |
| `Card Tasa Respuesta HTML` | Respondidas contra enviadas |
| `Card Servicios HTML` | Neto de servicios contra el Neto total |
| `Card Satisfacción HTML` | Satisfacción general contra recomendación |
| `Card Nuevos Antiguos HTML` | Nuevos contra antiguos |
| `Card Nivel HTML` | Presencial contra Advance |

## Paso 5 · Página por página

1. **Metodología** — ficha HTML (520 × 496) a la izquierda, tabla
   `Categoría / Cantidad Preguntas` con fila de totales a la derecha y botón
   **Preguntas** que navega a *Neto Evolutivo-Preguntas*. Las cifras del universo
   salen de `[Total Encuestas]`, `[Encuestas Respondidas]` y `[% Tasa Respuesta]`.
2. **Tasa de respuesta** — tabla por periodo, línea evolutiva debajo y columnas por
   campus con **pequeños múltiplos por periodo** a la derecha.
3. **Neto Presencial** — dos tarjetas KPI, anillo de segmentación, radar SVG por
   categoría, barras por pregunta coloreadas por categoría, evolutivo y campus.
4. **Apertura % Neto** — cuatro tarjetas 2 × 2 con fondo pleno (navy, gris, dorado,
   salmón), columnas del evolutivo con las cuatro series y columnas por campus a
   todo el ancho.
5. **Neto Campus-Preguntas** — columnas por campus, barras con pequeños múltiplos
   por categoría y matriz `Categoría → Pregunta × Campus` con formato condicional.
6. **Neto Evolutivo-Preguntas** — matriz por periodo, evolutivo de dos series y
   variación por categoría contra el periodo anterior.
7. **Neto Carrera** — matriz `Facultad → Carrera` con cinco medidas y ranking de
   carreras por Neto.
8. **Neto Comparativo Nivel-Preguntas** — tres tarjetas, matriz por modalidad y
   barras Presencial vs Advance por pregunta.
9. **Comparativo Nuevos_Antiguos** — misma estructura, cortada por
   `segmento_alumno`.

## Paso 6 · Piezas que no son nativas

- **Radar por categoría.** Power BI no trae radar. Se dibuja en SVG desde la medida
  `[Radar % Neto Categoría]` y se sirve por el visual **HTML Content**, que el kit
  ya declara en `report.json`. Coordenadas enteras, porque `FORMAT` hereda la
  cultura `es-ES` y un decimal saldría con coma.
- **Anillo de segmentación.** Necesita eje categórico: lo aporta la tabla
  desconectada `dim_segmento` y la medida `[% Segmentación Satisfacción]`.
- **Formato condicional de las matrices.** Color resuelto por medida
  (`[Color Neto vs Total Fila]`, `[Color Semáforo Neto]`) en lugar de una escala
  fija, para que el verde y el rojo comparen contra la propia fila.

## Paso 7 · Verificación

- `pages.json` coincide con las carpetas; cada `visual.json` tiene `name` igual a
  su carpeta; ningún visual se sale del lienzo.
- Todas las referencias `Entity`/`Property` del reporte existen en el modelo.
- Todas las referencias `tabla[columna]` del DAX resuelven contra el TMDL.
- Los recursos declarados en `report.json` tienen archivo en disco.
- Cada marcador apunta a grupos y páginas que existen, y cada botón a un
  marcador declarado en `bookmarks.json`.

## Pendiente de confirmar con la fuente

`segmento_alumno` clasifica **Nuevos / Antiguos** buscando esas palabras en
`nombre_encuesta`, que es el único discriminador disponible en el modelo actual
—la consulta viene agregada y no expone la cohorte del estudiante—. Si en Banner
el corte se rotula de otra forma, basta ajustar los literales de esa columna
calculada; si no se rotula en el nombre del instrumento, hará falta exponer la
cohorte en `query_encuesta`, que quedó intacta por instrucción expresa.
