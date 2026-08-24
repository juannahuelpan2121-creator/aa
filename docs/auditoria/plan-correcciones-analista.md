# Plan de correcciones — Procedimientos de reportabilidad SIES/PES

**Para:** Analista de Control de Gestión, DGCGAI
**Origen:** Informe de auditoría de calidad documental, 24-08-2026
**Documentos a intervenir:** 2 archivos `.docx`

| Ref. | Archivo |
|---|---|
| **DOC-A** | `Procedimiento_Recolección_de_Datos_sobre_Estudiantes_Extranjeros_Matriculados.docx` |
| **DOC-B** | `Procedimiento_Infraestructura_y_Recursos_Educacionales.docx` |

---

## Cómo usar este documento

Las correcciones están ordenadas **según el recorrido del archivo de Word**, de arriba abajo, para que puedas trabajar sin saltar entre secciones. Cada ítem lleva:

- **`[P1]`** — Bloqueante. No se envía a revisión sin esto resuelto.
- **`[P2]`** — Necesario. Para el ciclo inmediato.
- **`[P3]`** — Mejora. Puede quedar para la siguiente edición.
- **`(H-nn)`** — Hallazgo del informe de auditoría al que responde, por si necesitas el fundamento completo.

Los bloques marcados **«Texto para pegar»** están redactados para copiarse directamente. Los campos entre corchetes `[ ]` los tienes que completar tú con información institucional; están listados todos juntos en la sección 7 para que no se te pase ninguno.

Tiempo estimado del bloque P1: **8 a 12 horas de trabajo**, más las tres consultas de la sección 0, que conviene enviar hoy porque tienen tiempo de respuesta de terceros.

---

## 0. Antes de tocar los documentos — tres consultas a enviar primero

Estas tres respuestas condicionan cómo redactas después. Envíalas ahora y avanza mientras tanto con lo que no depende de ellas.

### 0.1 `[P1]` Comportamiento real de la carga en la PES (H-03)

**Por qué:** los dos procedimientos describen el mismo mecanismo de forma incompatible. Uno de los dos está mal, y la consecuencia de seguir el equivocado puede ser una declaración incompleta ante el SIES sin ningún aviso del sistema.

**A quién:** Mesa de ayuda o contraparte técnica del SIES. Revisa antes el Manual de uso de la PES y el instructivo vigente de cada proceso.

**Qué preguntar, textualmente:**

> Para los formularios ID 16764, ID 16765 e ID 16770: al cargar un segundo archivo CSV que alcanza estado "Finalizado", ¿los registros de la carga anterior que no vienen incluidos en el nuevo archivo se conservan en el sistema o se eliminan? ¿El comportamiento es el mismo en los tres formularios?

**Qué hacer con la respuesta:** determina cuál de las dos redacciones alternativas de la sección 6.1 se adopta. Si el comportamiento difiere entre formularios, se usa una en cada procedimiento **más** la nota de advertencia.

### 0.2 `[P1]` Denominación orgánica correcta de las unidades (H-05, H-06, H-27)

**Por qué:** hoy la misma unidad aparece con hasta tres nombres distintos, y la sigla DGCGAI se glosa de una forma en el encabezado y de otra en la tabla de responsabilidades.

**A quién:** Dirección de Personas o quien administre el organigrama vigente.

**Qué confirmar:**

| Sigla / unidad usada hoy | Denominación oficial vigente |
|---|---|
| DGCGAI | ¿"Dirección General de Control de Gestión y Análisis Institucional"? |
| VRA | ¿"Vicerrectoría Académica"? |
| "Dirección de Registro Académico" | ¿denominación exacta? |
| "Dirección de Asuntos Internacionales" / "Dirección de Relaciones Internacionales" | ¿cuál de las dos es la vigente? |
| "Dirección General de Tecnología(s) de la Información" | ¿singular o plural? |
| — | ¿Qué unidad verifica formalmente la condición de nacionalidad de un estudiante? |

### 0.3 `[P1]` Sistemas de origen de cada dato (H-07)

**Por qué:** es el vacío más grave del informe. Hoy ningún procedimiento dice de qué sistema sale ningún dato, lo que impide que un tercero reproduzca la cifra declarada.

**A quién:** una consulta breve a cada unidad proveedora.

**Qué preguntar a cada una:**

> Para efectos de documentar el procedimiento: ¿desde qué sistema extraen la información que nos entregan, qué reporte o consulta específica utilizan, y quién ejecuta esa extracción?

| Unidad | Dato | Sistema a identificar |
|---|---|---|
| Registro Académico | Universo de estudiantes extranjeros | Sistema académico / ERP + nombre del reporte |
| Asuntos Internacionales | Estudiantes de intercambio | Sistema o planilla de registro |
| Infraestructura | Inmuebles, superficies, predios | Registro de inmuebles / sistema de administración |
| Biblioteca | Bibliotecas y colecciones | Sistema de gestión bibliotecaria |
| TI | Computadores para estudiantes | Inventario de activos |

> **Nota.** Si alguna unidad responde "una planilla que mantenemos nosotros", eso también se documenta —con su ubicación y responsable. Una fuente manual identificada es infinitamente mejor que ninguna fuente identificada. Lo que no puede quedar es el vacío.

---

## 1. Correcciones globales — buscar y reemplazar

Aplicar en **ambos** documentos antes de empezar la edición por secciones. Usa `Ctrl+L` (Buscar y reemplazar) y revisa cada coincidencia; no uses "Reemplazar todo" a ciegas.

| # | Buscar | Reemplazar por | Doc. | Prior. | Ref. |
|---|---|---|---|---|---|
| 1.1 | `DGCGAI (Dirección de Calidad y Análisis Institucional)` | `Dirección General de Control de Gestión y Análisis Institucional (DGCGAI)` | A · B | P1 | H-06 |
| 1.2 | `Dirección de Relaciones Internacionales o unidad equivalente` | `Dirección de Asuntos Internacionales` | A | P1 | H-05 |
| 1.3 | `suscripciones a revisar digitales` | `suscripciones a revistas digitales` | B | P1 | H-04 |
| 1.4 | `ni solicitar permiso a un terreno` | `ni solicitar autorización a un tercero` | B | P1 | H-04 |
| 1.5 | `sin ser de uno propio permanente` | `sin ser de uso propio permanente` | B | P1 | H-04 |
| 1.6 | `Dirección General de Tecnología de la Información` | `Dirección General de Tecnologías de la Información` *(o al revés, según respuesta 0.2)* | B | P3 | H-27 |
| 1.7 | `Infraestructura y Recursos Educacionales 2026` | `Infraestructura y Recursos Educacionales` *(sin año)* | B | P2 | H-20 |

**1.8 `[P3]` Régimen verbal (H-25).** El DOC-A está escrito en futuro deóntico ("deberá descargar", "deberá validar") y el DOC-B en presente indicativo ("DGCGAI recibe", "DGCGAI emite"). Unifica **en presente indicativo**, que es el registro estándar en documentación de sistemas de gestión: es más corto y no admite lectura de "esto se hará en algún momento".

- `deberá descargar` → `descarga`
- `deberá validar` → `valida`
- `deberá entregar` → `entrega`
- `deberá considerar` → `considera`
- `se deberá resguardar` → `se resguarda`

Como el DOC-A usa esta construcción unas 40 veces, revisa coincidencia por coincidencia: en algunos casos el sujeto cambia de número y hay que ajustar la concordancia.

---

## 2. DOC-A — Estudiantes con Nacionalidad Extranjera

Recorrido del documento de arriba abajo.

### 2.1 `[P1]` Encabezado — código y datos de control (H-01, H-02)

**Dónde:** tabla del encabezado, primera página.

**Problema:** los dos procedimientos llevan el mismo código `DGCGAI 01`, lo que hace imposible citarlos sin ambigüedad. Y no hay fecha de vigencia.

**Qué hacer:** reemplazar la fila de identificación por esta estructura.

> **Texto para pegar** (tabla de encabezado)
>
> | | |
> |---|---|
> | **Procedimiento** | Reporte de Estudiantes con Nacionalidad Extranjera al SIES |
> | **Código** | PR-DGCGAI-REP-002 |
> | **Versión** | 01 |
> | **Fecha de entrada en vigencia** | [dd-mm-aaaa] |
> | **Fecha de próxima revisión** | [dd-mm-aaaa] |
> | **Unidad responsable** | Dirección General de Control de Gestión y Análisis Institucional |
> | **Clasificación de la información** | [Uso interno] |

**Nomenclatura:** `PR-DGCGAI-REP-nnn` → `PR` (Procedimiento) + unidad emisora + `REP` (macroproceso Reportabilidad) + correlativo. Al DOC-B le corresponde `PR-DGCGAI-REP-001`.

**Además:** cambia el rótulo `Instructivo:` del encabezado por `Procedimiento:`. Hoy el documento se llama "Instructivo" en el encabezado y "procedimiento" en el cuerpo, y en Aspectos Generales declara que "el procedimiento no reemplaza al instructivo" refiriéndose al del SIES. Son tres usos del mismo término. Deja **"Instructivo"** reservado exclusivamente para el documento que emite el organismo externo. (H-24)

