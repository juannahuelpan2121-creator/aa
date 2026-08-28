# 2 · Aprobadas y reprobadas desde la malla, rellenadas con CAPP

## 2.1 El principio: la malla es la columna vertebral

Hoy la tabla se arma **desde CAPP**, y por eso solo aparece lo que el estudiante
cursó. Una asignatura del plan que nunca tomó no existe en la vista.

El orden correcto se invierte:

```
   «malla» del programa/catálogo del estudiante      ← define TODAS las filas
        │
        ├── LEFT JOIN «capp_detalle»    (cursos usados)      → APROBADA
        ├── LEFT JOIN «capp_no_usadas»  (cursos no usados)   → REPROBADA
        └── sin coincidencia                                 → PENDIENTE
```

Con la malla como origen de filas, la rejilla sale completa por semestre y las
asignaturas pendientes aparecen solas, sin necesidad de inventarlas en DAX.

## 2.2 Cómo leer el informe CAPP

De la captura de *Requerimientos de Detalle* se desprenden dos reglas que
conviene fijar antes de escribir nada:

- **`Cmp` no es «aprobada».** En la última fila del ejemplo, `FIAD0001 TALLER DE
  INNOVACIÓN I` tiene `Cmp = No` y sin embargo el curso asociado
  (`ARQT 1126 ILUMINACION`, calif. `5.1`) está aprobado. `Cmp` indica si **la
  regla** quedó cumplida, no si **el curso** se aprobó. Una regla puede pedir
  4 créditos y tener solo 2 rendidos. Usar `Cmp` como estado de asignatura
  produce falsos reprobados.
- **Estar en el detalle sí es «aprobada».** CAPP solo aplica a una regla los
  cursos que cumplen la nota mínima. Que un curso aparezca en el detalle es la
  señal fiable de aprobación. Esta es la regla pedida: *CAPP → aprobadas*.

Y una advertencia sobre el otro lado:

- **«Cursos no utilizados» no es sinónimo de reprobada.** Esa sección junta
  cosas distintas: cursos reprobados, cursos aprobados que ya no caben en
  ninguna regla (electivos de sobra), y cursos de otro plan. Por eso el estado
  `REPROBADA` se asigna solo cuando el curso no usado **calza con una asignatura
  de la malla**. El resto se rotula `NO APLICADA` y no ensucia el avance.

## 2.3 Tabla resuelta: `malla_estado`

Una fila por `rut × programa × asignatura de malla`. Se construye **en SQL o en
Power Query, no en DAX**: es la misma decisión que en Solicitudes bajó una carga
de 17 millones de filas a una fila por solicitud
(`CONTEXTO_IA_INSTITUCIONAL.md` §5.3 y §6.5), y es la mitad del cambio 3.

| Columna | Tipo | Origen |
| --- | --- | --- |
| `rut` | string | `«alumno»` |
| `programa` | string | `«alumno»` |
| `catalogo` | string | `«alumno»` |
| `nivel_malla` | int64 | `«malla»` (semestre / año del plan) |
| `cod_asignatura` | string | `«malla»` |
| `nombre_asignatura` | string | `«malla»` |
| `creditos_malla` | double | `«malla»` |
| `tipo_asignatura` | string | `«malla»` (obligatoria / electivo) |
| `periodo_cursada` | int64 | CAPP (`Prdo`) |
| `curso_rendido` | string | CAPP (`Materia` + `Curso`) |
| `titulo_rendido` | string | CAPP (`Título`) |
| `creditos_rendidos` | double | CAPP (`Créditos`) |
| `calificacion` | double | CAPP (`Calif`) |
| `origen` | string | CAPP (`Origen`: `H` histórico, `T` transferencia…) |
| `regla_capp` | string | CAPP (`Regla`) |
| `estado` | string | derivado |
| `orden_estado` | int64 | derivado, para ordenar |

### Regla de `estado`

| Condición | `estado` | `orden_estado` |
| --- | --- | --- |
| Calza con `«capp_detalle»` | `APROBADA` | 1 |
| Calza con `«capp_no_usadas»` (y no con el detalle) | `REPROBADA` | 2 |
| Está en inscripción vigente del período actual | `INSCRITA` | 3 |
| Ninguna de las anteriores | `PENDIENTE` | 4 |

