# Instrucciones de trabajo · hoja **Ficha** del panel Ficha Curricular

> Documento de traspaso para una sesión de Claude Code **local**, con acceso a
> la carpeta del proyecto. Es una lista de actividades, no una autorización
> general: confirmar con el usuario antes de publicar o de tocar algo fuera del
> alcance declarado.

## 0 · Contexto

**Proyecto:**

```text
C:\Users\juan.nahuelpan\OneDrive - Universidad San Sebastian\Desktop\Paneles\Ficha Curricular
```

**Conocimiento institucional** (leer antes de empezar):

```text
C:\Users\juan.nahuelpan\OneDrive - Universidad San Sebastian\Desktop\Paneles
repo: juannahuelpan2121-creator/Paneles  →  CONTEXTO_IA_INSTITUCIONAL.md
```

**Diseño detrás de estas actividades**, con el código completo y el porqué de
cada decisión:

```text
repo: juannahuelpan2121-creator/aa
rama: claude/ficha-curricular-improvements-xa3fvg
ruta: docs/ficha-curricular/
```

**Alcance:** únicamente la hoja `Ficha`. No modificar otras páginas, no
regenerar páginas completas, no reescribir consultas Power Query existentes
salvo lo que pide la Actividad 2.

**Estándar visual:** kit MODUSS, ya validado en `Encuesta de Servicio` y
`Solicitudes Operacionales`.

| Rol | Color |
| --- | --- |
| Fondo | `#FFFFFF` |
| Azul institucional | `#112B42` |
| Dorado (acento y borde izquierdo) | `#C6B27F` |
| Dorado texto | `#8A7440` |
| Chip sin selección | `#EAF1FB` |
| Chip con filtro activo | `#F3E7C4` |
| Bordes | `#D9DEE7` / `#E1E6ED` |
| Texto secundario | `#58616E` |

Tarjeta canónica: fondo blanco, `border:1px solid #D9DEE7`,
`border-left:4px solid #C6B27F`, `border-radius:9px`,
`box-shadow:0 3px 10px rgba(17,43,66,.06)`.

---

## 1 · Preparación

- [ ] Verificar que **Power BI Desktop esté cerrado** (`PBIDesktop.exe` sin
      procesos). Editar el PBIP con el proyecto abierto corrompe el estado.
