# Contexto de la sesión · Panel Encuesta de Servicio

Documento de traspaso. Reúne lo que se hizo, **por qué se hizo así** y qué
queda abierto, para que otra persona —o una sesión nueva— pueda continuar sin
volver a deducir el terreno.

- **Repositorio:** `juannahuelpan2121-creator/aa`
- **Rama:** `claude/encuestas-servicio-panel-jsj43c`
- **Fecha:** agosto 2026
- **Estado:** trabajo completo y publicado en la rama; queda un supuesto por confirmar (ver §8)

---

## 1. Encargo

Editar, maquetar y terminar un panel de Power BI de «Encuesta de Servicio»
sobre un proyecto PBIP existente, con tres condiciones:

1. Crear las medidas DAX necesarias para reproducir los KPI de unas maquetas
   entregadas, con `VAR` y en una tabla dedicada.
2. Replicar las visualizaciones y respetar la interfaz HTML y el kit de
   referencias institucional.
3. **No alterar Power Query** ni la estructura de las tablas cargadas, salvo
   que faltara una relación indispensable.

En una segunda iteración se pidió además recrear los **filtros y el menú de
navegación** del ejemplo del kit, con un acabado más profesional que las
maquetas, reutilizando las tarjetas ya existentes.

### Insumos

| Insumo | Contenido |
| --- | --- |
| `Encuesta_de_Serivicio.Report.zip` | Proyecto PBIP: modelo TMDL + reporte PBIR |
| `Kit_Power_BI_Referencias.zip` | Dos PBIP de ejemplo (MODUSS estratégico, Carga Real operativo), guía de diseño en Word y vista previa en PDF |
| 5 capturas | Maquetas de Metodología, Tasa de respuesta, Neto Presencial, Apertura % Neto y Neto Campus-Preguntas |
| 1 captura (2ª iteración) | Página Empleabilidad del kit, con barra superior, chips y tarjetas comparativas |

---

## 2. El modelo de datos

Esto es lo más caro de volver a deducir. Conviene leerlo antes de tocar nada.

### Tabla de hechos `encuesta`

Viene de Athena vía ODBC (`dsn=uss-athena-datalake-prod`), consultando Banner.
Está **pre-agregada**: la consulta hace `GROUP BY` y `COUNT(*)`, de modo que
**no hay grano de estudiante**.

Grano de la fila: `periodo × nrc × codigo_encuesta × codigo_pregunta × docente`.

Columnas relevantes del origen:

| Columna | Significado |
| --- | --- |
| `periodo`, `año` | Periodo académico (`AAAANN`, texto) |
| `nrc` | Sección del curso que porta la encuesta |
| `secuencia` | Nº de la pregunta dentro del instrumento |
| `texto_pregunta` | Texto largo de Banner (no el rótulo del panel) |
| `tipo_pregunta_area` | Área de la pregunta según Banner |
| `nivel` | PREGRADO / ADVANCE / … (derivado en SQL) |
| `cod_campus`, `cod_facultad` | Llaves a las dimensiones |
| `Prefijo_Materia` | Columna calculada previa: `LEFT(MATERIA_CURSO, 4)` |
| `inscritos` | Matrícula de la sección — **se repite en todas las filas del NRC** |
| `total_respuestas` | `COUNT(*)` — respuestas **de esa pregunta** en ese NRC |
| `votos_nota_0` … `votos_nota_7` | Distribución de la escala |
| `votos_1_y_2`, `votos_4_y_5` | Pares ya pre-agregados en el origen |

### Relaciones existentes

```
encuesta[Prefijo_Materia] → dim_carrera[sap_cod_carrera]
encuesta[cod_campus]      → dim_campus[cod_campus]
dim_carrera[sap_cod_facultad]   → dim_facultad[sap_cod_facultad]
dim_carrera[cod_nivel_academico] → dim_nivelacademico[cod_nivel_academico]
```

No hizo falta crear ninguna relación nueva.

### Otras tablas

`dim_campus`, `dim_carrera`, `dim_facultad`, `dim_nivelacademico`, `usuarios`
y cuatro tablas `rls_usuario_*` que sostienen el rol RLS `RLS_Usuarios`.