Si una asignatura calza con **ambos** lados —reprobó y luego aprobó— gana
`APROBADA`. El intento reprobado queda igual disponible como conteo aparte
(§2.6).

### Esqueleto SQL

```sql
WITH malla_alumno AS (
    -- Una fila por asignatura del plan que le corresponde a cada estudiante.
    SELECT
        a.rut,
        a.programa,
        a.catalogo,
        m.nivel_malla,
        m.cod_asignatura,
        m.nombre_asignatura,
        m.creditos          AS creditos_malla,
        m.tipo_asignatura
    FROM «alumno» a
    JOIN «malla» m
      ON  m.programa  = a.programa
      AND m.catalogo  = a.catalogo
),
usadas AS (
    -- Cursos que CAPP aplicó a una regla: aprobados.
    -- Deduplicar: una regla puede recibir el mismo curso más de una vez.
    SELECT
        rut,
        cod_asignatura,
        MAX(periodo)       AS periodo_cursada,
        MAX(curso_rendido) AS curso_rendido,
        MAX(titulo)        AS titulo_rendido,
        MAX(creditos)      AS creditos_rendidos,
        MAX(calificacion)  AS calificacion,
        MAX(origen)        AS origen,
        MAX(regla)         AS regla_capp
    FROM «capp_detalle»
    GROUP BY rut, cod_asignatura
),
no_usadas AS (
    -- Cursos que CAPP no aplicó a ninguna regla.
    -- Si el mismo curso se rindió varias veces, quedarse con el último intento.
    SELECT
        rut,
        cod_asignatura,
        MAX(periodo)      AS periodo_cursada,
        MAX(curso)        AS curso_rendido,
        MAX(titulo)       AS titulo_rendido,
        MAX(creditos)     AS creditos_rendidos,
        MAX(calificacion) AS calificacion,
        MAX(origen)       AS origen
    FROM «capp_no_usadas»
    GROUP BY rut, cod_asignatura
)
SELECT
    ma.*,
    COALESCE(u.periodo_cursada,   n.periodo_cursada)   AS periodo_cursada,
    COALESCE(u.curso_rendido,     n.curso_rendido)     AS curso_rendido,
    COALESCE(u.titulo_rendido,    n.titulo_rendido)    AS titulo_rendido,
    COALESCE(u.creditos_rendidos, n.creditos_rendidos) AS creditos_rendidos,
    COALESCE(u.calificacion,      n.calificacion)      AS calificacion,
    COALESCE(u.origen,            n.origen)            AS origen,
    u.regla_capp,
    CASE
        WHEN u.cod_asignatura IS NOT NULL THEN 'APROBADA'
        WHEN n.cod_asignatura IS NOT NULL THEN 'REPROBADA'
        ELSE 'PENDIENTE'
    END AS estado,
    CASE
        WHEN u.cod_asignatura IS NOT NULL THEN 1
        WHEN n.cod_asignatura IS NOT NULL THEN 2
        ELSE 4
    END AS orden_estado
FROM malla_alumno ma
LEFT JOIN usadas    u ON u.rut = ma.rut AND u.cod_asignatura = ma.cod_asignatura
LEFT JOIN no_usadas n ON n.rut = ma.rut AND n.cod_asignatura = ma.cod_asignatura
```

Control obligatorio antes de publicar, en la línea del control de Solicitudes
(§7.3 del contexto institucional):

```sql
SELECT COUNT(*) AS filas,
       COUNT(DISTINCT rut || '|' || cod_asignatura) AS pares
FROM (<query>) q;
-- filas debe ser igual a pares: una fila por asignatura de malla y estudiante.
```

## 2.4 El cruce que hay que validar a mano

El punto frágil es `cod_asignatura`. La malla usa el código del plan
(`ARQTE001`, `ELEFORIN01`, `FIAD0001`) y CAPP informa además `Materia` + `Curso`
del curso realmente rendido (`ARQT 1035`, `FILS 0005`). En la captura se ve el
caso claro:

```
ARQTE002 CIUDAD Y TERRITORIO I_TEORIA   ←  se cumple con  ARQT 1035 + ARQT 1045
ELEFORIN01 ELECTIVO FORMACIÓN INTEGRAL  ←  se cumple con  FILS 0005
```

