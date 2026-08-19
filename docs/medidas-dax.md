# Medidas DAX · Encuesta de Servicio

Todas las medidas viven en la tabla dedicada **`_Medidas Encuesta`** y están
organizadas en carpetas de visualización. Las columnas calculadas se añadieron
sobre `encuesta` en DAX: **no se modificó ninguna consulta de Power Query**.

El indicador troncal es el **Neto**:

```
        ( votos 5 + votos 4 ) - ( votos 1 + votos 2 )
Neto = -------------------------------------------
               votos 1 + 2 + 3 + 4 + 5
```
Las respuestas **0, 6 y 7 quedan excluidas** del indicador.

## 1. Columnas calculadas sobre `encuesta`

Dan eje a los visuales por pregunta y categoría. Son indispensables: el origen
entrega el texto largo de Banner, no el rótulo corto ni la categoría del panel.

### `encuesta[nro_pregunta]`
*Tipo:* `int64`

```dax
-- Nº correlativo de la pregunta dentro del instrumento (1..16).
-- 'secuencia' viene de svbtesd_sdef_seq_num; se normaliza por si el
-- correlativo del origen arranca en 0.
VAR _seqMin =
    CALCULATE ( MIN ( encuesta[secuencia] ), ALL ( encuesta ) )
VAR _offset = IF ( _seqMin = 0, 1, 0 )
RETURN
    encuesta[secuencia] + _offset
```

### `encuesta[pregunta_corta]`
*Tipo:* `string` · ordenada por `nro_pregunta`

```dax
-- Etiqueta corta de cada pregunta, tal como se rotula en el panel.
SWITCH (
    encuesta[nro_pregunta],
    1, "1. Baños limpios",
    2, "2. Salas limpias",
    3, "3. Espacios alimentación limpia/suficiente",
    4, "4. Espacios comunes adecuados",
    5, "5. Campus seguro",
    6, "6. Equipamiento en salas",
    7, "7. Equipamiento en labs/talleres",
    8, "8. Acceso a director carrera",
    9, "9. Acceso a secretario carrera",
    10, "10. Respuesta Registros Académicos",
    11, "11. Wifi adecuado",
    12, "12. Web actualizada",
    13, "13. Plataformas estables",
    14, "14. Satisfacción general",
    15, "15. Recomendación",
    16, "16. Orgullo",
    "Otra pregunta"
)
```

### `encuesta[categoria_orden]`
*Tipo:* `int64`

```dax
-- Orden de la categoría (1..5) para ejes y matrices.
SWITCH (
    TRUE (),
    encuesta[nro_pregunta] >= 1
        && encuesta[nro_pregunta] <= 5, 1,
    encuesta[nro_pregunta] >= 6
        && encuesta[nro_pregunta] <= 7, 2,
    encuesta[nro_pregunta] >= 8
        && encuesta[nro_pregunta] <= 10, 3,
    encuesta[nro_pregunta] >= 11
        && encuesta[nro_pregunta] <= 13, 4,
    encuesta[nro_pregunta] >= 14
        && encuesta[nro_pregunta] <= 16, 5,
    6
)
```

### `encuesta[categoria]`
*Tipo:* `string` · ordenada por `categoria_orden`

```dax
-- Categoría del instrumento a la que pertenece la pregunta.
SWITCH (
    TRUE (),
    encuesta[nro_pregunta] >= 1
        && encuesta[nro_pregunta] <= 5, "1.Servicios Generales",
    encuesta[nro_pregunta] >= 6
        && encuesta[nro_pregunta] <= 7, "2.Infraestructura Académica",
    encuesta[nro_pregunta] >= 8
        && encuesta[nro_pregunta] <= 10, "3.Gestión estudiantil y apoyo académico",
    encuesta[nro_pregunta] >= 11
        && encuesta[nro_pregunta] <= 13, "4.Plataformas e Internet",
    encuesta[nro_pregunta] >= 14
        && encuesta[nro_pregunta] <= 16, "5.Satisfacción USS",
    "6.Sin categoría"
)
```

### `encuesta[es_pregunta_servicio]`
*Tipo:* `int64`

```dax
-- 1 para las preguntas 1..13 (bloque de servicios); 0 para 14..16
-- (satisfacción, recomendación y orgullo). Sostiene el '% Neto Servicios'.
IF ( encuesta[nro_pregunta] <= 13, 1, 0 )
```

### `encuesta[segmento_alumno]`
*Tipo:* `string`

```dax
-- Segmenta 'Nuevos' vs 'Antiguos' a partir del nombre del instrumento
-- aplicado en Banner. Si la institución rotula el corte con otro texto,
-- basta ajustar los literales de búsqueda de esta columna.
VAR _nombre = UPPER ( COALESCE ( encuesta[nombre_encuesta], "" ) )
RETURN
    SWITCH (
        TRUE (),
        CONTAINSSTRING ( _nombre, "NUEVO" ), "Nuevos",
        CONTAINSSTRING ( _nombre, "ANTIGU" ), "Antiguos",
        CONTAINSSTRING ( _nombre, "CONTINU" ), "Antiguos",
        "Antiguos"
    )
```

### `encuesta[modalidad]`
*Tipo:* `string`

```dax
-- Modalidad declarada del estudiante. El instrumento presencial es el
-- que responden PREGRADO y los niveles no Advance/Online.
VAR _nivel = UPPER ( COALESCE ( encuesta[nivel], "" ) )
RETURN
    SWITCH (
        TRUE (),
        CONTAINSSTRING ( _nivel, "ONLINE" ), "Online",
        CONTAINSSTRING ( _nivel, "ADVANCE" ), "Advance",
        "Presencial"
    )
```

## 2. Medidas

### 01 Bases

#### `[Votos Promotores]`

```dax
Votos Promotores =
-- Respuestas 4 y 5 de la escala. La consulta origen ya entrega el par
-- pre-agregado en 'votos_4_y_5', evitando sumar dos columnas por fila.
SUM ( encuesta[votos_4_y_5] )
```

*Formato:* `#,0`

> **Por qué así.** Se apoya en `votos_4_y_5`, que la consulta origen ya trae pre-agregado: evita sumar dos columnas por fila en cada evaluación.

#### `[Votos Detractores]`

```dax
Votos Detractores =
-- Respuestas 1 y 2 de la escala.
SUM ( encuesta[votos_1_y_2] )
```

*Formato:* `#,0`

> **Por qué así.** Simétrica a la anterior, sobre `votos_1_y_2`.

#### `[Votos Neutros]`

```dax
Votos Neutros =
-- Respuesta 3: el punto medio de la escala.
SUM ( encuesta[votos_nota_3] )
```

*Formato:* `#,0`

> **Por qué así.** La nota 3 se lee sola porque es el único tramo que no entra al numerador del Neto.

#### `[Base Respuestas Válidas]`

```dax
Base Respuestas Válidas =
-- Denominador del Neto: notas 1+2+3+4+5.
-- Se arma sumando los tres bloques ya calculados en vez de volver a
-- recorrer la tabla, de modo que el motor reutiliza el mismo escaneo.
VAR _promotores  = [Votos Promotores]
VAR _detractores = [Votos Detractores]
VAR _neutros     = [Votos Neutros]
RETURN
    _promotores + _detractores + _neutros
```

*Formato:* `#,0`

> **Por qué así.** Reutiliza las tres medidas anteriores en vez de volver a recorrer la tabla; el motor resuelve el escaneo una sola vez y la suma queda en memoria.

#### `[Respuestas Excluidas]`

```dax
Respuestas Excluidas =
-- Notas 0, 6 y 7: quedan fuera del indicador por definición metodológica.
-- Se expone como medida para poder auditar cuánto se está descartando.
VAR _cero  = SUM ( encuesta[votos_nota_0] )
VAR _seis  = SUM ( encuesta[votos_nota_6] )
VAR _siete = SUM ( encuesta[votos_nota_7] )
RETURN
    _cero + _seis + _siete
```