- [ ] Crear un ZIP de respaldo de la carpeta completa, con fecha en el nombre.
- [ ] Inventariar el modelo antes de tocarlo y **anotar los nombres reales**:

      Ficha Curricular.SemanticModel/definition/tables/*.tmdl
      Ficha Curricular.SemanticModel/definition/relationships.tmdl
      Ficha Curricular.SemanticModel/definition/expressions.tmdl

      Rellenar esta tabla, que el resto de las actividades da por resuelta:

      | Marcador           | Nombre real |
      | ------------------ | ----------- |
      | «alumno»           |             |
      | «malla»            |             |
      | «capp_detalle»     |             |
      | «capp_no_usadas»   |             |
      | «_Medidas Ficha»   |             |

- [ ] Localizar la hoja `Ficha` en
      `Ficha Curricular.Report/definition/pages/` y listar sus visuales.
- [ ] Anotar a qué tabla y columna apunta **cada una de las cuatro
      segmentaciones** (Nivel Académico, Estudiante, Programa, Campus). Este
      dato es el que resuelve la Actividad 2.

**Criterio de término:** la tabla de marcadores está completa y se sabe qué
columna alimenta cada slicer.

---

## 2 · Diagnóstico de la tarjeta

La tarjeta «Ficha Académica» queda en el mensaje *«Seleccione un Nivel Académico
y un Programa»* aun con Nivel y Programa elegidos. **Antes de reemplazar nada**,
confirmar cuál de los escenarios es.

- [ ] Crear esta medida y ponerla en una tarjeta suelta de la hoja `Ficha`:

```dax
_diag Ficha =
VAR _nFilas   = CALCULATE ( COUNTROWS ( «alumno» ) )
VAR _rut      = SELECTEDVALUE ( «alumno»[rut] )
VAR _programa = SELECTEDVALUE ( «alumno»[programa] )
VAR _nivel    = SELECTEDVALUE ( «alumno»[nivel_academico] )
RETURN
    "filas visibles: " & COALESCE ( _nFilas, 0 ) &
    "  ·  rut: " & COALESCE ( _rut, "(varios o ninguno)" ) &
    "  ·  programa: " & COALESCE ( _programa, "(varios o ninguno)" ) &
    "  ·  nivel: " & COALESCE ( _nivel, "(varios o ninguno)" ) &
    "  ·  ISFILTERED nivel: " & ISFILTERED ( «alumno»[nivel_academico] ) &
    "  ·  ISFILTERED programa: " & ISFILTERED ( «alumno»[programa] )
```

- [ ] Abrir el PBIP, seleccionar `Nivel = Magister` y
      `Estudiante = 100038455` y leer el resultado:

| Qué muestra | Diagnóstico | Qué hacer |
| --- | --- | --- |
| `filas visibles` = 0 | El filtro llega, no hay fila que cumpla | Revisar el cruce estudiante–programa en el origen. **Detenerse y avisar al usuario.** |
| `filas visibles` alto y `rut` = `(varios…)` | El filtro no propaga | Actividad 3, paso de relaciones |
| `rut` y `programa` resueltos, `ISFILTERED` = `False` | La guarda mira la columna equivocada | Actividad 3, caso esperado |

- [ ] Registrar el resultado en el mensaje final al usuario.

**Criterio de término:** se sabe cuál de las tres filas aplica. La medida
`_diag Ficha` se elimina al cerrar la Actividad 5.

---

## 3 · Actividad 1 — Tarjeta «Ficha Académica»

**Objetivo:** que la tarjeta aparezca cuando el contexto resuelve a un único
estudiante-programa, y que use la paleta institucional.

**Por qué falla hoy:** la guarda usa `ISFILTERED` sobre las columnas que
alimentan las segmentaciones. Eso pregunta *«¿tocó el usuario el filtro?»*,
no *«¿tengo el dato?»*. Si el slicer de Programa vive en una tabla distinta de
la que lee la tarjeta, `ISFILTERED` es falsa aunque el dato esté resuelto.
Además, con el estudiante elegido el programa ya queda determinado, así que
exigir las dos condiciones agrega un requisito que el usuario ya satisfizo por
otra vía.

**Archivos:**

- `Ficha Curricular.SemanticModel/definition/tables/«_Medidas Ficha».tmdl`
- `Ficha Curricular.Report/definition/pages/«ficha»/visuals/«tarjeta»/visual.json`

**Pasos:**

- [ ] Reemplazar la guarda por `SELECTEDVALUE` sobre la tabla que la tarjeta
      **lee**, no sobre la que alimenta el slicer. `SELECTEDVALUE` devuelve el
      valor cuando queda exactamente uno visible y `BLANK()` si quedan varios o
      ninguno: es exactamente la condición necesaria, y funciona sea cual sea el
      camino por el que el usuario llegó.
- [ ] Crear la medida `Ficha Académica HTML` completa según
      `docs/ficha-curricular/01-tarjeta-ficha-academica.md` §1.5. Estructura:

```dax
Ficha Académica HTML =
VAR _rut      = SELECTEDVALUE ( «alumno»[rut] )
VAR _programa = SELECTEDVALUE ( «alumno»[programa] )
VAR _resuelve = NOT ISBLANK ( _rut ) && NOT ISBLANK ( _programa )
-- … campos con COALESCE ( …, "—" ) para que un nulo no rompa la concatenación
RETURN
    _css & IF ( _resuelve, _ficha, _vacia )
```

- [ ] **Fusionar las dos tarjetas actuales en un solo visual** HTML Content, con
      una rejilla `grid-template-columns:1fr 1fr`. El `grid` se llena por filas,
      así que el orden de los `div.row` alterna izquierda/derecha: RUT,
      Convalidaciones, Sede, Sustituciones, Estatus, Inscritas, Facultad,
      Condición.
- [ ] Aplicar la paleta: borde izquierdo dorado como único borde de color,
      zebrado `#F7F9FC` con `.row:nth-child(odd)` en lugar del gris plano
      actual, títulos en `#112B42`, etiquetas en `#58616E`.
- [ ] Crear `Encabezado Ficha` con los chips de contexto (§1.6). Aquí
      `ISFILTERED` **sí** es correcto: el chip informa si el filtro fue tocado.
      Lo que no debe hacer es gobernar la visibilidad de la tarjeta.
- [ ] Eliminar el visual sobrante tras la fusión y su entrada en `page.json`.

**Criterio de aceptación:**

- Con Nivel + Programa seleccionados, la tarjeta muestra los datos.
- Con solo Estudiante seleccionado, si ese estudiante tiene un único programa,
  **también** muestra los datos.
- Sin selección, muestra el mensaje de espera.
- Los chips del encabezado pasan de `#EAF1FB` a `#F3E7C4` al filtrar.

---

## 4 · Actividad 2 — Aprobadas y reprobadas desde la malla

**Objetivo:** que la rejilla se arme desde la malla del estudiante y se rellene
con CAPP, de modo que las asignaturas nunca cursadas también aparezcan.

**El cambio de fondo:** hoy la tabla se arma *desde CAPP*, y por eso solo se ve
lo cursado. Se invierte el origen de filas:

```
   «malla» del programa/catálogo del estudiante      ← define TODAS las filas
        ├── LEFT JOIN «capp_detalle»    (usados)     → APROBADA
        ├── LEFT JOIN «capp_no_usadas»  (no usados)  → REPROBADA
        └── sin coincidencia                          → PENDIENTE
```

**Dos reglas de lectura de CAPP que hay que respetar:**

1. **`Cmp` no significa «aprobada».** En el informe de referencia, `FIAD0001
   TALLER DE INNOVACIÓN I` tiene `Cmp = No` y el curso asociado
   (`ARQT 1126 ILUMINACIÓN`) está con nota `5.1`. `Cmp` indica si **la regla**
   quedó cumplida, no si **el curso** se aprobó. Usarlo como estado produce
   falsos reprobados.
2. **El cruce va contra la columna `Regla`, no contra `Materia`+`Curso`.** La
   asignatura de malla es la regla. `ARQTE002 CIUDAD Y TERRITORIO I_TEORIA` se
   cumple con dos cursos (`ARQT 1035` y `ARQT 1045`), y los electivos como
   `ELEFORIN01` son reglas genéricas que cada estudiante cubre con un curso
   distinto.

**Y una acotación a la regla pedida:** «CAPP no usadas → reprobadas» aplica
**solo** cuando el curso calza con una asignatura de la malla. Esa sección
mezcla reprobados con electivos aprobados que ya no caben en ninguna regla y con
ramos de otro plan. Sin ese filtro, los reprobados salen inflados. El resto se
rotula `NO APLICADA`.

**Archivos:**

- `SemanticModel/definition/expressions.tmdl` — consultas M
- `SemanticModel/definition/tables/malla_estado.tmdl` — tabla nueva
- `SemanticModel/definition/relationships.tmdl` — `«alumno»` → `malla_estado`
- `SemanticModel/definition/tables/«_Medidas Ficha».tmdl` — medidas de avance
- `Report/definition/pages/«ficha»/visuals/«matriz»/visual.json`

**Pasos:**

- [ ] Confirmar con el usuario **de dónde sale la malla** (tabla del Data Lake,
      Excel, o si aún no está en el modelo) y **si existe la sección «Cursos no
      utilizados»** como dataset separado. De lo segundo depende todo el estado
      `REPROBADA`. Si no existe, **detenerse y avisar**: sin ese origen la
      actividad no se puede completar como está especificada.
- [ ] Construir `malla_estado` **en SQL o Power Query, nunca en DAX**. Una fila
      por `rut × programa × asignatura de malla`. Esquema y SQL completo en
      `docs/ficha-curricular/02-malla-capp.md` §2.3.
- [ ] Estado y orden:

| Condición | `estado` | `orden_estado` |
| --- | --- | --- |
| Calza con `«capp_detalle»` | `APROBADA` | 1 |
| Calza con `«capp_no_usadas»` y no con el detalle | `REPROBADA` | 2 |
| Está en inscripción vigente | `INSCRITA` | 3 |
| Ninguna de las anteriores | `PENDIENTE` | 4 |

      Si calza con ambos lados —reprobó y luego aprobó— gana `APROBADA`.

- [ ] Deduplicar al agrupar: una asignatura de malla puede consumir varios
      cursos rendidos. Conservar la lista concatenada con
      `ARRAY_JOIN(ARRAY_AGG(materia || ' ' || curso), ', ')`.
- [ ] Control de granularidad, obligatorio:

```sql
SELECT COUNT(*) AS filas,
       COUNT(DISTINCT rut || '|' || cod_asignatura) AS pares
FROM (<query>) q;
-- filas debe ser igual a pares.
```

- [ ] Crear las medidas de avance (§2.5). `% Avance` se calcula sobre
      **créditos**, no sobre número de asignaturas: es lo que corresponde y
      coincide con el `Total Créditos y PGA` del pie del informe CAPP.
- [ ] Crear `Color Estado` (§2.6): `APROBADA` `#2E7D5B`, `REPROBADA` `#B4443C`,
      `INSCRITA` `#C6B27F`, `PENDIENTE` `#98A2B3`. El gris de `PENDIENTE` es
      deliberado: no debe competir visualmente con lo reprobado.
- [ ] Reapuntar la matriz a `malla_estado`: filas `nivel_malla` ›
      `cod_asignatura` + `nombre_asignatura`; valores `estado`,
      `periodo_cursada`, `cursos_rendidos`, `creditos_malla`, `calificacion`;
      formato condicional de fondo con `[Color Estado]`, campo por valor.

**Criterio de aceptación:**

- `filas = pares` en el control de granularidad.
- Un estudiante nuevo, sin cursos, muestra la malla completa en `PENDIENTE`.
- Un ramo reprobado y luego aprobado aparece como `APROBADA`.
- `% Avance` coincide con el `Total Créditos` del informe CAPP en un caso de
  prueba acordado con el usuario.

---

## 5 · Actividad 3 — Rendimiento

**Objetivo:** que tarjetas y tablas carguen rápido. Ordenado por impacto real;
los tres primeros puntos explican casi todo el tiempo de espera.

- [ ] **Resolver malla × CAPP fuera de DAX.** Si la rejilla se arma con
      `GENERATE`, `ADDCOLUMNS`, `NATURALLEFTOUTERJOIN` o `SUMMARIZE` sobre las
      tablas CAPP en crudo, ese trabajo se repite en cada interacción y para
      cada visual. Con `malla_estado` materializada queda en un `COUNTROWS`
      barato. Es la Actividad 2 y es la mitad de esta.
- [ ] **No importar el detalle largo de CAPP al modelo.** Mantenerlo como
      consulta SQL aparte para auditoría. Precedente institucional: en
      Solicitudes esta separación bajó una carga de 17 millones de filas a
      154.730.
- [ ] **Una medida HTML por bloque, no por indicador.** Cada visual HTML Content
      es una consulta DAX **más** un iframe que el navegador crea, estiliza y
      pinta. El patrón del repo es `HTML KPI Resumen`, que dibuja seis tarjetas
      en un solo visual. El `<style>` va una sola vez al inicio de la medida.
- [ ] **Cortocircuitar las medidas caras** cuando no hay estudiante:

```dax
VAR _rut = SELECTEDVALUE ( «alumno»[rut] )
RETURN IF ( ISBLANK ( _rut ), BLANK (), <cálculo real> )
```

      La guarda va **al principio**. Puesta al final, dentro del `IF` de
      presentación, el cálculo ya se ejecutó y no se ahorra nada.

- [ ] **Modelo:** quitar columnas que ningún visual usa; desactivar *Fecha y
      hora automáticas*; `periodo` como `int64` y no texto; ordenar el origen
      por columnas de baja cardinalidad antes de importar; eliminar tablas sin
      consumidores.
- [ ] **Relaciones:** una sola activa, uno a muchos, dirección única, desde
      `«alumno»` hacia `malla_estado`. **Sin filtrado bidireccional** — es causa
      documentada de resultados vacíos en estos paneles (§6.8 del contexto
      institucional). Columnas llave del mismo tipo en ambos lados.
- [ ] **Interacciones:** dejar las segmentaciones filtrando y poner en
      **Ninguna** el resto de las combinaciones. Activar *Reducción de consultas
      → Deshabilitar resaltado cruzado*.
- [ ] **Matriz:** subtotales apagados salvo el de nivel; `+/-` desactivado si va
      expandida; proyectar solo las columnas que se muestran; formato
      condicional por medida y no por reglas de rango encadenadas; orden fijo
      (`nivel_malla`, `orden_estado`, `cod_asignatura`).

**Criterio de aceptación:** ningún visual sobre **300 ms** de consulta DAX con
un estudiante seleccionado, medido con el Analizador de rendimiento y con el
PBIP recién reabierto.

---

## 6 · Validación y cierre

- [ ] Eliminar la medida `_diag Ficha` y su tarjeta.
- [ ] Validar que todos los JSON del `.Report` sean JSON válido.
- [ ] Verificar codificación **UTF-8** en TMDL, JSON, SQL y Markdown: buscar
      `InscripciÃ³n` y similares.
- [ ] Verificar que no queden `queryRef` con más de un `displayName` — error
      conocido que impide abrir el PBIP.
- [ ] **Cerrar y reabrir** el PBIP: es la validación final del motor y además
      limpia la caché antes de medir rendimiento.
- [ ] Ejecutar el **Analizador de rendimiento** (Vista → Analizador de
      rendimiento → Actualizar objetos visuales) y anotar, por visual, `Consulta
      DAX`, `Presentación visual` y `Otros`.
- [ ] Recorrer los criterios de aceptación de las Actividades 1, 2 y 3.
- [ ] Sincronizar la carpeta al repositorio `Paneles`, revisar `git diff` y
      hacer commit descriptivo. **Publicar solo si el usuario lo pide.**

**Entregar al usuario:** resumen de cambios, resultado del diagnóstico del paso
2, cifras de validación, tiempos antes/después, ruta del respaldo y hash del
commit.

---

## 7 · Reglas que no se negocian

- Trabajar **solo** sobre la hoja `Ficha`. No regenerar páginas completas.
- Respaldar antes de tocar. Cambios quirúrgicos y reversibles.
- Preservar los ajustes visuales que el usuario hizo a mano en Power BI.
- No crear relaciones bidireccionales entre hechos de distinta granularidad.
- No conservar la estructura PBIR inventando objetos vacíos o listas con tipos
  no documentados: mantener lo que genera Power BI.
- Escribir todo en UTF-8.
- No cargar RUT, nombres ni correos al modelo publicado cuando no sean
  indispensables.
- Si algo contradice lo que se ve en el modelo real, **preguntar antes de
  improvisar**. Este documento describe el diseño; el modelo manda sobre los
  nombres.