---

## 3. Definición del indicador

La nota al pie de las maquetas fija la fórmula:

```
        (votos 5 + votos 4) − (votos 1 + votos 2)
Neto = ──────────────────────────────────────────
              votos 1 + 2 + 3 + 4 + 5
```

Las respuestas **0, 6 y 7 quedan excluidas** (corresponden a «no aplica» o
«no sabe»).

**Validación contra la maqueta.** La página Neto Presencial muestra
promotores 65,08 %, detractores 18,19 %, neutros 16,73 % (suman 100 %) y
% Neto Total 46,9 %. En efecto `65,08 − 18,19 = 46,89`. La definición
implementada reproduce la maqueta.

Aperturas que se leen en las maquetas:

- **Neto Servicios** = Neto de las preguntas **1 a 13** (dice la nota de la
  página Apertura).
- **Satisfacción General** = pregunta 14 · **Recomendación** = 15 ·
  **Orgullo** = 16.

---

## 4. Decisiones y por qué

Las que costaría más volver a razonar.

### 4.1 Columnas calculadas en vez de tocar Power Query

Las maquetas rotulan las preguntas como «1. Baños limpios», «2. Salas
limpias»… y las agrupan en cinco categorías. El origen entrega el **texto
largo** de Banner, no ese rótulo ni esa categoría. Como no se podía tocar
Power Query, los ejes se resolvieron con **columnas calculadas DAX** sobre
`encuesta` (§6.1). Es DAX, no Power Query, y evita crear relaciones nuevas.

El mapeo pregunta→categoría se dedujo de las maquetas: la tabla de la página
Metodología da 5 · 2 · 3 · 3 · 3 preguntas por categoría, y ese reparto
coincide exactamente con el orden 1–16 de la matriz Campus × Pregunta.

### 4.2 La tasa de respuesta era la trampa

`inscritos` se repite en cada fila del NRC y `total_respuestas` es **por
pregunta**. Sumar directo multiplicaría el universo por 16.

- `Total Encuestas` colapsa a `periodo × NRC` y luego suma.
- `Encuestas Respondidas` va en dos pasos: primero suma docentes dentro de
  cada pregunta, después toma el **máximo entre preguntas** del NRC. Ese
  máximo es el número de personas que abrió la encuesta.

### 4.3 Una sola división para el Neto

`[% Neto]` calcula `(promotores − detractores) / base` en una división, en
lugar de restar `[% Promotores] − [% Detractores]`. Restar dos porcentajes ya
redondeados arrastra el error dos veces.

### 4.4 El radar no es nativo

Power BI no trae gráfico de radar. Se dibuja en **SVG desde una medida** y se
sirve por el visual **HTML Content**, que el kit ya declara en `report.json`
(`htmlContent443BE3AD55E043BF878BED274D3A6855`, visual público de AppSource).

⚠️ **Todas las coordenadas se emiten como enteros a propósito.** La cultura
del modelo es `es-ES`, así que `FORMAT(1.5, "0.0")` devuelve `"1,5"` con coma
y rompería el atributo `points` del SVG.

### 4.5 El anillo necesitaba un eje

Las tres porciones (promotores / detractores / neutros) son **medidas**, no
una columna, y un anillo exige eje categórico. Se resolvió con la tabla
calculada desconectada `dim_segmento` (3 filas) y la medida
`[% Segmentación Satisfacción]`, que resuelve el valor de cada porción.

### 4.6 Formato condicional por medida, no por escala

En la matriz Campus × Pregunta de la maqueta, el verde y el rojo comparan
contra el **Neto de la propia fila** con todos los campus, no contra un umbral
fijo. Se verificó celda a celda con la fila «3. Espacios alimentación». Por eso
el color lo resuelve `[Color Neto vs Total Fila]` y no una escala de degradado.

### 4.7 Paneles por grupo + marcador (2ª iteración)

Es el patrón del kit (`fi_emp_gnav`): un **grupo oculto** que un marcador
enciende y apaga alternando `visualContainerGroups.<grupo>.isHidden`. El fondo
atenuado es un `actionButton` a pantalla completa que también cierra.