### 2.2 `[P3]` Índice y numeración de secciones (H-28)

**Dónde:** después de la portada.

Los títulos no tienen numeración automática, así que hoy no se puede citar "cláusula 6.3" en una respuesta a un requerimiento del regulador.

1. Selecciona el estilo `Título 1` → **Inicio › Lista multinivel › Definir nueva lista multinivel** → vincula el nivel 1 al estilo `Título 1`, formato `1.`, y el nivel 2 al estilo `Título 2`, formato `1.1`.
2. Inserta un índice automático: **Referencias › Tabla de contenido › Tabla automática**.
3. **Elimina el título de nivel 1 vacío** que está justo antes de "ANEXOS" — rompe la numeración automática.

### 2.3 `[P2]` Título de sección "REFERENCIA" (H-26)

Cámbialo a **"REFERENCIAS"**: encabeza una lista de cinco elementos.

### 2.4 `[P1]` Sección RESPONSABILIDAD — matriz completa (H-05, H-06, H-18)

**Dónde:** tabla de la sección RESPONSABILIDAD.

**Problema:** la matriz asigna la información de regulares a la VRA, pero las actividades 3 y 5 se la asignan a Registro Académico, que **no aparece en la matriz**. Y no hay nadie designado para verificar la nacionalidad cuando hay duda.

**Qué hacer:** reemplazar la tabla completa por esta. Nota que se agregan tres filas nuevas (Registro Académico, verificador de nacionalidad, jefatura) y que se separa el **dueño del dato** —quien valida y responde— del **proveedor** —quien extrae y entrega.

> **Texto para pegar** (tabla de responsabilidades)
>
> | Unidad | Rol | Responsabilidad principal | Entregable / Evidencia |
> |---|---|---|---|
> | Dirección General de Control de Gestión y Análisis Institucional (DGCGAI) | Coordinador del proceso | Coordinar el proceso y administrar el calendario interno; descargar y depurar el reporte de precarga; requerir y consolidar antecedentes; ejecutar las validaciones de la matriz del Anexo 2; gestionar observaciones; preparar y cargar los archivos en la PES; verificar el resultado de la carga; y resguardar la evidencia documental. | Cronograma, solicitudes formales, reportes de precarga depurados, bitácora de extracción, bases consolidadas versionadas, checklist de validación firmado, matriz de observaciones, archivos de carga, comprobante de carga, CSV de verificación y carpeta de cierre. |
> | Vicerrectoría Académica (VRA) | Dueño del dato — estudiantes regulares | Validar y aprobar formalmente la información de estudiantes con nacionalidad extranjera regulares matriculados durante el año informado, y responder por su calidad, completitud y respaldo documental. | Nómina validada, con aprobación formal de la Vicerrectoría. |
> | Dirección de Registro Académico | Proveedor de datos — estudiantes regulares | Extraer desde [sistema de información académica] el universo de estudiantes con nacionalidad extranjera del año informado; complementar los campos obligatorios definidos en el instructivo vigente; e incorporar los casos no contenidos en el reporte de precarga. Registrar la extracción en la bitácora del Anexo 3. | Nómina con la totalidad de los campos obligatorios completos, bitácora de extracción y respaldos documentales. |
> | Dirección de Asuntos Internacionales | Dueño del dato y proveedor — estudiantes de intercambio | Entregar y validar la información de estudiantes con nacionalidad extranjera de intercambio, incluyendo identificación, programa, convenio, jornada, duración y fechas, conforme al instructivo vigente. | Nómina de intercambio con la totalidad de los campos obligatorios completos, bitácora de extracción y respaldos documentales. |
> | [Unidad competente en registro de nacionalidad] | Verificador de nacionalidad | Verificar, ante requerimiento fundado de la DGCGAI, la condición de nacionalidad de los estudiantes respecto de los cuales exista discrepancia entre las fuentes, sobre la base del documento de identidad vigente. | Informe de verificación de nacionalidad, con individualización del documento probatorio tenido a la vista. |
> | Jefatura DGCGAI | Autorizador de la carga | Otorgar la autorización formal previa a la carga en la PES, sobre la base del checklist de validación independiente. | Visto bueno de autorización de carga. |

### 2.5 `[P1]` Nueva sección: FUENTES DE DATOS Y SISTEMAS DE ORIGEN (H-07)

**Dónde:** insertar como sección nueva **inmediatamente después de ALCANCE**, antes de REFERENCIAS.

Esta es la corrección más importante del plan. Completa la tabla con las respuestas de la consulta 0.3.

> **Texto para pegar** (sección completa)
>
> ### FUENTES DE DATOS Y SISTEMAS DE ORIGEN
>
> La información reportada en el marco del presente procedimiento proviene exclusivamente de los sistemas institucionales identificados en la tabla siguiente. No se admite el uso de fuentes distintas de las señaladas; la incorporación de una fuente adicional requiere su previa incorporación a esta sección mediante actualización del procedimiento.
>
> | Conjunto de datos | Sistema de origen | Objeto de extracción | Método | Ejecutor | Fecha de corte |
> |---|---|---|---|---|---|
> | Universo de estudiantes con nacionalidad extranjera con matrícula o inscripción académica en el año informado | [Sistema de información académica] | [Reporte, vista o consulta] | [Reporte parametrizado / consulta / extracción automatizada] | Dirección de Registro Académico | 31 de diciembre del año informado |
> | Estudiantes de intercambio | [Sistema o registro de la Dirección de Asuntos Internacionales] | [Objeto] | [Método] | Dirección de Asuntos Internacionales | 31 de diciembre del año informado |
> | Reporte de precarga de extranjeros regulares | Plataforma de Educación Superior (PES) | "Reporte Precarga del Proceso Extranjeros Regulares", sección "Reportes Asociados" | Descarga directa | DGCGAI | Según disponibilidad de la plataforma |
> | Oferta académica y códigos únicos de carreras y programas | [Sistema o registro institucional] | [Objeto] | [Método] | [Unidad] | Año informado |
>
> **Registro de la extracción.** Toda extracción se registra en la bitácora del Anexo 3, consignando: identificación del conjunto de datos, sistema de origen, objeto extraído, parámetros o filtros aplicados, fecha y hora de ejecución, nombre y versión del archivo generado, número de registros obtenidos y responsable de la ejecución. La bitácora integra la carpeta de cierre del proceso.
>
> **Reproducibilidad.** Los parámetros de extracción se documentan con el detalle necesario para que un tercero pueda reproducir el mismo resultado sobre el mismo sistema y período. Cuando la extracción se realice mediante consulta o reporte parametrizado, se conserva el texto o la definición de la consulta como parte de la evidencia.
>
> **Congruencia entre extracciones.** Cuando el proceso requiera más de una extracción del mismo sistema en fechas distintas, se deja constancia de la fecha de cada una y se documenta la diferencia de universo resultante. La cifra reportada corresponde a la extracción declarada como definitiva en la bitácora.

### 2.6 `[P1]` Actividad 8 — Control de consistencia (H-08)

**Dónde:** DESCRIPCIÓN DE LA ACTIVIDAD, punto 8.

**Problema:** hoy dice "controles generales de completitud, consistencia y trazabilidad", que nombra familias de validación pero no especifica ninguna regla ejecutable. Un auditor pregunta qué validaciones se aplicaron y con qué resultado, y el procedimiento no permite responder.

**Reemplazar el primer párrafo completo por:**

> **Texto para pegar**
>
> **8. Control de consistencia y gestión de observaciones.** La DGCGAI aplica sobre la información consolidada la totalidad de las reglas de validación contenidas en la matriz de validaciones del Anexo 2, la que comprende controles de completitud, dominio, formato, unicidad, consistencia interna, integridad referencial y conciliación externa.
>
> Cada regla se clasifica según su severidad:
>
> - **Bloqueante:** su incumplimiento impide la carga. El registro debe corregirse o excluirse fundadamente antes de continuar.
> - **Alerta:** su incumplimiento no impide la carga, pero exige verificación documentada por la unidad dueña del dato y registro de la conclusión en la matriz de observaciones.
>
> El resultado se consigna en el checklist de validación del Anexo 4, suscrito por quien ejecuta el control, con indicación del número de registros evaluados, número de excepciones por regla y estado de resolución de cada una. Ninguna carga se ejecuta sin checklist completo y sin la totalidad de las excepciones bloqueantes resueltas.
>
> Las observaciones detectadas se comunican formalmente a la unidad dueña del dato mediante la matriz de observaciones del Anexo 5, con indicación de la regla incumplida, los registros afectados y el plazo de corrección conforme a la sección de plazos. Las versiones corregidas se someten nuevamente a la totalidad de la matriz de validaciones; no se admite la validación parcial de los registros modificados.

### 2.7 `[P2]` Nueva actividad entre la 8 y la 9 — Validación independiente (H-11)

**Dónde:** insertar como actividad nueva **entre la 8 y la 9**, y renumerar las siguientes (la actual 9 pasa a 10, etc.).

**Problema:** hoy la DGCGAI consolida, valida, corrige, carga y verifica su propia carga. No hay ningún punto de control ejecutado por alguien distinto de quien preparó el archivo, y el acto final es irreversible frente al regulador.

