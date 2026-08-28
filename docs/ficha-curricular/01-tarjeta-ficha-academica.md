# 1 · Tarjeta «Ficha Académica»

## 1.1 Por qué sigue oculta

La tarjeta muestra el texto de espera aun con Nivel y Programa seleccionados.
La causa está en la **guarda** de la medida, no en los datos. El patrón habitual
—y el que falla— es este:

```dax
IF (
    ISFILTERED ( «dim_nivel»[nivel] ) && ISFILTERED ( «dim_programa»[programa] ),
    <ficha>,
    "Seleccione un Nivel Académico y un Programa para visualizar los datos del estudiante."
)
```

`ISFILTERED` pregunta por **la columna que alimenta la segmentación**, no por el
dato que la tarjeta va a leer. Se rompe en cuatro escenarios, y en la hoja
`Ficha` se dan al menos dos a la vez:

1. **La segmentación y la guarda apuntan a columnas distintas.** El slicer de
   Programa se construyó sobre `«malla»[programa]` o sobre una tabla de
   catálogo, y la guarda evalúa `«alumno»[programa]`. Son dos columnas
   distintas: filtrar una no hace `ISFILTERED` verdadera en la otra.
2. **No hay propagación entre esas tablas.** Sin relación activa —o con la
   relación en la dirección contraria— el filtro del slicer nunca llega a la
   tabla que la tarjeta lee. La guarda es falsa y además la ficha vendría vacía.
3. **El slicer está en «Todas».** En la primera captura Programa = `Todas`; ahí
   ocultar es correcto. En la segunda ya hay un programa elegido y sigue
   oculta: eso descarta que el único problema sea el valor por defecto.
4. **La guarda exige dos condiciones cuando el estudiante ya resuelve una.**
   Con `Estudiante = 100038455` y `Nivel = Magister`, el programa queda
   determinado por el propio estudiante. Exigir además `ISFILTERED` sobre
   Programa agrega una condición que el usuario ya satisfizo por otra vía.

## 1.2 Diagnóstico en 2 minutos

Antes de reemplazar nada, poner esta medida en una tarjeta suelta de la hoja
`Ficha` y mirar qué devuelve con Nivel y Programa ya seleccionados:

```dax
_diag Ficha =
VAR _nFilas   = CALCULATE ( COUNTROWS ( «alumno» ) )
VAR _rut      = SELECTEDVALUE ( «alumno»[rut] )
VAR _programa = SELECTEDVALUE ( «alumno»[programa] )
VAR _nivel    = SELECTEDVALUE ( «alumno»[nivel_academico] )
RETURN
    "filas visibles en «alumno»: " & COALESCE ( _nFilas, 0 ) &
    "  ·  rut: " & COALESCE ( _rut, "(varios o ninguno)" ) &
    "  ·  programa: " & COALESCE ( _programa, "(varios o ninguno)" ) &
    "  ·  nivel: " & COALESCE ( _nivel, "(varios o ninguno)" ) &
    "  ·  ISFILTERED nivel: " & ISFILTERED ( «alumno»[nivel_academico] ) &
    "  ·  ISFILTERED programa: " & ISFILTERED ( «alumno»[programa] )
```

Lectura del resultado:

| Qué se ve | Qué significa | Qué corregir |
| --- | --- | --- |
| `filas visibles` = 0 | El filtro llega pero no hay fila que cumpla | Revisar el cruce estudiante–programa en el origen |
| `filas visibles` alto y `rut` = `(varios…)` | El filtro **no** está propagando | Relación faltante o en dirección contraria (§1.3) |
| `rut` y `programa` resueltos pero `ISFILTERED` = `False` | La guarda mira la columna equivocada | Reemplazar la guarda (§1.4) |

El caso 3 es el que corresponde a las capturas: el dato resuelve, la guarda no.

## 1.3 Regla de modelo

La segmentación y la tarjeta tienen que terminar en la **misma** tabla.

- Construir los cuatro slicers (`Nivel Académico`, `Estudiante`, `Programa`,
  `Campus`) sobre columnas de `«alumno»`, o sobre dimensiones con relación
  **activa, uno-a-muchos, dirección única** hacia `«alumno»`.
- No usar filtrado bidireccional para forzar la propagación: encadena filtros
  entre hechos de distinta granularidad y es una causa conocida de resultados
  vacíos en estos paneles (`CONTEXTO_IA_INSTITUCIONAL.md` §6.8).