Dos decisiones sobre ese patrón:

- **«Limpiar filtros» usa la acción nativa `ClearAllSlicers`**, no un marcador
  de datos. Un marcador congelaría el estado de los slicers y se
  desactualizaría en cuanto cambie el modelo.
- **Los 35 marcadores llevan `suppressData: true`**: solo alternan visibilidad
  y nunca pisan lo que el usuario tenga seleccionado.

### 4.8 Chips neutros donde el semáforo mentiría

Las tarjetas comparativas colorean el chip de verde o rojo solo donde **subir
es realmente bueno** (Neto vs periodo anterior, servicios vs total). En las
brechas —satisfacción vs recomendación, nuevos vs antiguos, presencial vs
Advance— el chip queda **neutro a propósito**: una brecha amplia no es en sí
buena ni mala, y semaforizarla induciría una lectura falsa.

---

## 5. Reparaciones al modelo heredado

El proyecto venía clonado del ejemplo **Carga Real** del kit y la tabla
`Medidas Carga Real` apuntaba a columnas que este modelo **no tiene**. Sin
corregirlo el modelo no valida.

| Referencia original | Acción |
| --- | --- |
| `encuesta[PERIODO]` | Repuntada a `encuesta[periodo]` |
| `encuesta[CAMPUS]` | Repuntada a `dim_campus[campus]` |
| `encuesta[CARRERA]` | Repuntada a `dim_carrera[banner_carrera]` |
| `encuesta[INSCRITOS]` | Repuntada a `encuesta[inscritos]` |
| `HORAS_FINALES`, `HORAS_PROGRAMADAS`, `VACANTES` | Medidas retiradas: no existe columna equivalente |

También se retiraron **tres marcadores heredados** que apuntaban a la página
original eliminada.

---

## 6. Qué se construyó · capa DAX

### 6.1 Columnas calculadas sobre `encuesta` (7)

| Columna | Para qué |
| --- | --- |
| `nro_pregunta` | Correlativo 1–16, normalizado por si el origen arranca en 0 |
| `pregunta_corta` | Rótulo del panel, ordenado por `nro_pregunta` |
| `categoria` | Categoría del instrumento, ordenada por `categoria_orden` |
| `categoria_orden` | 1–5, para ejes y matrices |
| `es_pregunta_servicio` | 1 para las preguntas 1–13; sostiene `% Neto Servicios` |
| `segmento_alumno` | Nuevos / Antiguos (ver §8) |
| `modalidad` | Presencial / Advance / Online |

### 6.2 Tabla `_Medidas Encuesta` · 41 medidas

| Carpeta | Nº | Contenido |
| --- | --- | --- |
| 01 Bases | 5 | Promotores, detractores, neutros, base válida, excluidas |
| 02 Neto | 9 | `% Neto` y sus aperturas + segmentación del anillo |
| 03 Tasa de respuesta | 3 | Enviadas, respondidas, tasa |
| 04 Comparativos | 8 | Periodo anterior, Δ, nuevos/antiguos, nivel |
| 05 Metodología | 4 | Nº preguntas, Nº categorías, rótulos de contexto |
| 06 Formato condicional | 2 | Color vs fila y semáforo absoluto |
| 07 Interfaz HTML | 4 | Chips, radar SVG, ficha metodológica, ficha de definiciones |
| 08 Tarjetas HTML | 6 | Tarjetas KPI comparativas |

### 6.3 Tabla desconectada

`dim_segmento` — tabla calculada `DATATABLE` de 3 filas, sin relación con el
modelo, que da eje al anillo de segmentación.

📄 **El código completo y comentado de cada medida está en
`docs/medidas-dax.md`.**

---

## 7. Qué se construyó · capa visual

### 7.1 Retícula (1280 × 720, idéntica en las nueve páginas)