*Formato:* `#,0`

> **Por qué así.** No alimenta ningún visual de la maqueta, pero permite auditar cuánto descarta la definición metodológica antes de publicar.

### 02 Neto

#### `[% Promotores]`

```dax
% Promotores =
VAR _base = [Base Respuestas Válidas]
RETURN
    DIVIDE ( [Votos Promotores], _base )
```

*Formato:* `0.0%;-0.0%;0.0%`

> **Por qué así.** Numerador y denominador ya resueltos: `DIVIDE` evita el error de división por cero sin un `IF` extra.

#### `[% Detractores]`

```dax
% Detractores =
VAR _base = [Base Respuestas Válidas]
RETURN
    DIVIDE ( [Votos Detractores], _base )
```

*Formato:* `0.0%;-0.0%;0.0%`

> **Por qué así.** Idéntica estructura, para que las tres porciones del anillo sumen exactamente 100 %.

#### `[% Neutros]`

```dax
% Neutros =
VAR _base = [Base Respuestas Válidas]
RETURN
    DIVIDE ( [Votos Neutros], _base )
```

*Formato:* `0.0%;-0.0%;0.0%`

> **Por qué así.** Cierra la segmentación del anillo.

#### `[% Neto]`

```dax
% Neto =
-- Indicador troncal del panel:
--     ( votos 5 + votos 4 ) - ( votos 1 + votos 2 )
--     -------------------------------------------
--            votos 1 + 2 + 3 + 4 + 5
-- Equivale a [% Promotores] - [% Detractores]. Se resuelve con una única
-- división para no arrastrar dos veces el error de redondeo.
VAR _promotores  = [Votos Promotores]
VAR _detractores = [Votos Detractores]
VAR _base        = [Base Respuestas Válidas]
RETURN
    DIVIDE ( _promotores - _detractores, _base )
```

*Formato:* `0.0%;-0.0%;0.0%`

> **Por qué así.** Es el indicador troncal. Se calcula con **una sola división** en lugar de restar `[% Promotores] - [% Detractores]`, para no arrastrar dos veces el redondeo. Con los datos de la maqueta: 65,08 % − 18,19 % = **46,9 %**.

#### `[% Neto Servicios]`

```dax
% Neto Servicios =
-- Neto acotado al bloque de servicios (preguntas 1 a 13); deja fuera
-- satisfacción, recomendación y orgullo, que se leen por separado.
-- KEEPFILTERS conserva cualquier filtro de pregunta que traiga el visual.
CALCULATE (
    [% Neto],
    KEEPFILTERS ( encuesta[es_pregunta_servicio] = 1 )
)
```

*Formato:* `0.0%;-0.0%;0.0%`

> **Por qué así.** `KEEPFILTERS` conserva cualquier filtro de pregunta que traiga el visual; sin él, la medida sobrescribiría el eje al usarse dentro de un gráfico por pregunta.

#### `[% Satisfacción General]`

```dax
% Satisfacción General =
-- Pregunta 14 del instrumento.
CALCULATE (
    [% Neto],
    KEEPFILTERS ( encuesta[nro_pregunta] = 14 )
)
```

*Formato:* `0.0%;-0.0%;0.0%`

> **Por qué así.** Pregunta 14 del instrumento.

#### `[% Recomendación]`

```dax
% Recomendación =
-- Pregunta 15 del instrumento.
CALCULATE (
    [% Neto],
    KEEPFILTERS ( encuesta[nro_pregunta] = 15 )
)
```

*Formato:* `0.0%;-0.0%;0.0%`

> **Por qué así.** Pregunta 15 del instrumento.

#### `[% Orgullo]`

```dax
% Orgullo =
-- Pregunta 16 del instrumento.
CALCULATE (
    [% Neto],
    KEEPFILTERS ( encuesta[nro_pregunta] = 16 )
)
```

*Formato:* `0.0%;-0.0%;0.0%`

> **Por qué así.** Pregunta 16 del instrumento.

#### `[% Segmentación Satisfacción]`

```dax
% Segmentación Satisfacción =
-- El anillo se alimenta de la tabla desconectada dim_segmento, por lo
-- que cada porción resuelve aquí su propio porcentaje. Los tres tramos
-- suman 100%: promotores (4-5), neutros (3) y detractores (1-2).
VAR _segmento = SELECTEDVALUE ( dim_segmento[segmento] )
RETURN
    SWITCH (
        _segmento,
        "% Promotores", [% Promotores],
        "% Detractores", [% Detractores],
        "% Neutros", [% Neutros],
        [% Promotores] + [% Neutros] + [% Detractores]
    )
```

*Formato:* `0.0%;-0.0%;0.0%`

> **Por qué así.** Da valor a cada porción del anillo leyendo la tabla desconectada `dim_segmento`.

### 03 Tasa de respuesta

#### `[Total Encuestas]`

```dax
Total Encuestas =
-- Universo convocado. 'inscritos' se repite en cada fila del NRC (una por
-- pregunta y docente), así que se colapsa a periodo × NRC antes de sumar.
VAR _porNrc =
    ADDCOLUMNS (
        SUMMARIZE ( encuesta, encuesta[periodo], encuesta[nrc] ),
        "@inscritos", CALCULATE ( MAX ( encuesta[inscritos] ) )
    )
RETURN
    SUMX ( _porNrc, [@inscritos] )
```

*Formato:* `#,0`

> **Por qué así.** `inscritos` se repite en cada fila del NRC (una por pregunta y docente). Colapsar a `periodo × NRC` antes de sumar es lo que evita multiplicar el universo por 16.

#### `[Encuestas Respondidas]`

```dax
Encuestas Respondidas =
-- Un respondente contesta varias preguntas, por lo que sumar
-- 'total_respuestas' multiplicaría por el nº de preguntas. Se consolida en
-- dos pasos: primero respuestas por pregunta (sumando docentes del mismo
-- NRC) y luego el máximo entre preguntas, que es el nº de personas que
-- efectivamente abrió la encuesta.
VAR _porPregunta =
    ADDCOLUMNS (
        SUMMARIZE (
            encuesta,
            encuesta[periodo],
            encuesta[nrc],
            encuesta[nro_pregunta]
        ),
        "@respuestas", CALCULATE ( SUM ( encuesta[total_respuestas] ) )
    )
VAR _porNrc =
    GROUPBY (
        _porPregunta,
        encuesta[periodo],
        encuesta[nrc],
        "@respondidas", MAXX ( CURRENTGROUP (), [@respuestas] )
    )
RETURN
    SUMX ( _porNrc, [@respondidas] )
```

*Formato:* `#,0`

> **Por qué así.** Dos pasos: primero se suman docentes dentro de cada pregunta, después se toma el **máximo entre preguntas** del NRC. Ese máximo es el número de personas que abrió la encuesta; sumar `total_respuestas` daría 16 veces más.

#### `[% Tasa Respuesta]`

```dax
% Tasa Respuesta =
VAR _enviadas   = [Total Encuestas]
VAR _respondidas = [Encuestas Respondidas]
RETURN
    DIVIDE ( _respondidas, _enviadas )
```

*Formato:* `0.0%;-0.0%;0.0%`

> **Por qué así.** Respondidas sobre enviadas. Con los datos de la maqueta: 36.033 / 38.988 = **92,4 %**.

### 04 Comparativos

#### `[% Neto Periodo Anterior]`

```dax
% Neto Periodo Anterior =
-- El periodo es texto de ancho fijo (AAAANN), por lo que el orden
-- lexicográfico coincide con el cronológico y basta un MAXX acotado.
VAR _periodoActual = MAX ( encuesta[periodo] )
VAR _periodos =
    CALCULATETABLE (
        VALUES ( encuesta[periodo] ),
        REMOVEFILTERS ( encuesta[periodo] )
    )
VAR _periodoPrevio =
    MAXX (
        FILTER ( _periodos, encuesta[periodo] < _periodoActual ),
        encuesta[periodo]
    )
RETURN
    IF (
        NOT ISBLANK ( _periodoPrevio ),
        CALCULATE (
            [% Neto],
            REMOVEFILTERS ( encuesta[periodo] ),
            encuesta[periodo] = _periodoPrevio
        )
    )
```