> **Texto para pegar** (actividad nueva)
>
> **9. Validación independiente y autorización de carga.** Con carácter previo a la carga, un profesional de la DGCGAI distinto de quien preparó la información consolidada ejecuta la validación independiente sobre el archivo definitivo, verificando:
>
> 1. Correspondencia entre el número de registros del archivo de carga y el de la base consolidada validada.
> 2. Aplicación completa de la matriz de validaciones del Anexo 2 y resolución de la totalidad de las excepciones bloqueantes.
> 3. Conformidad del archivo con la estructura, orden de campos y formato exigidos por el instructivo vigente.
> 4. Conciliación de los totales con las fuentes institucionales de referencia.
> 5. Trazabilidad completa del archivo respecto de las entregas de las unidades proveedoras.
>
> El resultado se consigna en el checklist del Anexo 4, suscrito por el validador. Sobre esa base, la jefatura de la DGCGAI otorga la autorización formal de carga. Ninguna carga se ejecuta sin checklist de validación independiente y sin autorización de jefatura.
>
> Cuando la dotación de la unidad impida la separación entre preparador y validador, la validación independiente se solicita a [unidad designada], dejándose constancia del fundamento en la bitácora del proceso.

### 2.8 `[P2]` Actividad de carga — secuencia (H-16)

**Dónde:** actividad 9 actual (10 después de renumerar), párrafo sobre el orden de carga.

**Problema:** el texto fija un orden y en la misma frase autoriza a no seguirlo ("o según las instrucciones del instructivo vigente"). La disyunción anula la regla.

**Reemplazar por:**

> **Texto para pegar**
>
> La carga se efectúa de manera independiente para cada tipo de estudiante, en el orden siguiente: primero Extranjeros Intercambio (ID 16764) y a continuación Extranjeros Regulares (ID 16765). [Incorporar aquí el fundamento del orden, si existe razón técnica.]
>
> Si el instructivo vigente del año correspondiente estableciera una secuencia distinta, prevalece esta última. La aplicación de una secuencia diferente a la señalada en el párrafo precedente se registra en la bitácora del proceso, con indicación de la disposición del instructivo que la fundamenta.

> **Ojo:** si no existe razón técnica para ese orden, elimina el corchete y déjalo como regla simple. Lo que no puede quedar es una regla que se autoriza a sí misma a no cumplirse.

### 2.9 `[P2]` Actividad de cierre — retención documental (H-14)

**Dónde:** actividad 10 actual (11 después de renumerar), "Cierre documental del proceso".

**Problema:** el DOC-B fija retención de 5 años; el DOC-A no dice nada. Dos procedimientos de la misma unidad con criterios distintos.

**Agregar al final de la actividad:**

> **Texto para pegar**
>
> La DGCGAI conserva la evidencia del proceso por un plazo mínimo de cinco (5) años contados desde el cierre documental, conforme a la política de gestión documental institucional, en el repositorio institucional designado y con control de acceso por rol.
>
> Integran la carpeta de cierre: el oficio e instructivo que dieron origen al proceso, el cronograma del ciclo, las solicitudes formales a las unidades, las bitácoras de extracción, las entregas de las unidades proveedoras con su validación formal, las bases consolidadas versionadas, el checklist de validación independiente, la matriz de observaciones, el informe de conciliación, la autorización de carga, los archivos efectivamente cargados, el comprobante de carga, el CSV de verificación descargado desde la plataforma y el informe de cierre con indicadores y lecciones aprendidas.
>
> Los archivos de trabajo y versiones intermedias que contengan datos personales se eliminan conforme a lo dispuesto en la sección sobre tratamiento y protección de datos personales.

### 2.10 `[P1]` Aspectos Generales — viñeta sobre carga acumulativa (H-03)

**Dónde:** ASPECTOS GENERALES, viñeta "La carga es acumulativa".

Reemplazar por la redacción que corresponda según la respuesta de la consulta 0.1. Ver **sección 6.1** de este documento.

### 2.11 `[P1]` Aspectos Generales — verificación de doble nacionalidad (H-18)

**Dónde:** ASPECTOS GENERALES, viñeta "Los estudiantes con doble nacionalidad...".

**Problema:** el criterio de exclusión es correcto, pero el mecanismo de verificación —"en caso de duda, debe verificarse con la unidad correspondiente"— no identifica la unidad, ni el documento probatorio, ni la evidencia a conservar. Y el efecto es cuantitativo directo: excluir de más reduce la cifra oficial, incluir de más la infla.

**Reemplazar la segunda oración de la viñeta por:**

> **Texto para pegar**
>
> Cuando exista discrepancia entre las fuentes respecto de la condición de nacionalidad de un estudiante, la DGCGAI requiere formalmente su verificación a [unidad competente], la que se pronuncia sobre la base del documento de identidad vigente —cédula de identidad para extranjeros, pasaporte o certificado de nacionalidad. El informe de verificación, con individualización del documento tenido a la vista, integra la carpeta de cierre del proceso.

### 2.12 `[P2]` Glosario — completar el campo País de Origen (H-17)

**Dónde:** tabla ABREVIACIONES, fila "País de Origen".

**Problema:** dice cuándo el campo aplica (tipo de residencia 2 o 3) pero no qué poner cuando **no** aplica. Las opciones —vacío, nulo, "Chile", código convencional— dan resultados distintos en la validación de la PES, y una de ellas puede hacer que el registro se rechace.

**Verifica en el instructivo vigente cuál corresponde** y completa la columna Observación:

> **Texto para pegar** (columna Observación)
>
> Aplica solo cuando el tipo de residencia es 2 o 3. Cuando el tipo de residencia es 1, el campo se consigna [vacío / con el código convencional que defina el instructivo vigente].

### 2.13 `[P2]` Glosario — agregar siglas faltantes (H-06)

**Dónde:** tabla ABREVIACIONES.

DGCGAI y VRA se usan en todo el documento y no están definidas. Agrega dos filas al inicio:

| Terminología | Descripción | Observación |
|---|---|---|
| DGCGAI | Dirección General de Control de Gestión y Análisis Institucional. | Unidad responsable del presente procedimiento. |
| VRA | Vicerrectoría Académica. | Dueña del dato de estudiantes extranjeros regulares. |

### 2.14 `[P3]` Título de sección "ABREVIACIONES." (H-26)

Cámbialo a **"DEFINICIONES Y ABREVIATURAS"**, sin punto final.

### 2.15 `[P2]` ANEXOS — agregar los formatos que el propio texto exige (H-13)

**Dónde:** sección ANEXOS, que hoy tiene una sola entrada.

**Problema:** el cuerpo del procedimiento exige como evidencia obligatoria cronograma, bitácora de extracción, checklist, matriz de observaciones y carpeta de cierre. Ninguno tiene formato definido. Si cada ciclo se hace con plantillas improvisadas, la evidencia no es comparable entre años.

**Reemplazar la lista por:**

> **Texto para pegar**
>
> - Anexo 1: Instructivo SIES vigente del proceso de Recolección de Datos sobre Estudiantes con Nacionalidad Extranjera Matriculados en Educación Superior.
> - Anexo 2: Matriz de validaciones.
> - Anexo 3: Bitácora de extracción.
> - Anexo 4: Checklist de validación independiente.
> - Anexo 5: Matriz de observaciones.
> - Anexo 6: Cronograma interno del ciclo.
> - Anexo 7: Plantilla de solicitud formal a unidades proveedoras.

Los contenidos de los anexos 2, 3 y 4 están en la sección 5 de este plan.

### 2.16 `[P2]` HISTORIAL DE CAMBIOS (H-30)

Hoy tiene tres columnas, dos filas vacías y no registra versión ni motivo.

> **Texto para pegar** (tabla completa)
>
> | Versión | Fecha de vigencia | Descripción del cambio | Motivo | Elaborado por | Revisado por | Aprobado por |
> |---|---|---|---|---|---|---|
> | 01 | [dd-mm-aaaa] | Creación del documento. | Formalización del proceso de reportabilidad. | [Nombre / Cargo] | [Nombre / Cargo] | [Nombre / Cargo] |

Elimina las filas vacías. Las versiones futuras se agregan como filas nuevas, sin borrar la anterior.

---

## 3. DOC-B — Infraestructura y Recursos Educacionales

### 3.1 `[P1]` Encabezado — código y datos de control (H-01, H-02, H-24)

Mismo tratamiento que 2.1, con estos valores:

> **Texto para pegar**
>
> | | |
> |---|---|
> | **Procedimiento** | Infraestructura y Recursos Educacionales |
> | **Código** | PR-DGCGAI-REP-001 |
> | **Versión** | 01 |
> | **Fecha de entrada en vigencia** | [dd-mm-aaaa] |
> | **Fecha de próxima revisión** | [dd-mm-aaaa] |
> | **Unidad responsable** | Dirección General de Control de Gestión y Análisis Institucional |
> | **Clasificación de la información** | [Uso interno] |

Cambia también el rótulo `Instructivo:` por `Procedimiento:`. Hoy el encabezado dice literalmente `Instructivo: "PROCEDIMIENTO INFRAESTRUCTURA Y RECURSOS EDUCACIONALES"`, que mezcla las dos tipologías en una sola línea.