| Banda | Y | Alto | Contenido |
| --- | --- | --- | --- |
| Barra superior | 0 | 64 | Logo, botón **Filtros**, botón **Menu** |
| Tarjeta de encabezado | 74 | 92 | Título, chips de contexto, ícono de ayuda |
| Contenido | 178 | 478 | Tarjetas, gráficos y matrices |
| Nota al pie | 660 | 30 | Fórmula del Neto y exclusiones |

Los slicers **no** ocupan la banda superior: viven en el panel lateral, y eso
devuelve el ancho completo al contenido.

### 7.2 Paneles laterales

| Panel | Lado | Ancho | Contenido |
| --- | --- | --- | --- |
| **Filtros** | Derecha | 360 | Título, ✕, **Limpiar filtros** y los slicers de la página |
| **Menu** | Izquierda | 300 | Logo, ✕ y navegador de páginas con barra de acento |
| **Info** | Centro | 680 | Ficha de definiciones |

Cuatro marcadores por página (`off`, `filtros`, `menu`, `info`) → **35 en
total**. Metodología no lleva panel Info: esa página ya *es* la ficha.

### 7.3 Las nueve páginas

| # | Página | Slicers | Contenido |
| --- | --- | --- | --- |
| 1 | Metodología | Periodo | Ficha HTML, estructura del instrumento, tarjeta de cobertura, accesos directos |
| 2 | Tasa de respuesta | Periodo · Nivel académico · Campus | Tarjeta, detalle por periodo, evolutivo, pequeños múltiplos por campus |
| 3 | Neto Presencial | Los 6 | Tarjeta, anillo, radar, barras por pregunta, evolutivo, campus |
| 4 | Apertura % Neto | Los 6 | Tres tarjetas, evolutivo de 4 series, apertura por campus |
| 5 | Neto Campus-Preguntas | Periodo · Nivel académico · Facultad · Carrera | Columnas, pequeños múltiplos por categoría, matriz con formato condicional |
| 6 | Neto Evolutivo-Preguntas | Nivel académico · Facultad · Campus · Carrera | Matriz por periodo, evolutivo, variación por categoría |
| 7 | Neto Carrera | Periodo · Nivel académico · Facultad · Campus | Matriz facultad→carrera con 5 medidas, ranking |
| 8 | Neto Comparativo Nivel-Preguntas | Periodo · Facultad · Campus · Carrera | Tarjeta, matriz por modalidad, barras Presencial vs Advance |
| 9 | Comparativo Nuevos_Antiguos | Periodo · Facultad · Campus · Carrera | Tarjeta, matriz por segmento, barras Nuevos vs Antiguos |

### 7.4 Tema

`StaticResources/RegisteredResources/encuesta_servicio_uss.json`, registrado
como `customTheme`. `dataColors` sigue el orden de las cinco categorías, de
modo que la leyenda de «% Neto por pregunta» sale coloreada sin tocar cada
barra:

| # | Color | Categoría |
| --- | --- | --- |
| 1 | `#3E5266` | Servicios Generales |
| 2 | `#CFB47C` | Infraestructura Académica |
| 3 | `#8FA8BF` | Gestión estudiantil y apoyo académico |
| 4 | `#A9B0B8` | Plataformas e Internet |
| 5 | `#F0997A` | Satisfacción USS |

---

## 8. Supuesto abierto · Nuevos vs Antiguos

**Este es el único punto que necesita confirmación con la fuente.**

La página 9 corta por `encuesta[segmento_alumno]`, una columna calculada que
clasifica buscando «NUEVO» / «ANTIGU» / «CONTINU» en `nombre_encuesta`.

Se eligió así porque **la consulta viene agregada y no expone la cohorte del
estudiante**; el nombre del instrumento es el único discriminador disponible en
el modelo actual.

- Si en Banner el corte se rotula de otra forma → basta ajustar los literales
  de esa columna calculada.
- Si no se rotula en el nombre del instrumento → hará falta exponer la cohorte
  en `query_encuesta`, que quedó **intacta por instrucción expresa**.

---

## 9. Mapa de archivos