*Formato:* `0.0%;-0.0%;0.0%`

> **Por qué así.** El periodo es texto de ancho fijo (`AAAANN`), así que el orden lexicográfico coincide con el cronológico y basta un `MAXX` acotado, sin tabla de fechas.

#### `[Δ Neto vs Periodo Anterior]`

```dax
Δ Neto vs Periodo Anterior =
VAR _actual   = [% Neto]
VAR _anterior = [% Neto Periodo Anterior]
RETURN
    IF (
        NOT ISBLANK ( _anterior ),
        _actual - _anterior
    )
```

*Formato:* `0.0%;-0.0%;0.0%`

> **Por qué así.** Devuelve BLANK en el primer periodo, para que el gráfico no dibuje una caída falsa.

#### `[% Neto Nuevos]`

```dax
% Neto Nuevos =
CALCULATE (
    [% Neto],
    KEEPFILTERS ( encuesta[segmento_alumno] = "Nuevos" )
)
```

*Formato:* `0.0%;-0.0%;0.0%`

> **Por qué así.** Se apoya en la columna calculada `segmento_alumno`.

#### `[% Neto Antiguos]`

```dax
% Neto Antiguos =
CALCULATE (
    [% Neto],
    KEEPFILTERS ( encuesta[segmento_alumno] = "Antiguos" )
)
```

*Formato:* `0.0%;-0.0%;0.0%`

> **Por qué así.** Contraparte de la anterior.

#### `[Brecha Nuevos vs Antiguos]`

```dax
Brecha Nuevos vs Antiguos =
VAR _nuevos   = [% Neto Nuevos]
VAR _antiguos = [% Neto Antiguos]
RETURN
    IF (
        NOT ( ISBLANK ( _nuevos ) || ISBLANK ( _antiguos ) ),
        _nuevos - _antiguos
    )
```

*Formato:* `0.0%;-0.0%;0.0%`

> **Por qué así.** En puntos porcentuales. BLANK si falta cualquiera de los dos lados.

#### `[% Neto Pregrado]`

```dax
% Neto Pregrado =
CALCULATE (
    [% Neto],
    KEEPFILTERS ( encuesta[modalidad] = "Presencial" )
)
```

*Formato:* `0.0%;-0.0%;0.0%`

> **Por qué así.** Modalidad presencial, que es la que responde el instrumento de la maqueta.

#### `[% Neto Advance]`

```dax
% Neto Advance =
CALCULATE (
    [% Neto],
    KEEPFILTERS ( encuesta[modalidad] = "Advance" )
)
```

*Formato:* `0.0%;-0.0%;0.0%`

> **Por qué así.** Modalidad Advance, para el comparativo por nivel.

#### `[Brecha Nivel]`

```dax
Brecha Nivel =
VAR _pregrado = [% Neto Pregrado]
VAR _advance  = [% Neto Advance]
RETURN
    IF (
        NOT ( ISBLANK ( _pregrado ) || ISBLANK ( _advance ) ),
        _pregrado - _advance
    )
```

*Formato:* `0.0%;-0.0%;0.0%`

> **Por qué así.** Diferencia entre presencial y Advance, en puntos.

### 05 Metodología

#### `[Nº Preguntas]`

```dax
Nº Preguntas =
DISTINCTCOUNT ( encuesta[nro_pregunta] )
```

*Formato:* `0`

> **Por qué así.** Alimenta el texto «un total de 16 preguntas» de la ficha metodológica.

#### `[Nº Categorías]`

```dax
Nº Categorías =
DISTINCTCOUNT ( encuesta[categoria] )
```

*Formato:* `0`

> **Por qué así.** Alimenta «5 categorías» en la misma ficha.

#### `[Periodo Seleccionado]`

```dax
Periodo Seleccionado =
-- Rótulo del periodo activo; 'Todas' cuando no hay selección puntual.
VAR _periodos = VALUES ( encuesta[periodo] )
VAR _cuantos  = COUNTROWS ( _periodos )
RETURN
    SWITCH (
        TRUE (),
        _cuantos = 1, CONCATENATEX ( _periodos, encuesta[periodo] ),
        _cuantos > 1, "Todas",
        "Sin datos"
    )
```

> **Por qué así.** Devuelve «Todas» cuando hay más de un periodo, siguiendo la regla de chips de la guía de diseño.

#### `[Modalidad Seleccionada]`

```dax
Modalidad Seleccionada =
VAR _modalidades = VALUES ( encuesta[modalidad] )
VAR _cuantas     = COUNTROWS ( _modalidades )
RETURN
    IF (
        _cuantas = 1,
        CONCATENATEX ( _modalidades, encuesta[modalidad] ),
        "Todas"
    )
```

> **Por qué así.** Misma convención que la anterior.

### 06 Formato condicional

#### `[Color Neto vs Total Fila]`

```dax
Color Neto vs Total Fila =
-- Devuelve el color de fondo de cada celda de la matriz Campus × Pregunta.
-- El punto de comparación es el Neto de la misma fila (pregunta o
-- categoría) considerando todos los campus, de modo que el verde y el rojo
-- señalan desempeño relativo y no un umbral fijo.
VAR _celda = [% Neto]
VAR _referencia =
    CALCULATE (
        [% Neto],
        REMOVEFILTERS ( dim_campus ),
        REMOVEFILTERS ( encuesta[cod_campus] )
    )
VAR _brecha = _celda - _referencia
RETURN
    SWITCH (
        TRUE (),
        ISBLANK ( _celda ), BLANK (),
        _brecha >= 0.08, "#A8D5A2",
        _brecha >= 0.02, "#D6EAD3",
        _brecha <= -0.08, "#F3A9A9",
        _brecha <= -0.02, "#FBDCDC",
        "#FFFFFF"
    )
```

> **Por qué así.** El punto de comparación es el Neto de la **misma fila** con todos los campus, de modo que el verde y el rojo señalan desempeño relativo y no un umbral fijo. Reproduce el degradado de la matriz Campus × Pregunta.

#### `[Color Semáforo Neto]`

```dax
Color Semáforo Neto =
-- Semáforo absoluto para tarjetas y barras sueltas.
VAR _neto = [% Neto]
RETURN
    SWITCH (
        TRUE (),
        ISBLANK ( _neto ), BLANK (),
        _neto >= 0.5, "#2E7D5B",
        _neto >= 0.3, "#CFB47C",
        _neto >= 0, "#E08A5B",
        "#C0504D"
    )
```

> **Por qué así.** Semáforo absoluto, para las matrices donde no existe una fila de referencia.

### 07 Interfaz HTML

#### `[Encabezado Encuesta HTML]`