### 3.2 `[P3]` Título "OBJETIVO" (H-26)

Cámbialo a **"OBJETIVOS"**: la sección contiene un objetivo general y tres específicos. Así queda homologado con el DOC-A.

### 3.3 `[P2]` Sección ALCANCE — reescritura completa (H-15)

**Problema:** el alcance actual solo enumera unidades. No dice el período, ni la cobertura territorial, ni las tipologías, ni —lo más importante— **qué queda fuera**. El DOC-A sí declara exclusiones y por eso es notoriamente más defendible. Tampoco resuelve qué pasa con las altas y bajas ocurridas entre el 30 de junio y la fecha de carga, que es un vacío con efecto directo sobre la cifra declarada.

**Reemplazar la sección completa por:**

> **Texto para pegar**
>
> ### ALCANCE
>
> El presente procedimiento aplica a la declaración anual de infraestructura física, bibliotecas, colecciones bibliográficas y recursos computacionales que la Institución efectúa ante el SIES mediante el formulario ID 16770, respecto de la totalidad de sus sedes, campus, locales y predios en Chile.
>
> Comprende las tipologías de infraestructura definidas en el instructivo vigente: inmuebles de uso permanente (tipo 1), inmuebles de uso restringido (tipo 2), bibliotecas (tipo 3), colecciones bibliográficas físicas y digitales (tipo 4), predios (tipo 5) y plataformas virtuales (tipo 6), así como los equipos computacionales disponibles para uso de los estudiantes en inmuebles de uso permanente.
>
> La información declarada corresponde a la situación vigente al 30 de junio del año informado, fecha de corte del proceso.
>
> El procedimiento abarca desde la recepción del instructivo SIES vigente hasta el cierre documental del proceso, comprendiendo la solicitud de información a las unidades proveedoras, su entrega y validación, la consolidación institucional, la carga en la plataforma PES y el resguardo de las evidencias.
>
> Se excluyen del presente procedimiento:
>
> 1. Los equipos computacionales de uso administrativo o docente exclusivo, no disponibles para los estudiantes.
> 2. Los terrenos en que se emplazan inmuebles ya informados, los que no se declaran como predios.
> 3. Los inmuebles y recursos respecto de los cuales la Institución no acredite titularidad ni derecho de uso documentado.
> 4. Las altas y bajas de infraestructura ocurridas con posterioridad a la fecha de corte, las que se incorporan al proceso del año siguiente. Cuando una variación posterior al corte revista materialidad, se deja constancia en la bitácora del proceso y se informa conforme a lo dispuesto en el instructivo vigente.

### 3.4 `[P2]` Sección REFERENCIA — desanclar del año (H-20, H-26)

**Problema:** "Instructivo SIES: Infraestructura y Recursos Educacionales **2026**". Esa referencia queda obsoleta en enero y obliga a reaprobar el procedimiento completo cada año por una razón que no es sustantiva. El DOC-A ya lo resuelve bien con la fórmula "instructivo vigente".

**Cambia el título a "REFERENCIAS" y reemplaza la lista por:**

> **Texto para pegar**
>
> 1. Instructivo vigente del proceso "Infraestructura y Recursos Educacionales" (formulario ID 16770), emitido por la Subsecretaría de Educación Superior y disponible en la Plataforma de Educación Superior (PES). La versión aplicable al ciclo en curso se individualiza en el Anexo 1.
> 2. Manual de uso de la Plataforma de Educación Superior (PES).
> 3. Normativa institucional sobre aseguramiento de la calidad y gestión documental.
> 4. Normativa institucional y legal vigente sobre protección de datos personales.

### 3.5 `[P1]` Sección RESPONSABILIDAD — agregar columna de evidencia

**Dónde:** tabla de responsabilidades.

La tabla del DOC-B tiene solo dos columnas; la del DOC-A tiene tres, incluyendo el entregable. Homológala agregando la columna **"Entregable / Evidencia"**, y agrega la fila de la jefatura como autorizadora de la carga.

> **Texto para pegar** (filas nuevas y columna a completar)
>
> | Unidad | Responsabilidad principal | Entregable / Evidencia |
> |---|---|---|
> | Dirección General de Control de Gestión y Análisis Institucional (DGCGAI) | Coordina el proceso, solicita información a las unidades, revisa, consolida y carga los datos en PES. | Cronograma, solicitudes formales, bases consolidadas versionadas, checklist de validación firmado, matriz de observaciones, archivo CSV de carga, comprobante de carga, CSV de verificación y carpeta de cierre. |
> | Dirección General de Infraestructura | Entrega información de inmuebles de uso permanente (tipo 1), uso restringido (tipo 2), predios (tipo 5) y plataformas virtuales (tipo 6). | Planilla de inmuebles y predios con campos obligatorios completos, bitácora de extracción y respaldos de titularidad o derecho de uso. |
> | Biblioteca | Entrega información de bibliotecas físicas (tipo 3) y colecciones bibliográficas digitales (tipo 4). | Planilla de bibliotecas y colecciones con corte al 30 de junio, y bitácora de extracción. |
> | Dirección General de Tecnologías de la Información | Entrega información de computadores (PC y notebooks) disponibles para estudiantes por inmueble de uso permanente. | Planilla de equipos por inmueble con corte al 30 de junio, y bitácora de extracción. |
> | Jefatura DGCGAI | Otorga la autorización formal previa a la carga en la PES, sobre la base del checklist de validación independiente. | Visto bueno de autorización de carga. |

### 3.6 `[P1]` Nueva sección: FUENTES DE DATOS Y SISTEMAS DE ORIGEN (H-07)

**Dónde:** insertar después de ALCANCE, antes de REFERENCIAS.

Misma estructura y párrafos de cierre que 2.5, con esta tabla:

> **Texto para pegar** (tabla)
>
> | Conjunto de datos | Sistema de origen | Objeto de extracción | Método | Ejecutor | Fecha de corte |
> |---|---|---|---|---|---|
> | Inmuebles de uso permanente y restringido, predios | [Sistema de administración de inmuebles] | [Reporte o registro] | [Método] | Dirección General de Infraestructura | 30 de junio del año informado |
> | Plataformas virtuales | [Registro institucional] | [Objeto] | [Método] | Dirección General de Infraestructura | 30 de junio del año informado |
> | Bibliotecas físicas y colecciones | [Sistema de gestión bibliotecaria] | [Reporte o consulta] | [Método] | Biblioteca | 30 de junio del año informado |
> | Equipos computacionales disponibles para estudiantes | [Inventario de activos de TI] | [Reporte o consulta] | [Método] | Dirección General de Tecnologías de la Información | 30 de junio del año informado |

Copia después los tres párrafos de "Registro de la extracción", "Reproducibilidad" y "Congruencia entre extracciones" tal como están en 2.5.

### 3.7 `[P1]` Actividad 6 — Revisión de información recibida (H-08)

**Problema:** el único control concreto que menciona el documento es "consistencia entre campos relacionados (por ejemplo, superficie vs. capacidad)", presentado como ilustración y sin definir ni la relación esperada ni el umbral.

**Reemplazar por:**

> **Texto para pegar**
>
> **6. Revisión de la información recibida.** La DGCGAI aplica sobre la información entregada por cada unidad la totalidad de las reglas de validación contenidas en la matriz de validaciones del Anexo 2, la que comprende controles de completitud, dominio, formato, unicidad, consistencia interna, integridad referencial y conciliación externa.
>
> Cada regla se clasifica como bloqueante —su incumplimiento impide la carga— o de alerta —su incumplimiento exige verificación documentada por la unidad proveedora. El resultado se consigna en el checklist de validación del Anexo 4, con indicación del número de registros evaluados, número de excepciones por regla y estado de resolución de cada una.

### 3.8 `[P1]` Actividad 7 — Criterio de aceptación (H-08)

**Problema:** el flujo tiene un nodo de decisión formal —"¿Información completa y válida?"— sin ningún criterio que lo resuelva. La decisión queda al juicio del ejecutor, sin traza de los antecedentes que la fundaron.

**Reemplazar por:**

> **Texto para pegar**
>
> **7. Decisión: ¿la información cumple el criterio de aceptación?** Se considera que la información entregada por una unidad proveedora cumple el criterio de aceptación cuando concurren copulativamente las siguientes condiciones:
>
> 1. No presenta excepciones bloqueantes pendientes conforme a la matriz de validaciones del Anexo 2.
> 2. La totalidad de las excepciones de severidad "alerta" se encuentra verificada y documentada.
> 3. La información declara expresamente la fecha de corte al 30 de junio del año informado.
> 4. La entrega cuenta con la validación formal de la jefatura de la unidad proveedora.
>
> De no verificarse alguna de estas condiciones, se activa la actividad 7A. Verificadas todas ellas, se avanza a la actividad 7B. El resultado de la decisión y sus fundamentos se consignan en el checklist del Anexo 4.

### 3.9 `[P2]` Nueva actividad entre la 7B y la 8 — Validación independiente (H-11)