Es decir: **la asignatura de malla es la regla, no el curso**. El cruce correcto
va contra la columna `Regla` de CAPP, que es la que contiene el código del plan,
y no contra `Materia`+`Curso`. Dos consecuencias:

- Una asignatura de malla puede consumir **varios** cursos rendidos
  (`ARQTE002` toma dos). Por eso `usadas` agrupa por `rut, cod_asignatura`, y
  para mostrar el detalle conviene además conservar la lista concatenada de
  cursos rendidos.
- Para electivos, la regla es genérica (`ELEFORIN01`) y el curso concreto varía
  por estudiante. La rejilla debe mostrar el nombre de la regla y, debajo, el
  curso efectivamente rendido.

Ampliación de `usadas` para conservar el detalle sin perder la granularidad de
una fila por asignatura de malla:

```sql
    ARRAY_JOIN(ARRAY_AGG(materia || ' ' || curso), ', ') AS cursos_rendidos,
    SUM(creditos)                                        AS creditos_rendidos,
    COUNT(*)                                             AS n_cursos_rendidos
```

## 2.5 Medidas de la hoja

Con `malla_estado` materializada, las medidas son conteos simples y baratos:

```dax
Asignaturas Malla   = COUNTROWS ( malla_estado )
Asignaturas Aprob   = CALCULATE ( [Asignaturas Malla], malla_estado[estado] = "APROBADA" )
Asignaturas Reprob  = CALCULATE ( [Asignaturas Malla], malla_estado[estado] = "REPROBADA" )
Asignaturas Pend    = CALCULATE ( [Asignaturas Malla], malla_estado[estado] = "PENDIENTE" )

Créditos Malla      = SUM ( malla_estado[creditos_malla] )
Créditos Aprobados  = CALCULATE ( SUM ( malla_estado[creditos_malla] ), malla_estado[estado] = "APROBADA" )
% Avance Malla      = DIVIDE ( [Créditos Aprobados], [Créditos Malla] )

PGA =
DIVIDE (
    SUMX ( FILTER ( malla_estado, malla_estado[estado] = "APROBADA" ),
           malla_estado[calificacion] * malla_estado[creditos_rendidos] ),
    CALCULATE ( SUM ( malla_estado[creditos_rendidos] ), malla_estado[estado] = "APROBADA" )
)
```

`% Avance` se calcula sobre **créditos**, no sobre número de asignaturas: es la
métrica que corresponde y coincide con el `Total Créditos y PGA` del pie del
informe CAPP.

## 2.6 Color por estado

Una única medida de color, reutilizable en formato condicional de matriz y en
las tarjetas HTML:

```dax
Color Estado =
SWITCH (
    SELECTEDVALUE ( malla_estado[estado] ),
    "APROBADA",  "#2E7D5B",   -- verde institucional sobrio
    "REPROBADA", "#B4443C",   -- rojo, mismo peso visual que el verde
    "INSCRITA",  "#C6B27F",   -- dorado MODUSS
    "PENDIENTE", "#98A2B3",   -- gris: aún no cursada, no es un problema
    "#98A2B3"
)
```

Los cuatro tonos están calibrados para leerse sobre `#FFFFFF` con contraste
suficiente. `PENDIENTE` va en gris a propósito: no debe competir visualmente
con lo reprobado.

## 2.7 Visual de la rejilla

Matriz sobre `malla_estado`:

- **Filas**: `nivel_malla` › `cod_asignatura` + `nombre_asignatura`.
- **Valores**: `estado`, `periodo_cursada`, `cursos_rendidos`, `creditos_malla`,
  `calificacion`.
- **Formato condicional** de fondo sobre `estado` con `[Color Estado]`, campo
  por valor.
- **Diseño**: `Tabular`, subtotales de fila apagados salvo el nivel, `+/-`
  desactivado. Los subtotales y la expansión son de los mayores costos de
  render en una matriz.
- Ordenar por `nivel_malla`, luego `orden_estado`, luego `cod_asignatura`.

Si además se quiere el bloque de resumen tipo tarjeta (aprobadas / reprobadas /
pendientes / % avance), armarlo como **una sola** medida HTML con `grid` de
cuatro columnas, siguiendo `HTML KPI Resumen` de Solicitudes. No cuatro tarjetas
nativas: cuatro visuales son cuatro consultas.