```dax
Encabezado Encuesta HTML =
-- Encabezado editorial + chips de filtros, sobre la misma retícula y el
-- mismo vocabulario CSS que trae el kit en 'Encabezado_Carga_Real'.
-- Cada chip refleja el estado real del slicer y muestra 'Todas' cuando no
-- hay selección, según pide la guía de diseño.
VAR _maxLargo   = 22
VAR _estiloChip =
    "display:inline-flex;align-items:center;min-width:0;max-width:190px;" &
    "padding:2px 10px;border-radius:999px;background:#EAF1FB;color:#001E61;" &
    "font-family:Arial,'Segoe UI',sans-serif;font-size:11px;line-height:20px;" &
    "margin:0 5px 0 0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;" &
    "box-sizing:border-box;"

-- Un solo patrón para leer cualquier slicer: valor completo para el
-- tooltip y valor recortado para el chip visible.
VAR _periodoFull =
    IF (
        ISFILTERED ( encuesta[periodo] ),
        CONCATENATEX ( VALUES ( encuesta[periodo] ), encuesta[periodo], ", " ),
        "Todas"
    )
VAR _campusFull =
    IF (
        ISFILTERED ( dim_campus[campus] ),
        CONCATENATEX ( VALUES ( dim_campus[campus] ), dim_campus[campus], ", " ),
        "Todas"
    )
VAR _facultadFull =
    IF (
        ISFILTERED ( dim_facultad[sap_facultad] ),
        CONCATENATEX ( VALUES ( dim_facultad[sap_facultad] ), dim_facultad[sap_facultad], ", " ),
        "Todas"
    )
VAR _carreraFull =
    IF (
        ISFILTERED ( dim_carrera[banner_carrera] ),
        CONCATENATEX ( VALUES ( dim_carrera[banner_carrera] ), dim_carrera[banner_carrera], ", " ),
        "Todas"
    )
VAR _nivelFull =
    IF (
        ISFILTERED ( dim_carrera[nivel_academico] ),
        CONCATENATEX ( VALUES ( dim_carrera[nivel_academico] ), dim_carrera[nivel_academico], ", " ),
        "Todas"
    )
VAR _chips =
    UNION (
        ROW ( "orden", 1, "etiqueta", "Nivel académico", "valor", _nivelFull ),
        ROW ( "orden", 2, "etiqueta", "Periodo",         "valor", _periodoFull ),
        ROW ( "orden", 3, "etiqueta", "Campus",          "valor", _campusFull ),
        ROW ( "orden", 4, "etiqueta", "Facultad",        "valor", _facultadFull ),
        ROW ( "orden", 5, "etiqueta", "Carrera",         "valor", _carreraFull )
    )
VAR _chipsHtml =
    CONCATENATEX (
        _chips,
        VAR _valor = [valor]
        VAR _corto =
            IF ( LEN ( _valor ) > _maxLargo, LEFT ( _valor, _maxLargo ) & "…", _valor )
        RETURN
            "<span style='" & _estiloChip & "' title='" & [etiqueta] & ": " & _valor & "'>" &
            [etiqueta] & ": <b>" & _corto & "</b></span>",
        "",
        [orden], ASC
    )
RETURN
    "<div style=""font-family:Arial,'Segoe UI',sans-serif;padding:6px 2px 0 2px;"">" &
    "<div style='display:flex;flex-wrap:wrap;align-items:center;'>" & _chipsHtml & "</div>" &
    "</div>"
```

> **Por qué así.** Chips de contexto con el mismo vocabulario CSS que trae el kit; muestran «Todas» cuando no hay selección.

#### `[Radar % Neto Categoría]`

```dax
Radar % Neto Categoría =
-- Radar de 5 vértices dibujado en SVG y entregado al visual HTML Content,
-- porque Power BI no trae un radar nativo y el kit ya declara ese visual.
-- Todas las coordenadas se emiten como enteros: FORMAT hereda la cultura
-- es-ES del modelo y un decimal saldría con coma, rompiendo el SVG.
VAR _cx = 250
VAR _cy = 210
VAR _r  = 132

VAR _categorias =
    ADDCOLUMNS (
        SUMMARIZE ( encuesta, encuesta[categoria], encuesta[categoria_orden] ),
        "@neto", [% Neto]
    )
VAR _n = COUNTROWS ( _categorias )

-- Escala redondeada al múltiplo de 20% superior, con piso de 20%.
VAR _pico   = MAXX ( _categorias, ABS ( [@neto] ) )
VAR _escala = MAX ( 0.2, CEILING ( _pico * 5, 1 ) / 5 )

VAR _vertices =
    ADDCOLUMNS (
        _categorias,
        "@angulo", ( [categoria_orden] - 1 ) * 2 * PI () / _n - PI () / 2,
        "@radio", DIVIDE ( [@neto], _escala ) * _r
    )

-- Malla de fondo: 4 anillos concéntricos con la forma del polígono.
VAR _malla =
    CONCATENATEX (
        GENERATESERIES ( 1, 4 ),
        VAR _factor = [Value] / 4
        RETURN
            "<polygon points='" &
            CONCATENATEX (
                _vertices,
                FORMAT ( ROUND ( _cx + _r * _factor * COS ( [@angulo] ), 0 ), "0" ) & "," &
                FORMAT ( ROUND ( _cy + _r * _factor * SIN ( [@angulo] ), 0 ), "0" ),
                " ",
                [categoria_orden], ASC
            ) & "' fill='none' stroke='#E4E8EF' stroke-width='1'/>",
        ""
    )

-- Ejes radiales desde el centro a cada vértice.
VAR _ejes =
    CONCATENATEX (
        _vertices,
        "<line x1='" & FORMAT ( _cx, "0" ) & "' y1='" & FORMAT ( _cy, "0" ) &
        "' x2='" & FORMAT ( ROUND ( _cx + _r * COS ( [@angulo] ), 0 ), "0" ) &
        "' y2='" & FORMAT ( ROUND ( _cy + _r * SIN ( [@angulo] ), 0 ), "0" ) &
        "' stroke='#E4E8EF' stroke-width='1'/>",
        ""
    )

-- Serie: polígono relleno con el Neto de cada categoría.
VAR _serie =
    CONCATENATEX (
        _vertices,
        FORMAT ( ROUND ( _cx + [@radio] * COS ( [@angulo] ), 0 ), "0" ) & "," &
        FORMAT ( ROUND ( _cy + [@radio] * SIN ( [@angulo] ), 0 ), "0" ),
        " ",
        [categoria_orden], ASC
    )

-- Marcas de valor sobre cada vértice.
VAR _valores =
    CONCATENATEX (
        _vertices,
        VAR _px = ROUND ( _cx + ( [@radio] + 16 ) * COS ( [@angulo] ), 0 )
        VAR _py = ROUND ( _cy + ( [@radio] + 16 ) * SIN ( [@angulo] ), 0 ) + 4
        RETURN
            "<text x='" & FORMAT ( _px, "0" ) & "' y='" & FORMAT ( _py, "0" ) &
            "' text-anchor='middle' font-family=""Arial,'Segoe UI',sans-serif"" " &
            "font-size='11' font-weight='600' fill='#112B42'>" &
            FORMAT ( [@neto] * 100, "0" ) & "%</text>",
        ""
    )

-- Rótulos de categoría, alineados según el cuadrante del vértice.
VAR _etiquetas =
    CONCATENATEX (
        _vertices,
        VAR _ex = ROUND ( _cx + ( _r + 34 ) * COS ( [@angulo] ), 0 )
        VAR _ey = ROUND ( _cy + ( _r + 34 ) * SIN ( [@angulo] ), 0 ) + 4
        VAR _cos = COS ( [@angulo] )
        VAR _anclaje =
            SWITCH (
                TRUE (),
                _cos > 0.25, "start",
                _cos < -0.25, "end",
                "middle"
            )
        RETURN
            "<text x='" & FORMAT ( _ex, "0" ) & "' y='" & FORMAT ( _ey, "0" ) &
            "' text-anchor='" & _anclaje &
            "' font-family=""Arial,'Segoe UI',sans-serif"" font-size='11' fill='#4A4A4A'>" &
            [categoria] & "</text>",
        ""
    )
RETURN
    "<div style=""width:100%;height:100%;display:flex;align-items:center;justify-content:center;"">" &
    "<svg viewBox='0 0 500 420' preserveAspectRatio='xMidYMid meet' style='width:100%;height:100%;'>" &
    _malla & _ejes &
    "<polygon points='" & _serie & "' fill='#112B42' fill-opacity='0.12' " &
    "stroke='#112B42' stroke-width='2' stroke-linejoin='round'/>" &
    _valores & _etiquetas &
    "</svg></div>"
```

> **Por qué así.** Power BI no trae radar nativo, así que se dibuja en SVG. **Todas las coordenadas se emiten como enteros**: `FORMAT` hereda la cultura `es-ES` del modelo y un decimal saldría con coma, rompiendo el atributo `points`.

#### `[Metodología Instrumento HTML]`