Insertar la misma actividad de 2.7, renumerando las siguientes. Ajusta el punto 3 de la lista para que diga "formulario ID 16770".

### 3.10 `[P2]` Actividad 8 — Carga y verificación (H-19)

**Problema:** hoy la evidencia admitida es "captura de pantalla o constancia de carga". Una captura acredita que se hizo una carga; no acredita **qué quedó cargado**. El DOC-A ya resuelve esto mucho mejor exigiendo el estado "Finalizado" del historial más la descarga del CSV vía "Consultar Datos". Homológalo hacia arriba.

**Reemplazar por:**

> **Texto para pegar**
>
> **8. Carga y verificación en la plataforma PES.** La DGCGAI carga el archivo CSV correspondiente al formulario ID 16770 y verifica el resultado en el historial de carga de la plataforma. El estado "Finalizado" es el único que confirma la carga efectiva; el estado "Con errores de datos" implica que la información no fue cargada, en cuyo caso se corrige el archivo y se repite la carga hasta obtener estado "Finalizado", conforme a la sección sobre contingencias.
>
> Obtenido el estado "Finalizado", se verifica la información efectivamente registrada mediante la opción "Consultar Datos" de la plataforma y se descarga el archivo CSV de respaldo. La DGCGAI concilia el número de registros y los totales del archivo descargado con los del archivo cargado, dejando constancia del resultado.
>
> Constituyen evidencia de esta actividad: el archivo cargado con su identificación de versión, el comprobante de carga emitido por la plataforma, el registro del historial de carga con estado "Finalizado", el CSV descargado mediante "Consultar Datos" y el registro de la conciliación entre ambos.

### 3.11 `[P1]` Aspectos Generales — viñeta sobre carga acumulativa (H-03)

**Dónde:** ASPECTOS GENERALES, viñeta "La carga en PES es de carácter acumulativo".

Esta viñeta se contradice a sí misma dentro de una sola frase: si la carga es acumulativa, no reemplaza la carga anterior; si cada archivo reemplaza la anterior, no es acumulativa. Reemplazar según la sección 6.1.

### 3.12 `[P1]` Glosario — cuatro definiciones erróneas (H-04)

**Dónde:** tabla DEFINICIONES Y/O ABREVIACIONES.

Dos de estas entradas tienen texto de **otro concepto**, copiado por arrastre. La de "Biblioteca" es la que más importa: reproduce literalmente la definición de "Inmueble de Uso Restringido", lo que puede inducir a declarar bibliotecas bajo el tipo 2 en lugar del tipo 3.

> **Texto para pegar** (reemplazar las filas indicadas)
>
> | Terminología | Descripción | Observación |
> |---|---|---|
> | Biblioteca | Recinto destinado a la conservación, gestión y consulta de material bibliográfico y a la provisión de servicios de apoyo al aprendizaje, dotado de puestos de estudio para uso de los estudiantes. | Tipo de infraestructura 3. Se informan identificación, superficie en metros cuadrados, número de puestos de estudio y servicios disponibles, con corte al 30 de junio del año informado. |
> | Formato SIES | Estructura de campos, orden, tipos de dato y códigos válidos definida por el instructivo vigente para la construcción del archivo de carga del formulario ID 16770. | La DGCGAI consolida en este formato la información entregada por las unidades proveedoras y la convierte a CSV previo a la carga. |
> | Libros y Bases Digitales | Información sobre la colección digital de la Institución: libros electrónicos, suscripciones a **revistas** digitales y suscripciones a bases de datos especializadas. | Tipo de infraestructura 4. Se asigna a la biblioteca digital o, en su defecto, a la casa central. |
> | Inmueble de Uso Permanente | Inmueble que la Institución utiliza permanentemente, todos los días y en todos los horarios, sin necesidad de informar ni solicitar autorización **a un tercero**. | Tipo de infraestructura 1. Requiere informar metros cuadrados, salas, laboratorios, talleres, auditorios, casinos, áreas verdes, funciones principales y situaciones de tenencia. |

**Además:** agrega la fila de DGCGAI (ver 2.13) y cambia el título de la sección a **"DEFINICIONES Y ABREVIATURAS"**, sin punto final y sin la fórmula "Y/O". (H-26)

### 3.13 `[P2]` ANEXOS — agregar los nuevos formatos

A los cinco anexos existentes, agrega:

> - Anexo 6: Matriz de validaciones.
> - Anexo 7: Bitácora de extracción.
> - Anexo 8: Checklist de validación independiente.

*(Renumera según el orden que decidas; lo importante es que las referencias cruzadas del cuerpo apunten al número correcto.)*

### 3.14 `[P2]` HISTORIAL DE CAMBIOS (H-30)

Mismo formato de 2.16.

### 3.15 `[P3]` Diagrama de flujo (H-23)

**Dónde:** debajo de la Ilustración 1.

El DOC-A declara la fuente ("Fuente: Bizagi"); el DOC-B no declara ninguna. Agrega bajo la ilustración:

> Fuente: Bizagi. Versión [n], [dd-mm-aaaa].

Y verifica que los nodos del diagrama estén numerados con la **misma numeración** de las actividades del texto. Si el texto tiene 9 actividades y el diagrama 11 cajas sin numerar, no hay forma de comprobar que describan el mismo proceso —y es un hallazgo frecuente en auditorías de sistemas de gestión.

---

## 4. Cláusulas nuevas comunes a ambos documentos

Estas tres secciones se redactan **una vez** y se pegan **idénticas** en los dos procedimientos. Que sean literalmente iguales no es descuido: es lo que impide que vuelvan a divergir, que es exactamente lo que produjo el hallazgo H-03.

### 4.1 `[P2]` PLAZOS Y RUTA DE ESCALAMIENTO (H-09)

**Dónde:** sección nueva, después de RESPONSABILIDAD.

**Problema:** ambos documentos remiten reiteradamente a "plazos internos" y a una "ruta de escalamiento" que nunca definen. Es circular: el procedimiento obliga a cumplir plazos que él mismo no establece. Sin estándar, un atraso no es verificable.

La solución es expresar los plazos **en días hábiles respecto de T**, donde T es la fecha límite oficial del SIES. Así el calendario se recalcula solo cada año y no hay que modificar el procedimiento.

> **Texto para pegar**
>
> ### PLAZOS Y RUTA DE ESCALAMIENTO
>
> **Plazos internos.** Los plazos del proceso se expresan en días hábiles referidos a T, definido como la fecha límite oficial de entrega establecida por el SIES para el proceso del año correspondiente. La DGCGAI determina las fechas efectivas al inicio de cada ciclo y las comunica formalmente a las unidades participantes mediante el cronograma del Anexo [n].
>
> | Hito | Plazo | Responsable |
> |---|---|---|
> | Comunicación del cronograma interno a las unidades participantes | T − 30 | DGCGAI |
> | Solicitud formal de información a las unidades proveedoras | T − 30 | DGCGAI |
> | Entrega de información por las unidades proveedoras | T − 20 | Unidades proveedoras |
> | Aplicación de la matriz de validaciones y comunicación de observaciones | T − 15 | DGCGAI |
> | Entrega de versiones corregidas | T − 10 | Unidades proveedoras |
> | Validación independiente y autorización de carga | T − 7 | DGCGAI |
> | Carga en la plataforma PES | T − 5 | DGCGAI |
> | Verificación de la carga y descarga del respaldo | T − 3 | DGCGAI |
> | Cierre documental del proceso | T + 5 | DGCGAI |
> | Informe de cierre e indicadores del ciclo | T + 15 | DGCGAI |
>
> Plazos expresados en días hábiles respecto de T. La carga se ejecuta con una holgura mínima de cinco días hábiles respecto de T, a fin de permitir la corrección y recarga en caso de que el sistema arroje estado "Con errores de datos".
>
> **Ruta de escalamiento.** El incumplimiento de un plazo de entrega activa la siguiente secuencia, sin que la ausencia de respuesta en un nivel suspenda el paso al siguiente:
>
> | Nivel | Gatillo | Acción | Destinatario |
> |---|---|---|---|
> | 1 | 1 día hábil de atraso | Recordatorio formal por escrito, con copia a la contraparte designada de la unidad. | Contraparte técnica de la unidad proveedora |
> | 2 | 3 días hábiles de atraso | Comunicación formal de incumplimiento, con indicación del riesgo sobre el plazo legal. | Jefatura de la unidad proveedora |
> | 3 | 5 días hábiles de atraso | Informe de riesgo de incumplimiento del plazo regulatorio. | Dirección Ejecutiva de Planificación y Desarrollo |
>
> Cada acción de escalamiento se registra en la bitácora del proceso y forma parte de la carpeta de cierre.

> **Calíbralo con tu experiencia real.** Si el ciclo pasado las unidades demoraron seis semanas, T−20 no es realista y el procedimiento nace incumplido. Lo que importa no es el número de días, sino que sea determinado y verificable.

### 4.2 `[P1]` TRATAMIENTO Y PROTECCIÓN DE DATOS PERSONALES (H-10)

**Dónde:** sección nueva, antes de ASPECTOS GENERALES. **Obligatoria en el DOC-A**; en el DOC-B es recomendable pero de menor urgencia, porque no trata datos de personas.