- Si `«alumno»` tiene una fila por estudiante-programa, un estudiante con dos
  programas resuelve solo cuando además se elige el programa. Eso es correcto y
  la guarda de §1.4 lo maneja sola: pide **una fila**, no dos slicers tocados.

## 1.4 Guarda correcta

La guarda no debe preguntar «¿tocó el usuario estos filtros?» sino
**«¿el contexto actual resuelve a un único estudiante-programa?»**. Así funciona
sea cual sea el camino por el que el usuario llegó: por estudiante, por
programa, o por ambos.

```dax
Ficha Académica HTML =
VAR _rut      = SELECTEDVALUE ( «alumno»[rut] )
VAR _programa = SELECTEDVALUE ( «alumno»[programa] )
VAR _resuelve = NOT ISBLANK ( _rut ) && NOT ISBLANK ( _programa )
```

`SELECTEDVALUE` devuelve el valor cuando queda **exactamente uno** visible y
`BLANK()` cuando quedan varios o ninguno. Es exactamente la condición que la
tarjeta necesita, y no depende de qué columna alimenta cada slicer.

## 1.5 Medida completa, con colores MODUSS

Una sola medida HTML dibuja las dos columnas de la ficha. Va en **un solo**
visual *HTML Content*: cada visual HTML adicional es una consulta DAX más y un
iframe más que renderizar (ver `03-rendimiento.md` §3.2).

```dax
Ficha Académica HTML =
VAR _rut      = SELECTEDVALUE ( «alumno»[rut] )
VAR _programa = SELECTEDVALUE ( «alumno»[programa] )
VAR _resuelve = NOT ISBLANK ( _rut ) && NOT ISBLANK ( _programa )

VAR _nombre   = COALESCE ( SELECTEDVALUE ( «alumno»[nombre_completo] ), "" )
VAR _sede     = COALESCE ( SELECTEDVALUE ( «alumno»[sede] ), "—" )
VAR _estatus  = COALESCE ( SELECTEDVALUE ( «alumno»[estatus] ), "—" )
VAR _facultad = COALESCE ( SELECTEDVALUE ( «alumno»[facultad] ), "—" )
VAR _conv     = COALESCE ( SELECTEDVALUE ( «alumno»[asig_convalidaciones] ), "—" )
VAR _sust     = COALESCE ( SELECTEDVALUE ( «alumno»[asig_sustituciones] ), "—" )
VAR _insc     = COALESCE ( SELECTEDVALUE ( «alumno»[asig_inscritas] ), "—" )
VAR _cond     = COALESCE ( SELECTEDVALUE ( «alumno»[condicion_estudiante] ), "—" )

VAR _css =
    "<style>html,body{margin:0;padding:0;background:transparent;" &
    "font-family:Arial,Segoe UI,sans-serif;overflow:hidden}" &
    ".card{box-sizing:border-box;height:calc(100% - 2px);background:#fff;" &
    "border:1px solid #D9DEE7;border-left:4px solid #C6B27F;border-radius:9px;" &
    "box-shadow:0 3px 10px rgba(17,43,66,.06);padding:16px 20px;color:#112B42}" &
    ".hd{font-size:18px;font-weight:700;line-height:22px}" &
    ".sb{margin-top:2px;font-size:11px;color:#8A7440;font-weight:600;" &
    "text-transform:uppercase;letter-spacing:.4px}" &
    ".rule{margin:11px 0 9px;height:2px;background:#C6B27F;width:56px}" &
    ".grid{display:grid;grid-template-columns:1fr 1fr;gap:0 28px}" &
    ".row{display:flex;justify-content:space-between;align-items:baseline;" &
    "gap:12px;padding:6px 10px;border-radius:5px;font-size:12px}" &
    ".row:nth-child(odd){background:#F7F9FC}" &
    ".k{color:#58616E}.v{font-weight:700;text-align:right}" &
    ".empty{display:flex;flex-direction:column;justify-content:center;" &
    "height:100%;color:#58616E;font-size:12px}" &
    ".empty b{display:block;color:#112B42;font-size:17px;margin-bottom:6px}" &
    "</style>"

VAR _vacia =
    "<div class='card'><div class='empty'><b>Ficha Académica</b>" &
    "Seleccione un <b style='display:inline;font-size:12px'>Nivel Académico</b> " &
    "y un <b style='display:inline;font-size:12px'>Programa</b> " &
    "para visualizar los datos del estudiante.</div></div>"

VAR _ficha =
    "<div class='card'>" &
    "<div class='hd'>" & _nombre & "</div>" &
    "<div class='sb'>" & _programa & "</div>" &
    "<div class='rule'></div>" &
    "<div class='grid'>" &
    "<div class='row'><span class='k'>RUT</span><span class='v'>" & _rut & "</span></div>" &
    "<div class='row'><span class='k'>Asig. Convalidaciones</span><span class='v'>" & _conv & "</span></div>" &
    "<div class='row'><span class='k'>Sede</span><span class='v'>" & _sede & "</span></div>" &
    "<div class='row'><span class='k'>Asig. Sustituciones</span><span class='v'>" & _sust & "</span></div>" &
    "<div class='row'><span class='k'>Estatus</span><span class='v'>" & _estatus & "</span></div>" &
    "<div class='row'><span class='k'>Asig. Inscritas</span><span class='v'>" & _insc & "</span></div>" &
    "<div class='row'><span class='k'>Facultad</span><span class='v'>" & _facultad & "</span></div>" &
    "<div class='row'><span class='k'>Condición Estudiante</span><span class='v'>" & _cond & "</span></div>" &
    "</div></div>"

RETURN
    _css & IF ( _resuelve, _ficha, _vacia )
```