```dax
Metodología Instrumento HTML =
-- Ficha metodológica de la primera página. Los valores del universo se
-- resuelven con las mismas medidas del panel, de modo que el texto nunca
-- queda desalineado respecto de los gráficos.
VAR _categorias  = [Nº Categorías]
VAR _preguntas   = [Nº Preguntas]
VAR _enviadas    = [Total Encuestas]
VAR _respondidas = [Encuestas Respondidas]
VAR _tasa        = [% Tasa Respuesta]
VAR _periodo     = [Periodo Seleccionado]
VAR _modalidad   = [Modalidad Seleccionada]

VAR _fuente = "font-family:Arial,'Segoe UI',sans-serif;color:#1F2933;"
VAR _titulo = "font-size:15px;font-weight:700;color:#112B42;margin:0 0 6px 0;"
VAR _lista  = "margin:0 0 16px 18px;padding:0;font-size:13px;line-height:20px;"
VAR _dato   = "font-weight:700;color:#112B42;"
RETURN
    "<div style=""" & _fuente &
    "border:1px solid #D9DEE2;border-radius:6px;background:#FFFFFF;padding:18px 22px;height:100%;box-sizing:border-box;"">" &

    "<p style=""" & _titulo & """>Instrumento</p>" &
    "<ul style=""" & _lista & """>" &
    "<li>Encuesta realizada a los estudiantes en cada período para medir el nivel de " &
    "satisfacción con respecto a los servicios ofrecidos por la USS.</li>" &
    "<li>Dependiendo de la modalidad del estudiante es la encuesta que contesta.</li>" &
    "<li>La encuesta tiene <span style=""" & _dato & """>" & FORMAT ( _categorias, "0" ) &
    "</span> categorías y un total de <span style=""" & _dato & """>" &
    FORMAT ( _preguntas, "0" ) & "</span> preguntas.</li>" &
    "</ul>" &

    "<p style=""" & _titulo & """>Universo</p>" &
    "<ul style=""" & _lista & """>" &
    "<li>Nivel Pregrado</li>" &
    "<li>Período <span style=""" & _dato & """>" & _periodo & "</span></li>" &
    "<li>Modalidad <span style=""" & _dato & """>" & _modalidad & "</span></li>" &
    "<li>De un total de <span style=""" & _dato & """>" & FORMAT ( _enviadas, "#,0" ) &
    "</span> estudiantes, fueron respondidas <span style=""" & _dato & """>" &
    FORMAT ( _respondidas, "#,0" ) & "</span> encuestas con una tasa de " &
    "<span style=""" & _dato & """>" & FORMAT ( _tasa * 100, "0.0" ) & " %</span></li>" &
    "</ul>" &

    "<p style=""" & _titulo & """>Periodo de Aplicación</p>" &
    "<ul style=""" & _lista & """>" &
    "<li>De acuerdo a calendario académico de cada año</li>" &
    "</ul>" &

    "<p style='margin:24px 0 0 0;font-size:13px;font-weight:700;color:#112B42;'>" &
    "Reporte elaborado por la Dirección General de Planificación</p>" &
    "</div>"
```

> **Por qué así.** La ficha resuelve sus cifras con las mismas medidas del panel, así el texto nunca queda desalineado respecto de los gráficos.

#### `[Ficha Definiciones HTML]`

```dax
Ficha Definiciones HTML =
-- Ayuda contextual del panel: responde qué mide el indicador y qué queda
-- fuera, sin sacar al usuario del informe. Se abre desde el ícono de
-- información del encabezado y se cierra con el fondo atenuado.
VAR _categorias = [Nº Categorías]
VAR _preguntas  = [Nº Preguntas]
VAR _periodo    = [Periodo Seleccionado]

VAR _fuente = "font-family:Arial,'Segoe UI',sans-serif;color:#1F2933;"
VAR _h2     = "font-size:14px;font-weight:700;color:#112B42;margin:0 0 8px 0;"
VAR _p      = "margin:0 0 18px 0;font-size:13px;line-height:1.5;color:#3C4753;"
VAR _formula =
    "display:inline-block;background:#F3F5F8;border-left:3px solid #C6B27F;" &
    "padding:10px 16px;border-radius:0 6px 6px 0;font-family:Consolas,monospace;" &
    "font-size:13px;color:#112B42;margin:0 0 18px 0;"
VAR _celda = "padding:7px 12px;font-size:12px;border-bottom:1px solid #E5E7EB;"
VAR _cab =
    "padding:7px 12px;font-size:11px;font-weight:700;letter-spacing:.04em;" &
    "text-transform:uppercase;color:#001E61;background:#EAF1FB;text-align:left;"

VAR _filas =
    CONCATENATEX (
        SUMMARIZE (
            encuesta,
            encuesta[categoria],
            encuesta[categoria_orden]
        ),
        "<tr><td style=""" & _celda & """>" & encuesta[categoria] &
        "</td><td style=""" & _celda & "text-align:right;font-weight:700;"">" &
        FORMAT ( CALCULATE ( [Nº Preguntas] ), "0" ) & "</td></tr>",
        "",
        encuesta[categoria_orden], ASC
    )
RETURN
    "<div style=""" & _fuente &
    "background:#FFFFFF;border-radius:10px;padding:26px 30px;height:100%;" &
    "box-sizing:border-box;overflow:auto;"">" &

    "<p style='margin:0 0 4px 0;font-size:11px;font-weight:700;letter-spacing:.14em;" &
    "text-transform:uppercase;color:#C6B27F;'>Definiciones</p>" &
    "<p style='margin:0 0 20px 0;font-size:20px;font-weight:700;color:#112B42;'>" &
    "Cómo leer este panel</p>" &

    "<p style=""" & _h2 & """>Qué mide el Neto</p>" &
    "<div style=""" & _formula & """>Neto = ((5 + 4) &minus; (1 + 2)) / (1+2+3+4+5)</div>" &
    "<p style=""" & _p & """>Promotores son las respuestas 4 y 5; detractores, las 1 y 2. " &
    "Las respuestas <b>0, 6 y 7</b> quedan excluidas del indicador: corresponden a " &
    "«no aplica» o «no sabe» y no expresan satisfacción.</p>" &

    "<p style=""" & _h2 & """>Instrumento vigente</p>" &
    "<p style=""" & _p & """>Periodo <b>" & _periodo & "</b> · " &
    FORMAT ( _categorias, "0" ) & " categorías · " &
    FORMAT ( _preguntas, "0" ) & " preguntas.</p>" &
    "<table style='width:100%;border-collapse:collapse;margin:0 0 18px 0;'>" &
    "<thead><tr><th style=""" & _cab & """>Categoría</th>" &
    "<th style=""" & _cab & "text-align:right;"">Preguntas</th></tr></thead>" &
    "<tbody>" & _filas & "</tbody></table>" &

    "<p style=""" & _h2 & """>Tasa de respuesta</p>" &
    "<p style=""" & _p & """>Encuestas efectivamente respondidas sobre el universo " &
    "convocado. Un respondente contesta varias preguntas, por lo que el cálculo " &
    "consolida por NRC antes de agregar.</p>" &

    "<p style='margin:22px 0 0 0;font-size:12px;color:#6B7683;'>" &
    "Reporte elaborado por la Dirección General de Planificación.</p>" &
    "</div>"
```

> **Por qué así.** Ayuda contextual del ícono de información: responde qué mide el indicador y qué queda fuera, sin sacar al usuario del informe.

### 08 Tarjetas HTML

#### `[Card Neto HTML]`

