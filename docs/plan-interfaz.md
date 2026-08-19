# Plan de ensamblaje de la interfaz

Retícula única para las nueve páginas, tomada del kit MODUSS y de las maquetas.
Lienzo **1280 × 720** (16:9, `FitToPage`).

| Banda | Y | Alto | Contenido |
| --- | --- | --- | --- |
| Franja institucional | 0 | 8 | Rectángulo `#0F2A44` |
| Banda de filtros | 8 | 104 | Rectángulo `#EAF1FB` + logo + slicers |
| Título | 120 | 34 | Texto Arial 15 pt, negrita, `#112B42`, centrado |
| Contenido | 162 | 502 | Tarjetas, gráficos y matrices |
| Nota al pie | 670 | 32 | Fórmula del Neto y exclusiones |

## Paso 1 · Tema

`StaticResources/RegisteredResources/encuesta_servicio_uss.json`, registrado como
`customTheme` en `report.json`. Fija de una vez tipografía Arial, fondo blanco,
borde `#D9DEE2` con radio 6, cabecera de visual oculta, eje de valores apagado y
etiquetas de datos encendidas — lo que las maquetas muestran en todos los gráficos.

`dataColors` sigue el orden de las cinco categorías del instrumento, de modo que
la leyenda de «% Neto Pregunta» sale coloreada sin tocar cada barra:

| # | Color | Categoría |
| --- | --- | --- |
| 1 | `#3E5266` | Servicios Generales |
| 2 | `#CFB47C` | Infraestructura Académica |
| 3 | `#8FA8BF` | Gestión estudiantil y apoyo académico |
| 4 | `#A9B0B8` | Plataformas e Internet |
| 5 | `#F0997A` | Satisfacción USS |

## Paso 2 · Encabezado común

Se genera con la misma función en las nueve páginas, así el logo, el divisor y los
controles caen sobre la misma retícula (regla 2 de la guía de diseño).

Los slicers se reparten desde x = 224 hasta el borde derecho, con anchos
proporcionales al largo típico de cada valor y un escalado que evita el desborde.
Cada página declara solo los filtros que usa:

| Página | Slicers |
| --- | --- |
| Metodología · Tasa de respuesta | Periodo |
| Neto Presencial · Apertura % Neto | Año, Nivel, Periodo, Facultad, Campus, Carrera |
| Neto Campus-Preguntas | Periodo, Facultad, Carrera |
| Neto Evolutivo-Preguntas | Nivel, Facultad, Campus, Carrera |
| Neto Carrera | Periodo, Nivel, Facultad, Campus |
| Comparativo Nivel · Nuevos_Antiguos | Periodo, Facultad, Campus, Carrera |

No se añade botón **Menú**: la barra de pestañas ya resuelve el cambio de página y
la guía pide no duplicar navegación.

## Paso 3 · Página por página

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

## Paso 4 · Piezas que no son nativas

- **Radar por categoría.** Power BI no trae radar. Se dibuja en SVG desde la medida
  `[Radar % Neto Categoría]` y se sirve por el visual **HTML Content**, que el kit
  ya declara en `report.json`. Coordenadas enteras, porque `FORMAT` hereda la
  cultura `es-ES` y un decimal saldría con coma.
- **Anillo de segmentación.** Necesita eje categórico: lo aporta la tabla
  desconectada `dim_segmento` y la medida `[% Segmentación Satisfacción]`.
- **Formato condicional de las matrices.** Color resuelto por medida
  (`[Color Neto vs Total Fila]`, `[Color Semáforo Neto]`) en lugar de una escala
  fija, para que el verde y el rojo comparen contra la propia fila.

## Paso 5 · Verificación

- `pages.json` coincide con las carpetas; cada `visual.json` tiene `name` igual a
  su carpeta; ningún visual se sale del lienzo.
- Todas las referencias `Entity`/`Property` del reporte existen en el modelo.
- Todas las referencias `tabla[columna]` del DAX resuelven contra el TMDL.
- Los recursos declarados en `report.json` tienen archivo en disco.
- Se retiraron los marcadores heredados, que apuntaban a la página eliminada.

## Pendiente de confirmar con la fuente

`segmento_alumno` clasifica **Nuevos / Antiguos** buscando esas palabras en
`nombre_encuesta`, que es el único discriminador disponible en el modelo actual
—la consulta viene agregada y no expone la cohorte del estudiante—. Si en Banner
el corte se rotula de otra forma, basta ajustar los literales de esa columna
calculada; si no se rotula en el nombre del instrumento, hará falta exponer la
cohorte en `query_encuesta`, que quedó intacta por instrucción expresa.