**Problema:** el DOC-A mueve entre tres unidades nóminas con documento de identidad, nombres, fecha de nacimiento, nacionalidad y país de origen, sin definir por qué canal, con qué control de acceso, ni qué pasa con las copias de trabajo después. En la práctica eso significa adjuntos de correo sin cifrar y copias residuales en varios buzones.

> **Texto para pegar**
>
> ### TRATAMIENTO Y PROTECCIÓN DE DATOS PERSONALES
>
> El presente procedimiento comprende el tratamiento de datos personales de estudiantes. Su ejecución se sujeta a la normativa vigente sobre protección de datos personales y a la política institucional de la materia, conforme a las siguientes disposiciones:
>
> **Finalidad y licitud.** Los datos personales tratados en el marco de este procedimiento se emplean exclusivamente para el cumplimiento de la obligación legal de información a la Subsecretaría de Educación Superior a través del SIES. Se prohíbe su uso para finalidad distinta, incluidos análisis internos no relacionados con este reporte.
>
> **Minimización.** Las nóminas intercambiadas entre unidades contienen únicamente los campos exigidos por el instructivo vigente. Se prohíbe la incorporación de campos adicionales, aun cuando se encuentren disponibles en el sistema de origen.
>
> **Canal de intercambio.** La transferencia de información entre unidades se efectúa exclusivamente a través de [repositorio institucional designado], con control de acceso por rol y registro de accesos. Se prohíbe el envío de nóminas con datos personales como archivo adjunto de correo electrónico, así como su almacenamiento en unidades locales, dispositivos removibles o servicios no institucionales.
>
> **Control de acceso.** El acceso a las bases del proceso se restringe a los funcionarios expresamente designados en el cronograma del ciclo. La DGCGAI mantiene el registro nominado de accesos otorgados y de su revocación al cierre del proceso.
>
> **Conservación y eliminación.** La evidencia de cierre se conserva por cinco (5) años conforme a la sección de resguardo y retención. Los archivos de trabajo, versiones intermedias y copias de respaldo que contengan datos personales se eliminan dentro de los [n] días hábiles siguientes al cierre documental, dejándose constancia de la eliminación en la bitácora del proceso.
>
> **Incidentes.** Todo acceso no autorizado, pérdida o divulgación indebida de información del proceso se comunica de inmediato a [unidad responsable de seguridad de la información], conforme al protocolo institucional de gestión de incidentes.

> **Antes de dar por cerrada esta sección**, mándala a Dirección Jurídica. Necesitas que confirmen la base de licitud que se invoca, el régimen aplicable a la fecha de vigencia del procedimiento y el plazo de conservación. Es una revisión de una página; no la saltes.

### 4.3 `[P2]` CONCILIACIÓN CON OTRAS FUENTES INSTITUCIONALES (H-12)

**Dónde:** sección nueva, o como actividad previa a la carga.

**Problema:** los fiscalizadores cruzan de forma rutinaria lo que declaramos en un reporte contra lo que declaramos en otro. Que una diferencia la detecte el regulador antes que nosotros tiene consecuencias muy distintas a que la detectemos, cuantifiquemos y expliquemos internamente.

> **Texto para pegar** — versión DOC-A
>
> ### CONCILIACIÓN CON OTRAS FUENTES INSTITUCIONALES
>
> Con carácter previo a la carga, la DGCGAI concilia la información consolidada con las restantes fuentes institucionales que declaran datos relacionados.
>
> | Cifra a conciliar | Fuente de contraste | Tolerancia |
> |---|---|---|
> | N° de estudiantes extranjeros regulares del año informado | Matrícula extranjera del reporte de Matrícula Total SIES del mismo año | Toda diferencia se explica y documenta |
> | Distribución por carrera y programa | Oferta académica vigente y códigos únicos SIES del año informado | Sin diferencias admisibles |
> | N° de estudiantes extranjeros por sede | Registros institucionales de matrícula por sede | Toda diferencia se explica y documenta |
>
> Las diferencias detectadas y su explicación se consignan en el informe de conciliación, que integra la carpeta de cierre. Cuando una diferencia obedezca a criterios de medición distintos entre procesos, la explicación identifica expresamente ambos criterios.

> **Texto para pegar** — versión DOC-B *(mismo encabezado, esta tabla)*
>
> | Cifra a conciliar | Fuente de contraste | Tolerancia |
> |---|---|---|
> | N° de inmuebles y superficie total declarada | Declaración del año inmediatamente anterior | Variación superior al 10% requiere nota explicativa |
> | Superficies, bibliotecas y colecciones | Antecedentes de infraestructura declarados en procesos de acreditación institucional | Toda diferencia se explica y documenta |
> | Datos publicados de infraestructura | Índices del CNED del período correspondiente | Toda diferencia se explica y documenta |

### 4.4 `[P2]` CONTINGENCIAS Y RECTIFICACIONES (H-21)

**Dónde:** sección nueva, después de ASPECTOS GENERALES.

**Problema:** ninguno de los dos documentos dice qué hacer si la PES está caída cerca del plazo, si una unidad no entrega, si la carga se rechaza varias veces, o —el más importante— **si se detecta un error después de haber cerrado el proceso**. Como esa información ya fue declarada al regulador, el procedimiento de rectificación es justamente lo que un fiscalizador va a mirar con más atención.

> **Texto para pegar**
>
> ### CONTINGENCIAS Y RECTIFICACIONES
>
> **Indisponibilidad de la plataforma PES.** Constatada la indisponibilidad de la plataforma dentro de los cinco días hábiles previos al plazo oficial, la DGCGAI registra la incidencia con evidencia —fecha, hora y captura del mensaje del sistema—, la comunica a la contraparte del SIES por el canal oficial y deja constancia en la bitácora del proceso. La información se carga apenas se restablezca el servicio, conservándose la evidencia de la indisponibilidad como respaldo de la oportunidad de la gestión institucional.
>
> **Incumplimiento de entrega de una unidad proveedora.** Agotada la ruta de escalamiento sin obtener la información, la DGCGAI informa a la Dirección Ejecutiva de Planificación y Desarrollo, deja constancia expresa del alcance de la información faltante y no reemplaza el dato faltante mediante estimación. Toda información declarada sobre base distinta de la entregada por la unidad dueña del dato se identifica expresamente en la bitácora, con indicación de su origen y fundamento.
>
> **Rechazo reiterado de la carga.** Cuando el sistema arroje estado "Con errores de datos" en tres intentos sucesivos, se suspende la carga, se documenta el error reportado por la plataforma y se solicita apoyo técnico a la contraparte del SIES antes de un nuevo intento. Se prohíbe la modificación de datos sustantivos con la única finalidad de superar una validación de la plataforma; toda corrección se efectúa sobre la base del dato correcto validado por la unidad dueña.
>
> **Rectificación posterior al cierre.** Detectado un error en la información ya cargada y cerrada, la DGCGAI: (i) documenta el error, su origen, su magnitud y los registros afectados; (ii) informa a la jefatura y a la unidad dueña del dato; (iii) evalúa la materialidad del error; y (iv) tratándose de un error material, gestiona la rectificación ante el SIES por el canal oficial dentro de los cinco días hábiles siguientes a su detección. La detección de un error con posterioridad al cierre no exime de su rectificación. Toda rectificación genera una nueva entrada en la bitácora del proceso y se incorpora al informe de cierre del ciclo.

### 4.5 `[P3]` INDICADORES DEL PROCESO (H-22)

**Dónde:** sección nueva, o incorporada a la actividad de mejora continua.

**Problema:** ambos documentos cierran pidiendo registrar "lecciones aprendidas" sin ninguna métrica. Sin números, la mejora continua no se puede demostrar ni comparar entre ciclos —y en acreditación institucional lo que se evalúa es evidencia de ciclos cerrados, no la declaración de la intención de mejorar.

> **Texto para pegar**
>
> ### INDICADORES DEL PROCESO
>
> La DGCGAI mide el desempeño del proceso mediante los siguientes indicadores, cuyo resultado se consigna en el informe de cierre de cada ciclo y se compara con el de los ciclos precedentes:
>
> | Indicador | Fórmula | Meta |
> |---|---|---|
> | Cumplimiento de plazos de entrega | Unidades que entregan dentro de plazo / total de unidades proveedoras | 100% |
> | Completitud en primera entrega | Registros sin excepciones bloqueantes en la primera entrega / total de registros | ≥ 95% |
> | Ciclos de corrección | N° de iteraciones de corrección requeridas por unidad | ≤ 1 |
> | Intentos de carga | N° de intentos hasta obtener estado "Finalizado" | 1 |
> | Holgura respecto del plazo oficial | Días hábiles entre la carga exitosa y la fecha límite SIES | ≥ 5 |
> | Rectificaciones posteriores al cierre | N° de rectificaciones gestionadas tras el cierre documental | 0 |
> | Conciliación externa | N° de diferencias no explicadas con fuentes de contraste | 0 |
>
> Los indicadores que no alcancen su meta generan una acción de mejora con responsable y plazo definidos, cuyo seguimiento se verifica al inicio del ciclo siguiente.

---

## 5. Anexos a construir