```dax
Card Neto HTML =
-- Resultado del periodo y variación en puntos frente al periodo anterior.
VAR _izq  = [% Neto]
VAR _der  = [% Neto Periodo Anterior]
VAR _chip = [Δ Neto vs Periodo Anterior]
VAR _hayComparacion =
    NOT ISBLANK ( _izq ) && NOT ISBLANK ( _der ) && NOT ISBLANK ( _chip )

-- Un guion largo comunica «sin dato» mejor que un cero.
VAR _fIzq  = IF ( ISBLANK ( _izq ),  "—", FORMAT ( _izq,  "0.0 %" ) )
VAR _fDer  = IF ( ISBLANK ( _der ),  "—", FORMAT ( _der,  "0.0 %" ) )
VAR _fChip = IF ( ISBLANK ( _chip ), "—", FORMAT ( _chip, "+0.0;-0.0;0.0" ) & " pp" )

-- Paleta de estado del chip (kit MODUSS).
VAR _buenoFondo  = "#E1F9EE"
VAR _buenoTinta  = "#007350"
VAR _neutroFondo = "#EEF2F7"
VAR _neutroTinta = "#112B42"
VAR _maloFondo   = "#FFEAEA"
VAR _maloTinta   = "#B00020"
VAR _acento = "#C6B27F"
-- Subir es bueno: verde por encima de cero, rojo por debajo.
VAR _fondoChip =
    SWITCH (
        TRUE (),
        NOT _hayComparacion, _neutroFondo,
        _chip > 0, _buenoFondo,
        _chip < 0, _maloFondo,
        _neutroFondo
    )
VAR _tintaChip =
    SWITCH (
        TRUE (),
        NOT _hayComparacion, _neutroTinta,
        _chip > 0, _buenoTinta,
        _chip < 0, _maloTinta,
        _neutroTinta
    )
RETURN
    "<style>html,body{margin:0!important;padding:0!important;width:100%;height:100%;overflow:hidden!important;}#_w{display:flex;flex-direction:column;width:100%;height:100vh;box-sizing:border-box;border-left:4px solid " & _acento & ";border-radius:9px 0 0 9px;padding:12px 18px 12px 20px;background:#FFFFFF;font-family:Arial,'Segoe UI',sans-serif;}#_h{flex:0 0 auto;padding:0;}#_t{font-size:13px;font-weight:700;line-height:1.2;color:#112B42;}#_s{margin-top:4px;font-size:11px;font-weight:400;line-height:1.2;color:#58616E;}#_v{flex:1;min-height:0;display:flex;justify-content:space-between;align-items:center;gap:10px;}.val{font-size:23px;font-weight:700;line-height:1.15;color:#112B42;white-space:nowrap;}.lab{font-size:12px;font-weight:400;line-height:1.35;color:#112B42;white-space:nowrap;}.chip{padding:4px 12px;border-radius:1000px;font-size:12px;font-weight:700;line-height:1.4;white-space:nowrap;}</style>" &
    "<div id='_w'><div id='_h'>" &
    "<div id='_t'>Neto de la encuesta</div>" &
    "<div id='_s'>Resultado del periodo y variación en puntos frente al periodo anterior.</div>" &
    "</div><div id='_v'>" &
    "<div style='flex:1;display:flex;flex-direction:column;gap:2px;'>" &
    "<div class='val'>" & _fIzq & "</div><div class='lab'>Periodo actual</div></div>" &
    "<div style='display:flex;flex-direction:column;align-items:center;gap:6px;'>" &
    "<div class='chip' style='background:" & _fondoChip & ";color:" & _tintaChip & ";'>" &
    _fChip & "</div><div class='lab'>Variación (pp)</div></div>" &
    "<div style='flex:1;display:flex;flex-direction:column;align-items:flex-end;gap:2px;'>" &
    "<div class='val'>" & _fDer & "</div><div class='lab'>Periodo anterior</div></div>" &
    "</div></div>"
```

> **Por qué así.** Adapta el patrón `Card_Comparativa` del kit: el chip vira a verde o rojo porque en este indicador **subir es bueno**.

#### `[Card Tasa Respuesta HTML]`

```dax
Card Tasa Respuesta HTML =
-- Encuestas respondidas sobre el universo convocado en el periodo.
VAR _izq  = [Encuestas Respondidas]
VAR _der  = [Total Encuestas]
VAR _chip = [% Tasa Respuesta]
VAR _hayComparacion =
    NOT ISBLANK ( _izq ) && NOT ISBLANK ( _der ) && NOT ISBLANK ( _chip )

-- Un guion largo comunica «sin dato» mejor que un cero.
VAR _fIzq  = IF ( ISBLANK ( _izq ),  "—", FORMAT ( _izq,  "#,0" ) )
VAR _fDer  = IF ( ISBLANK ( _der ),  "—", FORMAT ( _der,  "#,0" ) )
VAR _fChip = IF ( ISBLANK ( _chip ), "—", FORMAT ( _chip, "0.0 %" ) )

-- Paleta de estado del chip (kit MODUSS).
VAR _buenoFondo  = "#E1F9EE"
VAR _buenoTinta  = "#007350"
VAR _neutroFondo = "#EEF2F7"
VAR _neutroTinta = "#112B42"
VAR _maloFondo   = "#FFEAEA"
VAR _maloTinta   = "#B00020"
VAR _acento = "#112B42"
-- Indicador informativo: el chip se mantiene neutro, porque una brecha
-- alta o baja no es por sí misma buena ni mala.
VAR _fondoChip = _neutroFondo
VAR _tintaChip = _neutroTinta
RETURN
    "<style>html,body{margin:0!important;padding:0!important;width:100%;height:100%;overflow:hidden!important;}#_w{display:flex;flex-direction:column;width:100%;height:100vh;box-sizing:border-box;border-left:4px solid " & _acento & ";border-radius:9px 0 0 9px;padding:12px 18px 12px 20px;background:#FFFFFF;font-family:Arial,'Segoe UI',sans-serif;}#_h{flex:0 0 auto;padding:0;}#_t{font-size:13px;font-weight:700;line-height:1.2;color:#112B42;}#_s{margin-top:4px;font-size:11px;font-weight:400;line-height:1.2;color:#58616E;}#_v{flex:1;min-height:0;display:flex;justify-content:space-between;align-items:center;gap:10px;}.val{font-size:23px;font-weight:700;line-height:1.15;color:#112B42;white-space:nowrap;}.lab{font-size:12px;font-weight:400;line-height:1.35;color:#112B42;white-space:nowrap;}.chip{padding:4px 12px;border-radius:1000px;font-size:12px;font-weight:700;line-height:1.4;white-space:nowrap;}</style>" &
    "<div id='_w'><div id='_h'>" &
    "<div id='_t'>Cobertura de la aplicación</div>" &
    "<div id='_s'>Encuestas respondidas sobre el universo convocado en el periodo.</div>" &
    "</div><div id='_v'>" &
    "<div style='flex:1;display:flex;flex-direction:column;gap:2px;'>" &
    "<div class='val'>" & _fIzq & "</div><div class='lab'>Respondidas</div></div>" &
    "<div style='display:flex;flex-direction:column;align-items:center;gap:6px;'>" &
    "<div class='chip' style='background:" & _fondoChip & ";color:" & _tintaChip & ";'>" &
    _fChip & "</div><div class='lab'>Tasa de respuesta</div></div>" &
    "<div style='flex:1;display:flex;flex-direction:column;align-items:flex-end;gap:2px;'>" &
    "<div class='val'>" & _fDer & "</div><div class='lab'>Enviadas</div></div>" &
    "</div></div>"
```

> **Por qué así.** El chip queda neutro: la tasa es contexto de cobertura, no un logro que deba semaforizarse.

#### `[Card Servicios HTML]`