```
Encuesta de Serivicio.pbip              ← abrir esto en Power BI Desktop
Encuesta de Serivicio.SemanticModel/
  definition/
    model.tmdl                          ← registro de tablas
    relationships.tmdl
    expressions.tmdl                    ← SQL de origen (NO TOCADO)
    tables/
      encuesta.tmdl                     ← + 7 columnas calculadas
      _Medidas Encuesta.tmdl            ← 41 medidas nuevas
      dim_segmento.tmdl                 ← tabla desconectada nueva
      Medidas Carga Real.tmdl           ← reparada
      dim_*.tmdl, usuarios, rls_*       ← sin cambios
Encuesta de Serivicio.Report/
  definition/
    report.json                         ← tema registrado
    pages/                              ← 9 páginas · 310 visuales
    bookmarks/                          ← 35 marcadores
  StaticResources/RegisteredResources/
    encuesta_servicio_uss.json          ← tema nuevo
docs/
  medidas-dax.md                        ← catálogo DAX completo y comentado
  plan-interfaz.md                      ← retícula y plan de ensamblaje
  contexto-sesion.md                    ← este documento
README.md
```

### Cómo abrirlo

Power BI Desktop → **Abrir** → `Encuesta de Serivicio.pbip`. El PBIP se
entrega **sin datos importados**: hay que configurar las credenciales del DSN
`uss-athena-datalake-prod` y actualizar.

---

## 10. Cómo se verificó

No se pudo abrir Power BI Desktop en el entorno, así que la verificación fue
estructural y visual sobre los archivos:

| Comprobación | Resultado |
| --- | --- |
| Referencias `tabla[columna]` del DAX contra el TMDL | 41 medidas · todas resuelven |
| Referencias `Entity`/`Property` del reporte contra el modelo | 310 visuales · todas resuelven |
| `pages.json` coincide con las carpetas; `name` = carpeta | ✔ |
| Ningún visual fuera del lienzo 1280 × 720 | ✔ (se corrigió un desborde en Apertura) |
| Cada hijo apunta a un grupo existente | ✔ |
| Cada marcador apunta a grupos y páginas existentes | 35 · ✔ |
| Cada botón apunta a un marcador declarado en `bookmarks.json` | ✔ · sin marcadores huérfanos |
| Recursos declarados en `report.json` tienen archivo | ✔ |
| TMDL: indentación con tabulador, `lineageTag` presente, nombres únicos | ✔ |
| Wireframes SVG renderizados y comparados con las maquetas | 9 páginas + 3 estados de panel |

**Lo que no se pudo verificar:** que el modelo actualice contra Athena, que las
cifras coincidan con la fuente, y que los visuales personalizados HTML Content
se descarguen en el tenant. Eso exige abrir el PBIP con credenciales.

---

## 11. Historial

| Commit | Contenido |
| --- | --- |
| `2a46c80` | Base: proyecto PBIP original, sin cambios |
| `e0c2591` | Modelo: columnas calculadas y tabla dedicada de medidas |
| `e4e7514` | Reporte: nueve páginas |
| `787d920` | Docs: catálogo DAX, plan de interfaz y README |
| `848d50e` | Interfaz: barra superior, paneles Filtros/Menu/Info y tarjetas HTML |
| `fcf05e0` | Docs: tarjetas, paneles y marcadores en el catálogo |

---

## 12. Notas para quien continúe

- **Las páginas y los marcadores se generaron con scripts Python** que
  componían el JSON PBIR. Esos scripts vivían en el entorno temporal de la
  sesión y **no están en el repositorio**. Cualquier cambio masivo (mover la
  retícula, añadir una página con los tres paneles) hoy hay que hacerlo a mano
  en Power BI Desktop o volver a escribir el generador.
- El archivo `StaticResources/RegisteredResources/Custom6242329475436482.json`
  es un tema heredado que ya **no está declarado** en `report.json`. Es
  inofensivo, pero se puede borrar.
- Los ids de página son hash estables del slug (`metodologia`,
  `tasa_respuesta`, …), y los nombres de grupo y marcador derivan de los
  primeros 8 caracteres del id de página.
- Si se añade una página nueva, necesita sus propios cuatro marcadores y sus
  propios grupos: los marcadores son por página, no compartidos.