Notas de armado:

- El `grid` de dos columnas se llena **por filas**, así que el orden de los
  `div.row` alterna izquierda/derecha: RUT, Convalidaciones, Sede,
  Sustituciones, Estatus, Inscritas, Facultad, Condición. Ese orden reproduce la
  disposición actual con una sola rejilla en lugar de dos tarjetas separadas.
- `.row:nth-child(odd)` da el zebrado con `#F7F9FC` en vez del gris plano
  actual, que no pertenece a la paleta.
- El borde izquierdo dorado es el único borde de color, según el estándar.
- `COALESCE(..., "—")` evita que un campo nulo rompa la concatenación y deje la
  tarjeta en blanco.

## 1.6 Chips de contexto en el encabezado

El estándar pide que los filtros activos se vean en el encabezado y cambien a
dorado. Es el mismo patrón de `Encabezado Resumen` en Solicitudes:

```dax
Encabezado Ficha =
VAR _vNivel  = IF ( ISFILTERED ( «alumno»[nivel_academico] ), COALESCE ( SELECTEDVALUE ( «alumno»[nivel_academico] ), "Varios" ), "Todos" )
VAR _vProg   = IF ( ISFILTERED ( «alumno»[programa] ),        COALESCE ( SELECTEDVALUE ( «alumno»[programa] ),        "Varios" ), "Todos" )
VAR _vCampus = IF ( ISFILTERED ( «alumno»[sede] ),            COALESCE ( SELECTEDVALUE ( «alumno»[sede] ),            "Varios" ), "Todas" )
VAR _cNivel  = IF ( ISFILTERED ( «alumno»[nivel_academico] ), "#F3E7C4", "#EAF1FB" )
VAR _cProg   = IF ( ISFILTERED ( «alumno»[programa] ),        "#F3E7C4", "#EAF1FB" )
VAR _cCampus = IF ( ISFILTERED ( «alumno»[sede] ),            "#F3E7C4", "#EAF1FB" )
RETURN
    "<style>html,body{margin:0;padding:0;background:transparent;font-family:Arial,Segoe UI,sans-serif;overflow:hidden}" &
    ".chips{display:flex;gap:7px;align-items:center;font-size:10px;color:#475569;white-space:nowrap;overflow:hidden}" &
    ".chip{padding:4px 9px;border-radius:999px;color:#112B42}</style>" &
    "<div class='chips'><span>Filtros aplicados:</span>" &
    "<span class='chip' style='background:" & _cNivel  & "'>Nivel: <b>"    & _vNivel  & "</b></span>" &
    "<span class='chip' style='background:" & _cProg   & "'>Programa: <b>" & _vProg   & "</b></span>" &
    "<span class='chip' style='background:" & _cCampus & "'>Campus: <b>"   & _vCampus & "</b></span>" &
    "</div>"
```

Aquí `ISFILTERED` **sí** es el operador correcto: el chip informa si el usuario
tocó el filtro. Lo que no debe hacer es gobernar la visibilidad de la tarjeta.