```dax
Card Servicios HTML =
-- Neto de las preguntas 1 a 13 comparado con el Neto de todo el instrumento.
VAR _izq  = [% Neto Servicios]
VAR _der  = [% Neto]
VAR _chip = [% Neto Servicios] - [% Neto]
VAR _hayComparacion =
    NOT ISBLANK ( _izq ) && NOT ISBLANK ( _der ) && NOT ISBLANK ( _chip )

-- Un guion largo comunica «sin dato» mejor que un cero.
VAR _fIzq  = IF ( ISBLANK ( _izq ),  "—", FORMAT ( _izq,  "0.0 %" ) )
VAR _fDer  = IF ( ISBLANK ( _der ),  "—", FORMAT ( _der,  "0.0 %" ) )
VAR _fChip = IF ( ISBLANK ( _chip ), "—", FORMAT ( _chip, "+0.0;-0.0;0.0" ) & " pp" )

-- Paleta de estado del chip (kit MODUSS).
VAR _buenoFondo  = "#E1F9EE"
VAR _buenoTinta  = "#007350"
VAR _neutroFondo = "#EEF2F7"
VAR _neutroTinta = "#112B42"
VAR _maloFondo   = "#FFEAEA"
VAR _maloTinta   = "#B00020"
VAR _acento = "#8FA8BF"
-- Subir es bueno: verde por encima de cero, rojo por debajo.
VAR _fondoChip =
    SWITCH (
        TRUE (),
        NOT _hayComparacion, _neutroFondo,
        _chip > 0, _buenoFondo,
        _chip < 0, _maloFondo,
        _neutroFondo
    )
VAR _tintaChip =
    SWITCH (
        TRUE (),
        NOT _hayComparacion, _neutroTinta,
        _chip > 0, _buenoTinta,
        _chip < 0, _maloTinta,
        _neutroTinta
    )
RETURN
    "<style>html,body{margin:0!important;padding:0!important;width:100%;height:100%;overflow:hidden!important;}#_w{display:flex;flex-direction:column;width:100%;height:100vh;box-sizing:border-box;border-left:4px solid " & _acento & ";border-radius:9px 0 0 9px;padding:12px 18px 12px 20px;background:#FFFFFF;font-family:Arial,'Segoe UI',sans-serif;}#_h{flex:0 0 auto;padding:0;}#_t{font-size:13px;font-weight:700;line-height:1.2;color:#112B42;}#_s{margin-top:4px;font-size:11px;font-weight:400;line-height:1.2;color:#58616E;}#_v{flex:1;min-height:0;display:flex;justify-content:space-between;align-items:center;gap:10px;}.val{font-size:23px;font-weight:700;line-height:1.15;color:#112B42;white-space:nowrap;}.lab{font-size:12px;font-weight:400;line-height:1.35;color:#112B42;white-space:nowrap;}.chip{padding:4px 12px;border-radius:1000px;font-size:12px;font-weight:700;line-height:1.4;white-space:nowrap;}</style>" &
    "<div id='_w'><div id='_h'>" &
    "<div id='_t'>Servicios frente al total</div>" &
    "<div id='_s'>Neto de las preguntas 1 a 13 comparado con el Neto de todo el instrumento.</div>" &
    "</div><div id='_v'>" &
    "<div style='flex:1;display:flex;flex-direction:column;gap:2px;'>" &
    "<div class='val'>" & _fIzq & "</div><div class='lab'>Servicios (P1–13)</div></div>" &
    "<div style='display:flex;flex-direction:column;align-items:center;gap:6px;'>" &
    "<div class='chip' style='background:" & _fondoChip & ";color:" & _tintaChip & ";'>" &
    _fChip & "</div><div class='lab'>Diferencia (pp)</div></div>" &
    "<div style='flex:1;display:flex;flex-direction:column;align-items:flex-end;gap:2px;'>" &
    "<div class='val'>" & _fDer & "</div><div class='lab'>Neto total</div></div>" &
    "</div></div>"
```

> **Por qué así.** Compara el bloque de servicios contra el Neto total; si los servicios quedan por debajo, el chip lo marca en rojo.

#### `[Card Satisfacción HTML]`

```dax
Card Satisfacción HTML =
-- Preguntas 14 y 15 del instrumento, y la brecha entre ambas.
VAR _izq  = [% Satisfacción General]
VAR _der  = [% Recomendación]
VAR _chip = [% Satisfacción General] - [% Recomendación]
VAR _hayComparacion =
    NOT ISBLANK ( _izq ) && NOT ISBLANK ( _der ) && NOT ISBLANK ( _chip )

-- Un guion largo comunica «sin dato» mejor que un cero.
VAR _fIzq  = IF ( ISBLANK ( _izq ),  "—", FORMAT ( _izq,  "0.0 %" ) )
VAR _fDer  = IF ( ISBLANK ( _der ),  "—", FORMAT ( _der,  "0.0 %" ) )
VAR _fChip = IF ( ISBLANK ( _chip ), "—", FORMAT ( _chip, "+0.0;-0.0;0.0" ) & " pp" )

-- Paleta de estado del chip (kit MODUSS).
VAR _buenoFondo  = "#E1F9EE"
VAR _buenoTinta  = "#007350"
VAR _neutroFondo = "#EEF2F7"
VAR _neutroTinta = "#112B42"
VAR _maloFondo   = "#FFEAEA"
VAR _maloTinta   = "#B00020"
VAR _acento = "#F0997A"
-- Indicador informativo: el chip se mantiene neutro, porque una brecha
-- alta o baja no es por sí misma buena ni mala.
VAR _fondoChip = _neutroFondo
VAR _tintaChip = _neutroTinta
RETURN
    "<style>html,body{margin:0!important;padding:0!important;width:100%;height:100%;overflow:hidden!important;}#_w{display:flex;flex-direction:column;width:100%;height:100vh;box-sizing:border-box;border-left:4px solid " & _acento & ";border-radius:9px 0 0 9px;padding:12px 18px 12px 20px;background:#FFFFFF;font-family:Arial,'Segoe UI',sans-serif;}#_h{flex:0 0 auto;padding:0;}#_t{font-size:13px;font-weight:700;line-height:1.2;color:#112B42;}#_s{margin-top:4px;font-size:11px;font-weight:400;line-height:1.2;color:#58616E;}#_v{flex:1;min-height:0;display:flex;justify-content:space-between;align-items:center;gap:10px;}.val{font-size:23px;font-weight:700;line-height:1.15;color:#112B42;white-space:nowrap;}.lab{font-size:12px;font-weight:400;line-height:1.35;color:#112B42;white-space:nowrap;}.chip{padding:4px 12px;border-radius:1000px;font-size:12px;font-weight:700;line-height:1.4;white-space:nowrap;}</style>" &
    "<div id='_w'><div id='_h'>" &
    "<div id='_t'>Satisfacción y recomendación</div>" &
    "<div id='_s'>Preguntas 14 y 15 del instrumento, y la brecha entre ambas.</div>" &
    "</div><div id='_v'>" &
    "<div style='flex:1;display:flex;flex-direction:column;gap:2px;'>" &
    "<div class='val'>" & _fIzq & "</div><div class='lab'>Satisfacción general</div></div>" &
    "<div style='display:flex;flex-direction:column;align-items:center;gap:6px;'>" &
    "<div class='chip' style='background:" & _fondoChip & ";color:" & _tintaChip & ";'>" &
    _fChip & "</div><div class='lab'>Brecha (pp)</div></div>" &
    "<div style='flex:1;display:flex;flex-direction:column;align-items:flex-end;gap:2px;'>" &
    "<div class='val'>" & _fDer & "</div><div class='lab'>Recomendación</div></div>" &
    "</div></div>"
```

> **Por qué así.** Brecha entre satisfacción y recomendación. Chip neutro: una brecha amplia no es en sí buena ni mala, es una señal a interpretar.

#### `[Card Nuevos Antiguos HTML]`