Tres formatos nuevos. Constrúyelos una vez y reutilízalos en ambos procedimientos.

### 5.1 `[P1]` Matriz de validaciones

Es el anexo que convierte "aplicar controles de consistencia" en algo que se puede ejecutar y evidenciar. Construye la versión definitiva **contra el instructivo SIES vigente** y valídala con las unidades dueñas del dato: lo que sigue es la estructura y un punto de partida, no la versión final.

**Proceso: Estudiantes con Nacionalidad Extranjera**

| ID | Campo / Ámbito | Regla de validación | Severidad | Acción ante excepción |
|---|---|---|---|---|
| V-01 | Campos obligatorios | Ningún campo obligatorio del instructivo vigente presenta valor nulo o vacío. | Bloqueante | Devolver a la unidad dueña del dato. |
| V-02 | Unicidad | La combinación de campos clave definida por el instructivo no se repite dentro del archivo. | Bloqueante | Depurar duplicados con la unidad dueña. |
| V-03 | Nacionalidad | El valor pertenece al catálogo de países del instructivo y es distinto de Chile. | Bloqueante | Excluir o corregir el registro. |
| V-04 | Tipo de residencia | El valor pertenece al conjunto {1, 2, 3}. El valor 3 se admite únicamente en la planilla Extranjeros_Regulares. | Bloqueante | Corregir con la unidad dueña. |
| V-05 | País de origen | Si tipo de residencia es 2 o 3, el campo es obligatorio y distinto de Chile. Si es 1, se consigna conforme al criterio único definido en el procedimiento. | Bloqueante | Completar o normalizar. |
| V-06 | Código único de carrera | El código pertenece a la oferta académica vigente del año informado, o corresponde a un código temporal autorizado por el SIES. | Bloqueante | Solicitar código temporal o corregir. |
| V-07 | Fecha de nacimiento | Fecha válida; edad al 31 de diciembre del año informado entre 15 y 90 años. | Alerta | Verificar con la unidad dueña y documentar. |
| V-08 | Documento de identidad | El dígito verificador es consistente con el número de documento cuando el tipo corresponde a RUN. | Bloqueante | Corregir con la unidad dueña. |
| V-09 | Vigencia | El valor pertenece al conjunto {0, 1}. | Bloqueante | Corregir. |
| V-10 | Año de ingreso | El año de ingreso es menor o igual al año informado. | Bloqueante | Corregir. |
| V-11 | Exclusión por nacionalidad | No se incluyen estudiantes con nacionalidad chilena ni con doble nacionalidad que incluya la chilena. Los casos de discrepancia cuentan con informe de verificación. | Bloqueante | Excluir con respaldo documentado. |
| V-12 | Intercambio — fechas | La fecha de término es igual o posterior a la de inicio, y ambas dentro del año informado. | Bloqueante | Corregir con la unidad dueña. |
| V-13 | Intercambio — convenio | Si se declara existencia de convenio, el nombre y el país de la universidad de origen son obligatorios. | Bloqueante | Completar. |
| V-14 | Intercambio — modalidad | Se excluyen los estudiantes que cursaron el programa íntegramente en línea desde su país de residencia. | Bloqueante | Excluir con respaldo documentado. |
| V-15 | Conciliación externa | El total de extranjeros regulares concilia con la matrícula extranjera del reporte de Matrícula Total SIES del mismo año. | Alerta | Documentar la diferencia en el informe de conciliación. |

**Proceso: Infraestructura y Recursos Educacionales**

| ID | Campo / Ámbito | Regla de validación | Severidad | Acción ante excepción |
|---|---|---|---|---|
| V-01 | Campos obligatorios por tipo | Cada registro presenta completos los campos obligatorios de su tipo de infraestructura. | Bloqueante | Devolver a la unidad proveedora. |
| V-02 | Tipo de infraestructura | El valor pertenece al conjunto {1, 2, 3, 4, 5, 6}. | Bloqueante | Corregir. |
| V-03 | Tipo 2 | Los registros de tipo 2 no consignan los campos de características propios del tipo 1. | Bloqueante | Depurar. |
| V-04 | Situación de tenencia | El valor pertenece al conjunto {1…6}. Si es 6, se consigna la especificación. Si es 1, las fechas de inicio y término se registran vacías. | Bloqueante | Corregir con la unidad proveedora. |
| V-05 | Superficies | La suma de las superficies por recinto no excede la superficie total declarada del inmueble. | Bloqueante | Revisar con la unidad proveedora. |
| V-06 | Rangos | Los metros cuadrados son mayores que cero en los tipos 1 y 3; las hectáreas son mayores que cero en el tipo 5. | Bloqueante | Corregir. |
| V-07 | Integridad referencial | Cada registro de equipos computacionales se asocia a un inmueble de tipo 1 declarado en la misma carga. | Bloqueante | Corregir con TI e Infraestructura. |
| V-08 | Unicidad | El código identificador de inmueble no se repite dentro del archivo. | Bloqueante | Depurar. |
| V-09 | Tipo 6 | Las plataformas virtuales se informan en una única fila, asociada a la sede central o administrativa principal. | Bloqueante | Consolidar. |
| V-10 | Tipo 4 | Las colecciones digitales se asignan a la biblioteca digital o, en su defecto, a la casa central. | Bloqueante | Reasignar. |
| V-11 | Fecha de corte | La totalidad de la información declara corte al 30 de junio del año informado. | Bloqueante | Solicitar reemisión a la unidad proveedora. |
| V-12 | Respaldo de tenencia | Los inmuebles declarados cuentan con acreditación documentada de titularidad o derecho de uso. | Bloqueante | Excluir o acreditar. |
| V-13 | Variación interanual | La variación del número de inmuebles y de la superficie total respecto del año anterior no excede el 10%. | Alerta | Documentar la explicación en el informe de conciliación. |
| V-14 | Conciliación externa | La información concilia con los antecedentes declarados en acreditación y con los Índices del CNED. | Alerta | Documentar la diferencia. |

> **Sobre automatizarla.** Una vez que la matriz esté escrita, la mayoría de estas reglas se pueden ejecutar solas sobre la base consolidada. Un tablero que corra las validaciones y produzca el informe de excepciones te ahorra horas y, más importante, genera evidencia producida por sistema —que ante un auditor pesa bastante más que un checklist marcado a mano. Es una mejora posterior; primero escribe la matriz.

### 5.2 `[P1]` Bitácora de extracción

Estructura mínima. Una fila por extracción, por ciclo.

| Campo | Contenido |
|---|---|
| Identificador de la extracción | Correlativo del ciclo |
| Conjunto de datos | Denominación conforme a la sección de fuentes de datos |
| Sistema de origen | Denominación e instancia |
| Objeto extraído | Reporte, vista, consulta o informe |
| Parámetros y filtros | Período, sedes, estados, criterios de selección |
| Fecha y hora de ejecución | dd-mm-aaaa hh:mm |
| Archivo generado | Nombre y versión |
| N° de registros obtenidos | Cifra |
| Ejecutor | Nombre y cargo |
| Observaciones | Incidencias, reprocesos, diferencias respecto de extracciones previas |

### 5.3 `[P2]` Checklist de validación independiente

| Campo | Contenido |
|---|---|
| Proceso y ciclo | Denominación y año |
| Archivo validado | Nombre y versión |
| N° de registros evaluados | Cifra |
| Resultado por regla | Identificador · N° de excepciones · Estado de resolución |
| Excepciones bloqueantes pendientes | Debe ser cero para autorizar la carga |
| Conciliaciones ejecutadas | Resultado y diferencias documentadas |
| Preparador | Nombre y cargo |
| Validador independiente | Nombre, cargo y firma |
| Autorización de carga | Jefatura DGCGAI · Nombre y firma · Fecha |

---

## 6. La cláusula que depende de la consulta 0.1

### 6.1 `[P1]` Comportamiento de la carga en la PES (H-03)

Se pega **idéntica** en ambos documentos, en la viñeta correspondiente de ASPECTOS GENERALES. Elige **una** de las dos según lo que responda el SIES.

**Si la carga acumula y solo sobrescribe registros repetidos** *(coincide con lo que hoy dice el DOC-A)*:

> **Texto para pegar — Alternativa A**
>
> **Comportamiento de la carga.** La carga en la plataforma PES opera de forma acumulativa a nivel de registro. La totalidad de los archivos que alcancen estado "Finalizado" permanece vigente en el sistema; cuando un archivo posterior contiene un registro cuya combinación de campos clave coincide con la de un registro previamente cargado, el sistema sustituye el registro anterior por el nuevo. Los registros no incluidos en el archivo posterior no se eliminan y conservan la información de su última carga válida.
>
> En consecuencia, la corrección de registros individuales puede efectuarse mediante la carga de un archivo que contenga exclusivamente los registros corregidos. La eliminación de un registro no se produce por su omisión en cargas posteriores, sino únicamente mediante el mecanismo dispuesto para tal efecto en el instructivo vigente. La verificación de lo efectivamente registrado se realiza en todos los casos conforme a la actividad de carga y verificación.

**Si cada archivo reemplaza íntegramente la carga anterior** *(coincide con lo que hoy dice el DOC-B)*:

> **Texto para pegar — Alternativa B**
>
> **Comportamiento de la carga.** La carga en la plataforma PES opera de forma sustitutiva: cada archivo que alcanza estado "Finalizado" reemplaza íntegramente la carga precedente del mismo formulario. En consecuencia, todo archivo cargado debe contener la totalidad de los registros del período informado, incluidos aquellos que no requieren modificación.
>
> Queda expresamente prohibida la carga de archivos parciales o incrementales: la omisión de un registro en el archivo cargado produce su eliminación del sistema. La verificación de lo efectivamente registrado se realiza en todos los casos conforme a la actividad de carga y verificación.

**Si el comportamiento resulta distinto entre formularios**, usa en cada procedimiento la alternativa que corresponda y agrega en ambos esta nota, para que nadie extrapole el criterio de un proceso al otro:

> **Texto para pegar — nota de advertencia**
>
> *Nota: el comportamiento descrito corresponde al formulario ID [nnnnn]. Otros formularios de la PES pueden operar bajo una modalidad de carga distinta; el criterio aplicable debe verificarse en el instructivo vigente de cada proceso y no puede extrapolarse entre formularios.*

---

## 7. Campos por completar

Todos los corchetes `[ ]` que quedan abiertos en los textos anteriores, para que no se te escape ninguno antes de enviar a revisión.

| Campo | Dónde aparece | De dónde sale |
|---|---|---|
| `[dd-mm-aaaa]` fecha de vigencia y de próxima revisión | Encabezado, ambos docs | Se fija al aprobar |
| `[Uso interno]` clasificación de la información | Encabezado, ambos docs | Política institucional de clasificación |
| `[Sistema de información académica]` | Fuentes de datos, DOC-A | Consulta 0.3 |
| `[Sistema o registro de la Dirección de Asuntos Internacionales]` | Fuentes de datos, DOC-A | Consulta 0.3 |
| `[Sistema o registro institucional]` — oferta académica | Fuentes de datos, DOC-A | Consulta 0.3 |
| `[Sistema de administración de inmuebles]` | Fuentes de datos, DOC-B | Consulta 0.3 |
| `[Sistema de gestión bibliotecaria]` | Fuentes de datos, DOC-B | Consulta 0.3 |
| `[Inventario de activos de TI]` | Fuentes de datos, DOC-B | Consulta 0.3 |
| `[Objeto]` y `[Método]` de cada fila | Fuentes de datos, ambos | Consulta 0.3 |
| `[Unidad competente en registro de nacionalidad]` | Matriz de responsabilidades y Aspectos Generales, DOC-A | Consulta 0.2 |
| `[unidad designada]` para validación independiente | Actividad de validación, ambos | Definición de jefatura DGCGAI |
| `[repositorio institucional designado]` | Datos personales, DOC-A | TI / seguridad de la información |
| `[unidad responsable de seguridad de la información]` | Datos personales, DOC-A | Organigrama |
| `[n]` días para eliminar archivos de trabajo | Datos personales, DOC-A | Dirección Jurídica |
| `[Fundamento del orden de carga]` | Actividad de carga, DOC-A | Instructivo SIES o experiencia |
| `[vacío / código convencional]` para País de Origen | Glosario, DOC-A | Instructivo SIES vigente |
| `[Nombre / Cargo]` en historial de cambios | Historial, ambos docs | Elaborador, revisor y aprobador |
| `[n]` versión y fecha del diagrama | Pie de la ilustración, DOC-B | Archivo Bizagi |

---

## 8. Checklist de cierre

Antes de enviar los documentos a revisión de la Jefatura de Información a Entidades Externas.

### Bloqueantes — sin esto no se envía

- [ ] Respondida la consulta 0.1 y adoptada la alternativa A o B en **ambos** documentos, con redacción idéntica
- [ ] Respondida la consulta 0.2 y unificadas todas las denominaciones de unidades
- [ ] Respondida la consulta 0.3 y completada la tabla de fuentes de datos en ambos documentos
- [ ] Códigos documentales únicos asignados: `PR-DGCGAI-REP-001` y `PR-DGCGAI-REP-002`
- [ ] Las cuatro definiciones erróneas del glosario del DOC-B corregidas
- [ ] Matriz de responsabilidades del DOC-A armonizada con las actividades; Registro Académico incorporado
- [ ] Eliminada toda aparición de "o unidad equivalente"
- [ ] Sección de fuentes de datos incorporada en ambos documentos
- [ ] Matriz de validaciones construida y anexada
- [ ] Criterio de aceptación definido en la actividad 7 del DOC-B
- [ ] Cláusula de datos personales incorporada en el DOC-A **y revisada por Dirección Jurídica**
- [ ] Ningún corchete `[ ]` sin completar (revisar contra la sección 7)

### Necesarios

- [ ] Sección de plazos y ruta de escalamiento incorporada, con días calibrados a la experiencia real
- [ ] Actividad de validación independiente y autorización de jefatura incorporada, con actividades renumeradas
- [ ] Cláusula de conciliación incorporada
- [ ] Cláusula de contingencias y rectificaciones incorporada
- [ ] Retención documental de 5 años incorporada en el DOC-A
- [ ] Alcance del DOC-B reescrito, con exclusiones
- [ ] Verificación de carga del DOC-B homologada al estándar del DOC-A
- [ ] Anexos operativos creados y listados en ambos documentos
- [ ] Historial de cambios con el nuevo formato, sin filas vacías

### Formales

- [ ] Numeración automática de secciones e índice aplicados
- [ ] Título de nivel 1 vacío eliminado del DOC-A
- [ ] Régimen verbal unificado en presente indicativo
- [ ] Títulos homologados: OBJETIVOS, REFERENCIAS, DEFINICIONES Y ABREVIATURAS
- [ ] Rótulo del encabezado cambiado de "Instructivo" a "Procedimiento" en ambos
- [ ] Diagramas con fuente, versión y fecha, y nodos numerados igual que las actividades
- [ ] **Metadatos del archivo curados** — Archivo › Información › Propiedades: título, autor y asunto conforme al documento efectivo. Hoy el autor es el de la plantilla original y el título está vacío. Antes de que salga a un tercero, límpialos.
- [ ] Campos de paginación actualizados (`Ctrl+E`, `F9`) antes de generar el PDF
- [ ] Bloque de firmas del pie completo, **con las tres fechas**

---

## 9. Orden de trabajo sugerido

| Momento | Qué hacer |
|---|---|
| **Día 1, mañana** | Enviar las tres consultas de la sección 0. Tienen tiempo de respuesta de terceros y condicionan el resto. |
| **Día 1, tarde** | Aplicar la sección 1 completa (buscar y reemplazar) en ambos documentos. Es rápido y elimina cinco hallazgos. |
| **Día 2** | DOC-A: encabezado, matriz de responsabilidades, actividad 8, aspectos generales, glosario, anexos, historial. Todo lo que no depende de las consultas. |
| **Día 3** | DOC-B: encabezado, alcance, referencias, responsabilidades, actividades 6-8, glosario, historial. |
| **Día 4** | Construir la matriz de validaciones y los formatos de bitácora y checklist. Es el trabajo de más sustancia; déjalo con la cabeza fresca. |
| **Día 5** | Con las respuestas ya en mano: completar fuentes de datos, cláusula de carga, denominaciones. Redactar las secciones comunes (plazos, datos personales, conciliación, contingencias). |
| **Día 6** | Pasar el checklist de la sección 8, curar metadatos, actualizar campos y enviar a revisión. Enviar en paralelo la cláusula de datos personales a Dirección Jurídica. |

---

## 10. Nota final

Vale la pena decirlo con claridad: **la arquitectura de estos dos procedimientos está bien**. La secuencia de propósito, alcance, responsabilidades, actividades, evidencias y cierre es la correcta, y hay partes que son mejores que el promedio de lo que se ve en este tipo de documentación —el alcance del DOC-A con sus exclusiones explícitas, la referencia a CINE/ISCED 2011, la verificación de carga vía "Consultar Datos", los anexos y la retención de 5 años del DOC-B.

Lo que falta no es rediseñar nada. Es bajar el nivel de especificación en cuatro puntos: **de dónde sale el dato, contra qué regla se valida, en qué plazo, y quién controla al que controla.** Eso es lo que separa un procedimiento que sostiene una fiscalización de uno que la complica.

Dos cosas conviene mirar más adelante, cuando este ciclo esté cerrado. La primera: estos dos documentos comparten alrededor del 40% de su contenido, y cada procedimiento nuevo que se escriba va a replicarlo. Un **procedimiento general de reportabilidad** que fije de una vez las definiciones comunes, los plazos tipo, el tratamiento de datos y los controles transversales evitaría de raíz que vuelvan a aparecer definiciones contradictorias entre documentos —que es exactamente lo que pasó con la carga acumulativa. La segunda: una vez que la matriz de validaciones esté escrita, automatizarla es un paso corto y de alto retorno.

---

*Documento de trabajo derivado del informe de auditoría de calidad documental de 24-08-2026. Las referencias `H-nn` remiten a los hallazgos de ese informe, donde está el fundamento completo de cada corrección.*