```dax
Card Nuevos Antiguos HTML =
-- Neto por segmento de estudiante y brecha en puntos porcentuales.
VAR _izq  = [% Neto Nuevos]
VAR _der  = [% Neto Antiguos]
VAR _chip = [Brecha Nuevos vs Antiguos]
VAR _hayComparacion =
    NOT ISBLANK ( _izq ) && NOT ISBLANK ( _der ) && NOT ISBLANK ( _chip )

-- Un guion largo comunica «sin dato» mejor que un cero.
VAR _fIzq  = IF ( ISBLANK ( _izq ),  "—", FORMAT ( _izq,  "0.0 %" ) )
VAR _fDer  = IF ( ISBLANK ( _der ),  "—", FORMAT ( _der,  "0.0 %" ) )
VAR _fChip = IF ( ISBLANK ( _chip ), "—", FORMAT ( _chip, "+0.0;-0.0;0.0" ) & " pp" )

-- Paleta de estado del chip (kit MODUSS).
VAR _buenoFondo  = "#E1F9EE"
VAR _buenoTinta  = "#007350"
VAR _neutroFondo = "#EEF2F7"
VAR _neutroTinta = "#112B42"
VAR _maloFondo   = "#FFEAEA"
VAR _maloTinta   = "#B00020"
VAR _acento = "#C6B27F"
-- Indicador informativo: el chip se mantiene neutro, porque una brecha
-- alta o baja no es por sí misma buena ni mala.
VAR _fondoChip = _neutroFondo
VAR _tintaChip = _neutroTinta
RETURN
    "<style>html,body{margin:0!important;padding:0!important;width:100%;height:100%;overflow:hidden!important;}#_w{display:flex;flex-direction:column;width:100%;height:100vh;box-sizing:border-box;border-left:4px solid " & _acento & ";border-radius:9px 0 0 9px;padding:12px 18px 12px 20px;background:#FFFFFF;font-family:Arial,'Segoe UI',sans-serif;}#_h{flex:0 0 auto;padding:0;}#_t{font-size:13px;font-weight:700;line-height:1.2;color:#112B42;}#_s{margin-top:4px;font-size:11px;font-weight:400;line-height:1.2;color:#58616E;}#_v{flex:1;min-height:0;display:flex;justify-content:space-between;align-items:center;gap:10px;}.val{font-size:23px;font-weight:700;line-height:1.15;color:#112B42;white-space:nowrap;}.lab{font-size:12px;font-weight:400;line-height:1.35;color:#112B42;white-space:nowrap;}.chip{padding:4px 12px;border-radius:1000px;font-size:12px;font-weight:700;line-height:1.4;white-space:nowrap;}</style>" &
    "<div id='_w'><div id='_h'>" &
    "<div id='_t'>Nuevos frente a antiguos</div>" &
    "<div id='_s'>Neto por segmento de estudiante y brecha en puntos porcentuales.</div>" &
    "</div><div id='_v'>" &
    "<div style='flex:1;display:flex;flex-direction:column;gap:2px;'>" &
    "<div class='val'>" & _fIzq & "</div><div class='lab'>Nuevos</div></div>" &
    "<div style='display:flex;flex-direction:column;align-items:center;gap:6px;'>" &
    "<div class='chip' style='background:" & _fondoChip & ";color:" & _tintaChip & ";'>" &
    _fChip & "</div><div class='lab'>Brecha (pp)</div></div>" &
    "<div style='flex:1;display:flex;flex-direction:column;align-items:flex-end;gap:2px;'>" &
    "<div class='val'>" & _fDer & "</div><div class='lab'>Antiguos</div></div>" &
    "</div></div>"
```

> **Por qué así.** Chip neutro por la misma razón que la anterior.

#### `[Card Nivel HTML]`

```dax
Card Nivel HTML =
-- Neto por modalidad de estudio y brecha en puntos porcentuales.
VAR _izq  = [% Neto Pregrado]
VAR _der  = [% Neto Advance]
VAR _chip = [Brecha Nivel]
VAR _hayComparacion =
    NOT ISBLANK ( _izq ) && NOT ISBLANK ( _der ) && NOT ISBLANK ( _chip )

-- Un guion largo comunica «sin dato» mejor que un cero.
VAR _fIzq  = IF ( ISBLANK ( _izq ),  "—", FORMAT ( _izq,  "0.0 %" ) )
VAR _fDer  = IF ( ISBLANK ( _der ),  "—", FORMAT ( _der,  "0.0 %" ) )
VAR _fChip = IF ( ISBLANK ( _chip ), "—", FORMAT ( _chip, "+0.0;-0.0;0.0" ) & " pp" )

-- Paleta de estado del chip (kit MODUSS).
VAR _buenoFondo  = "#E1F9EE"
VAR _buenoTinta  = "#007350"
VAR _neutroFondo = "#EEF2F7"
VAR _neutroTinta = "#112B42"
VAR _maloFondo   = "#FFEAEA"
VAR _maloTinta   = "#B00020"
VAR _acento = "#112B42"
-- Indicador informativo: el chip se mantiene neutro, porque una brecha
-- alta o baja no es por sí misma buena ni mala.
VAR _fondoChip = _neutroFondo
VAR _tintaChip = _neutroTinta
RETURN
    "<style>html,body{margin:0!important;padding:0!important;width:100%;height:100%;overflow:hidden!important;}#_w{display:flex;flex-direction:column;width:100%;height:100vh;box-sizing:border-box;border-left:4px solid " & _acento & ";border-radius:9px 0 0 9px;padding:12px 18px 12px 20px;background:#FFFFFF;font-family:Arial,'Segoe UI',sans-serif;}#_h{flex:0 0 auto;padding:0;}#_t{font-size:13px;font-weight:700;line-height:1.2;color:#112B42;}#_s{margin-top:4px;font-size:11px;font-weight:400;line-height:1.2;color:#58616E;}#_v{flex:1;min-height:0;display:flex;justify-content:space-between;align-items:center;gap:10px;}.val{font-size:23px;font-weight:700;line-height:1.15;color:#112B42;white-space:nowrap;}.lab{font-size:12px;font-weight:400;line-height:1.35;color:#112B42;white-space:nowrap;}.chip{padding:4px 12px;border-radius:1000px;font-size:12px;font-weight:700;line-height:1.4;white-space:nowrap;}</style>" &
    "<div id='_w'><div id='_h'>" &
    "<div id='_t'>Presencial frente a Advance</div>" &
    "<div id='_s'>Neto por modalidad de estudio y brecha en puntos porcentuales.</div>" &
    "</div><div id='_v'>" &
    "<div style='flex:1;display:flex;flex-direction:column;gap:2px;'>" &
    "<div class='val'>" & _fIzq & "</div><div class='lab'>Presencial</div></div>" &
    "<div style='display:flex;flex-direction:column;align-items:center;gap:6px;'>" &
    "<div class='chip' style='background:" & _fondoChip & ";color:" & _tintaChip & ";'>" &
    _fChip & "</div><div class='lab'>Brecha (pp)</div></div>" &
    "<div style='flex:1;display:flex;flex-direction:column;align-items:flex-end;gap:2px;'>" &
    "<div class='val'>" & _fDer & "</div><div class='lab'>Advance</div></div>" &
    "</div></div>"
```

> **Por qué así.** Presencial contra Advance, con la brecha en puntos.

## 3. Tabla desconectada `dim_segmento`

El anillo «Segmentación de satisfacción» necesita un eje categórico, y las tres
porciones son medidas, no una columna. Se resuelve con una tabla calculada de
tres filas que no se relaciona con el modelo:

```dax
dim_segmento =
DATATABLE (
    "segmento", STRING,
    "orden", INTEGER,
    {
        { "% Promotores", 1 },
        { "% Detractores", 2 },
        { "% Neutros", 3 }
    }
)
```

## 4. Reparaciones sobre el modelo heredado

La tabla `Medidas Carga Real` venía del ejemplo operativo del kit y apuntaba a
columnas que este modelo no tiene. Sin corregirlo, el modelo no valida:

| Referencia original | Acción |
| --- | --- |
| `encuesta[PERIODO]` | Repuntada a `encuesta[periodo]` |
| `encuesta[CAMPUS]` | Repuntada a `dim_campus[campus]` |
| `encuesta[CARRERA]` | Repuntada a `dim_carrera[banner_carrera]` |
| `encuesta[INSCRITOS]` | Repuntada a `encuesta[inscritos]` |
| `HORAS_FINALES`, `HORAS_PROGRAMADAS`, `VACANTES` | Medidas retiradas: no existe columna equivalente en este modelo |
