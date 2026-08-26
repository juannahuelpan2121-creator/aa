# Viabilidad del demo «Efectividad Comercial e Impacto en Matrícula»

Análisis del documento *Demo Aplicativo — Análisis de Efectividad Comercial e
Impacto en Matrícula* (v0.1) frente a la realidad de **pregrado USS**, y plan
para presentarlo a la **Vicerrectoría de Admisión**.

Fecha de análisis: 2026-08-26 · Unidad: Dirección de Calidad y Análisis Institucional

---

## 1. Veredicto

**Sí es aplicable, pero no tal como está escrito.**

La arquitectura del documento —módulos, modelo de datos, vistas, matriz de
hallazgos— es sólida y reutilizable. El problema es que su lógica de fondo es la
de un embudo comercial genérico (*lead → venta*), y en pregrado chileno la
universidad **no controla las etapas centrales del embudo**: la postulación pasa
por el Sistema Único de Admisión, la selección la determina el puntaje contra
vacantes, y la matrícula depende en gran medida de la asignación de beneficios
estudiantiles. Aplicar el embudo del documento sin ajustes produce un tablero que
atribuye a la gestión comercial resultados que no dependen de ella.

Resumen de aplicabilidad por vía de ingreso:

| Vía de ingreso | Aplicabilidad del embudo del documento |
| --- | --- |
| Advance / continuidad de estudios | **Alta.** Embudo completo bajo control USS. Mejor candidata a piloto. |
| Admisión especial y directa | **Alta.** La universidad controla postulación y selección. |
| Pregrado regular vía PAES/SUA | **Media.** Sirve hasta «preferencia declarada»; desde ahí manda el sistema. |
| Postgrado y educación continua | Alta, pero fuera del alcance declarado. |

La conclusión operativa: **el documento sirve como base, con un rediseño del
Módulo 4 (embudo), cinco campos que faltan en el modelo de datos y un cambio de
encuadre político antes de mostrarlo.**

---

## 2. Contexto USS que cambia el análisis

Cinco hechos del entorno que el documento no incorpora y que condicionan todo lo
demás.

**2.1 El calendario manda, no las semanas.** El roadmap del documento habla de
«2 a 4 semanas» y «4 a 8 semanas» en abstracto. En admisión chilena eso no
existe: hay un calendario duro. Rendición PAES en diciembre, resultados y
postulaciones en enero, matrícula concentrada en dos semanas de enero, retracto
inmediatamente después, y corte oficial de matrícula al 30 de abril. Un tablero
que llega en mayo es una autopsia. La única versión valiosa es la que está
operativa **antes de diciembre de 2026**.

**2.2 La conversión la decide el financiamiento, no el canal.** Gratuidad, CAE,
becas ministeriales, becas internas y el resultado del FUAS explican una parte
sustantiva de la diferencia entre seleccionado y matriculado. Un embudo que no
tiene una etapa de financiamiento atribuirá a «bajo desempeño del canal» lo que
fue una beca no asignada.

**2.3 La meta no es independiente de la oferta académica.** Una carrera puede
quedar bajo meta porque la meta superaba las vacantes ofertadas, porque se
decidió sostener el puntaje de corte, o porque los campos clínicos limitan el
cupo. El documento no incorpora vacantes ni puntaje de corte, de modo que su
semáforo de cumplimiento le imputa a Admisión decisiones que son académicas.

**2.4 La serie de cinco años no es homogénea.** Entre 2022 y 2026 cambió el
instrumento de selección (PDT → PAES), se normalizó el efecto pandemia y hubo
reorganización de facultades. Un CAGR de cinco años sobre esa serie es un número
que se ve riguroso y no significa nada. La serie hay que mostrarla anotada.

**2.5 Los leads son datos personales de menores de edad.** La Ley 21.719 de
protección de datos personales entra en vigencia a fines de 2026 (verificar fecha
exacta), justo cuando esta herramienta pasaría a versión institucional. Buena
parte de la base de leads corresponde a personas de 17 y 18 años. Esto no es un
obstáculo: es un argumento a favor de que Calidad participe en la gobernanza del
dato, y en contra de resolverlo con planillas Excel circulando por correo.

---

## 3. Aplicabilidad módulo por módulo

| Módulo | Estado | Ajuste requerido |
| --- | --- | --- |
| 1 · Resumen ejecutivo | Aplica | Sacar «costo por matrícula» de la portada institucional. Es un KPI legítimo, pero en portada se lee como evaluación de Marketing. |
| 2 · Tendencia de matrícula | **Aplica tal cual** | Construible hoy con el data lake. Anotar la serie (PDT→PAES, pandemia, cambios de facultad). No destacar CAGR como KPI. |
| 3 · Cumplimiento de metas | Aplica con ajuste | Falta **vacantes ofertadas**, **tasa de llenado**, **puntaje de corte** y **lista de espera**. Sin eso el semáforo es injusto. |
| 4 · Embudo comercial | **Requiere rediseño** | Ver 3.1. Es el módulo con el problema estructural. |
| 5 · Canales | Aplica con advertencia | Ver 3.2. Problema de atribución. |
| 6 · Sedes | **Aplica y es el más valioso** | Añadir *benchmark* de mercado con datos abiertos SIES/mifuturo. Ver 3.3. |
| 7 · Facultad y carrera | Aplica con ajuste | Marcar carreras reguladas (pedagogías, salud) y acreditación: su embudo tiene restricciones legales y de campo clínico. |
| 8 · Hallazgos y acciones | Aplica | Solo tiene valor si se ancla a un comité con actas. Si no, es una planilla muerta. Es además la evidencia de mejora continua para acreditación. |

### 3.1 El embudo hay que partirlo en tres

El embudo único de siete etapas del documento (interesados → leads → contactados
→ postulantes → seleccionados → matriculados → matrícula efectiva) mezcla etapas
de propiedad distinta. Propuesta:

**Embudo de demanda — propiedad USS, medible durante todo el año**

`Interesado → Lead → Contactado → Lead calificado → Preferencia USS declarada`

**Embudo de acceso — propiedad del sistema, medible solo en enero**

`Postulación SUA → Seleccionado → Beneficio asignado → Matriculado bruto → Retracto/anulación → Matrícula efectiva`

**Embudo directo — vías no centralizadas (Advance, especial, continuidad)**

Aquí sí aplica el embudo completo del documento, de punta a punta, porque USS
controla todas las etapas. **Es el mejor lugar para empezar el piloto.**

Dos etapas que el documento omite y hay que agregar sí o sí:

- **Beneficio asignado / financiamiento resuelto**, entre seleccionado y
  matriculado. Es donde se pierde volumen real.
- **Retracto y anulación**, entre matrícula bruta y matrícula efectiva. Hoy el
  documento define «matrícula efectiva» pero no mide la pérdida que la produce.

### 3.2 Canales: el costo por matrícula por canal no debe publicarse en v1

En un ciclo de ocho meses con múltiples puntos de contacto, la atribución de
último toque sobreacredita al call center y a WhatsApp —que actúan en enero— y
subacredita a ferias y colegios, que actúan entre marzo y agosto. Publicar un
*ranking* de eficiencia por canal construido sobre último toque es
metodológicamente débil y políticamente explosivo: es exactamente lo que hace que
la reunión con la Vicerrectoría termine mal.

Recomendación para la versión 1:

- Publicar **contribución a leads calificados** y **costo por lead calificado**
  por canal. Son defendibles.
- Mantener **costo por matrícula a nivel institucional**, no por canal.
- Declarar la regla de atribución en la ficha metodológica y mostrarla en el
  tablero junto al indicador, no en un anexo.

### 3.3 El *benchmark* de mercado es el mejor argumento del proyecto

Los datos de matrícula de primer año por institución, región y área del
conocimiento son **públicos** (SIES / mifuturo.cl). Incorporarlos convierte cada
resultado en una comparación con el mercado.

La diferencia práctica: «Valdivia cayó 8%» es un reproche. «Valdivia cayó 8% en
un mercado regional que cayó 11%, ganando 1,2 puntos de participación» es una
defensa, y es un dato que la Vicerrectoría de Admisión puede usar hacia arriba.
Ningún CRM entrega eso. Calidad sí puede.

---

## 4. Los cinco vacíos críticos del modelo de datos

El modelo de datos propuesto (sección 6 del documento) es razonable, pero le
faltan cinco cosas sin las cuales el análisis no se sostiene.

**4.1 `via_ingreso` como dimensión transversal.** No aparece en ninguna tabla.
Sin ella no se puede separar lo que USS controla de lo que no, y todos los
indicadores quedan contaminados.

**4.2 Tabla `oferta_academica`.** Vacantes ofertadas, puntaje de corte, arancel,
jornada, estado de acreditación, condición de carrera regulada. Es lo que
transforma el cumplimiento de meta en un indicador interpretable.

**4.3 Tabla `financiamiento`.** FUAS, gratuidad, CAE, becas ministeriales, becas
internas, estado de asignación. Es la etapa faltante del embudo.

**4.4 Tabla `mercado`.** Descarga SIES de matrícula de primer año por
institución, región y área. Es la base del *benchmark* de 3.3.

**4.5 Fecha de matrícula, no solo año.** Es el campo más valioso del conjunto y
el documento no lo tiene. Con fecha se construye la **curva acumulada diaria de
matrícula contra el mismo día del año anterior**. Durante enero, saber «vamos
tres días atrasados respecto de 2026» vale más que todos los demás módulos
juntos.

Además, la homologación exige llaves explícitas: `cod_carrera_banner`,
`cod_carrera_sies`, `cod_programa_crm`. La regla 8 del documento («deben
homologarse antes del análisis») describe el problema pero no lo resuelve.

### 4.6 Indicadores que faltan

| Indicador | Por qué importa |
| --- | --- |
| Curva acumulada de matrícula vs. año anterior (*pacing*) | El único indicador accionable **durante** el ciclo. |
| Tasa de llenado de vacantes | Separa «no vendimos» de «no había qué vender». |
| Puntaje promedio de ingreso | Evita que el tablero premie matricular a cualquier costo. |
| Participación de mercado por región y área | Convierte resultados en contexto competitivo. |
| **Retención de primer año por vía de ingreso y canal** | Ver abajo. |

**Sobre el último: es el aporte que justifica que este proyecto lo lidere
Calidad.** Un canal que trae estudiantes que desertan en primer año no es
eficiente, es caro con retardo. Admisión no tiene ese dato; Calidad sí, porque
está en el mismo data lake donde vive la matrícula. Con eso el proyecto deja de
ser «medimos si Admisión lo hizo bien» y pasa a ser «les traemos el dato que les
falta para defender su presupuesto». Ese giro es la diferencia entre que el
proyecto avance o muera en la primera reunión.

---

## 5. Qué se puede construir ya, y qué hay que pedir

El documento declara fuera de alcance la conexión a Banner y al data lake
(sección 2.2). En el caso de esta Dirección, **eso ya está resuelto**: el panel
de Encuesta de Servicio de este mismo repositorio corre sobre PBIP con conexión
al DSN `uss-athena-datalake-prod`. Conviene aprovecharlo.

| Bloque | Fuente | ¿Se puede hoy? |
| --- | --- | --- |
| Matrícula histórica y tendencia 5 años | Data lake / Banner | **Sí** |
| Matrícula nueva 2026 vs 2025 por sede, facultad, carrera | Data lake / Banner | **Sí** |
| Curva de *pacing* con fecha de matrícula | Data lake / Banner | **Sí** |
| *Benchmark* de mercado | SIES / mifuturo (abierto) | **Sí** |
| Retención de primer año | Data lake / Banner | **Sí** |
| Metas por sede, facultad y carrera | Admisión / VRA | Hay que pedirlo |
| Vacantes, puntaje de corte, lista de espera | Admisión / Dirección Académica | Hay que pedirlo |
| Embudo: leads, contactos, postulantes | CRM de Admisión | Hay que pedirlo |
| Inversión por canal y campaña | Marketing | Hay que pedirlo |

Esto define la estrategia de la reunión: **llegar con la mitad construida y con
datos reales, y pedir la otra mitad.** Una demo con datos simulados pide un acto
de fe; una demo donde la Vicerrectoría reconoce sus propias cifras de matrícula
en pantalla pide solo tres archivos.

---

## 6. Roadmap contra el calendario de admisión

Reemplaza el roadmap por semanas del documento (sección 17), que ignora que el
ciclo 2027 ya está corriendo.

| Hito | Fecha | Contenido |
| --- | --- | --- |
| Acuerdo de definiciones | Septiembre 2026 | Ficha metodológica firmada: qué es matrícula nueva, qué es efectiva, qué corte. Bilaterales con Admisión y Marketing. |
| Demo con datos reales | Septiembre 2026 | Módulos 1, 2, 6 y 7 con datos del data lake + *benchmark* de mercado. Sin CRM. |
| Cierre analítico del ciclo 2026 | Octubre 2026 | Incorporación retrospectiva de leads e inversión 2026. Primer informe de ciclo completo. |
| Instrumentación del ciclo 2027 | Noviembre – diciembre 2026 | *Pacing* de leads en vivo. Alertas por carrera y sede. Debe estar operativo antes de la PAES. |
| **Operación en vivo** | **Enero 2027** | Tablero diario de matrícula durante las dos semanas que deciden el año. Es la prueba de valor real. |
| Cierre oficial | Abril 2027 | Corte al 30 de abril, informe de ciclo, matriz de hallazgos. |
| Cruce con resultados | Junio 2027 | Retención de primer año por vía de ingreso y canal. |

El punto de decisión relevante es que **si esto no está instrumentado en
noviembre, el ciclo 2027 también se analiza en retrospectiva** y hay que esperar
a 2028.

---

## 7. Riesgos

| Riesgo | Mitigación |
| --- | --- |
| **Lectura de fiscalización.** El proyecto se percibe como auditoría de Admisión y Marketing. | Cambio de nombre, gobernanza con la VRA como dueña, bilaterales antes de la reunión formal, sin *rankings* de canal en v1. |
| **Duplicación.** Admisión ya tiene reportes propios de CRM. | Preguntar primero qué existe. Posicionar el tablero como consumidor de su reporte, no como reemplazo. |
| **Metas mal definidas.** Publicar cumplimiento contra metas que no están formalizadas a nivel carrera destruye la credibilidad en la primera pantalla. | Validar el archivo de metas con la VRA antes de mostrar cualquier semáforo. Marcar explícitamente las carreras sin meta. |
| **Atribución mal comunicada.** Genera conflicto entre Marketing y Admisión. | Regla de atribución declarada, visible junto al indicador y acordada por escrito. |
| **Protección de datos.** Leads de personas menores de edad bajo Ley 21.719. | Trabajar con datos agregados o seudonimizados en el tablero. Sin RUT ni contacto en las vistas. Involucrar a la unidad responsable de datos personales. |
| **Sobrepromesa.** Comprometer integración automática en la primera reunión. | La v1 es carga manual. Decirlo explícitamente. |

---

## 8. Cómo presentarlo a la Vicerrectoría de Admisión

### 8.1 El problema de encuadre

El documento reconoce el riesgo en su sección 18 —«no como una plataforma de
fiscalización»— y a continuación propone llamarlo *Monitor de Efectividad
Comercial*. Las dos cosas no son compatibles. «Monitor» y «efectividad» es
vocabulario de control de gestión, y una Dirección de Calidad que llega a
monitorear la efectividad de otra vicerrectoría entra en la reunión con la
sospecha ya instalada.

**Nombre recomendado: «Panel de Ciclo de Admisión USS».** Para el piloto del
ciclo 2027 sirve mejor un nombre operativo: **«Torre de Control · Admisión
2027»**, que comunica alerta temprana y utilidad inmediata, no evaluación
retrospectiva.

Los tres cambios de vocabulario que más rinden:

| En vez de | Decir |
| --- | --- |
| Efectividad comercial | Ciclo de admisión |
| Monitor / fiscalización / brecha | Alerta temprana / *pacing* / contexto de mercado |
| «Analizar si la estrategia funcionó» | «Ver cómo vamos mientras todavía se puede corregir» |

### 8.2 Secuencia: la reunión con la VRA es la segunda conversación

No llegar en frío. El orden que funciona:

1. **Bilateral con la Dirección de Admisión** (45 min). Mostrar el borrador,
   preguntar qué reportes ya tienen, pedir que corrijan definiciones. Objetivo:
   que aparezcan como coautores, no como auditados.
2. **Bilateral con Marketing** (45 min). Mismo ejercicio, foco en atribución e
   inversión. Acordar explícitamente que no habrá *ranking* de canales en v1.
3. **Reunión con la Vicerrectoría**, idealmente **copresentada** con Admisión.
   Que la propuesta llegue como algo que las áreas ya conversaron.

Regla operativa que conviene declarar en voz alta: **nadie se entera de su propio
número en una reunión con su jefatura presente.** Cualquier cifra sensible se
valida antes con el área responsable.

### 8.3 Agenda de la reunión (25 minutos de exposición)

| Min | Bloque | Contenido |
| --- | --- | --- |
| 0–2 | El problema en sus términos | «Durante enero, ¿cuántas veces se preguntó cómo vamos y la respuesta llegó tarde o con tres cifras distintas?» |
| 2–7 | **Abrir con un dato suyo, no con el método** | La curva de *pacing* 2026 vs 2025 día a día, o el *benchmark* de mercado por sede. Un dato que no tienen y que les sirve. |
| 7–12 | Lo que ya está construido | Recorrido por los módulos con datos reales del data lake. Sin promesas. |
| 12–17 | Lo que necesitamos de ustedes | Tres insumos concretos, con nombre, responsable y fecha. |
| 17–20 | Qué gana la Vicerrectoría | Los cinco mensajes de 8.4. |
| 20–25 | La decisión que pedimos | Una sola, pequeña, con fecha. |

Después, 20 minutos de conversación abierta. No llenarlos con más diapositivas.

### 8.4 Los cinco mensajes que deben quedar

1. **Una sola cifra oficial de matrícula.** Se acaban las tres versiones distintas
   del mismo número en la misma reunión.
2. **Alerta temprana, no autopsia.** En enero, saber al tercer día que una sede va
   atrasada permite mover recursos; saberlo en abril, no.
3. **Contexto de mercado.** Los resultados dejan de leerse solos y pasan a leerse
   contra la región y el área. Sirve para defender resultados hacia arriba.
4. **El dato que hoy no tienen: qué pasa con esos estudiantes después.** Retención
   de primer año cruzada con vía de ingreso y canal.
5. **Evidencia de acreditación ya ordenada.** La matriz de hallazgos y acciones
   produce el rastro documental de mejora continua que la CNA pide sobre admisión
   y progresión, sin trabajo adicional en año de acreditación.

### 8.5 Las cuatro objeciones que van a aparecer

**«Eso ya lo tenemos en el CRM.»**
Correcto, y no queremos reemplazarlo. Lo que el CRM no tiene es la matrícula
oficial validada, la meta institucional, el contexto de mercado y lo que le pasa
al estudiante después de matricularse. Propuesta concreta: que el tablero
*consuma* el reporte de Admisión, no que compita con él.

**«¿Esto es para evaluarnos?»**
La respuesta no es una negación, es una estructura de gobernanza: la Vicerrectoría
de Admisión es la dueña del tablero y decide qué se publica y a quién; Calidad
custodia las definiciones y la trazabilidad; ningún indicador de un área se
muestra sin validación previa con esa área. Y en v1 no hay *ranking* de canales.

**«Estamos en plena campaña, no tenemos tiempo.»**
Por eso mismo. Lo que pedimos son tres archivos y dos reuniones de 45 minutos
entre septiembre y octubre. A cambio, en enero tienen la curva diaria de matrícula
funcionando. Si esperamos a que baje la carga, el ciclo 2027 se pierde.

**«¿Cuánto cuesta y quién lo paga?»**
Cero presupuesto adicional en la v1: Power BI ya está licenciado, el data lake ya
existe y la conexión está probada —el panel de Encuesta de Servicio corre sobre
esa misma infraestructura—. Lo que se compromete son horas de Calidad.

### 8.6 El pedido concreto: tres insumos, una decisión, una fecha

No pedir «colaboración». Pedir esto:

**Tres insumos**, con responsable y fecha comprometida:
1. Archivo de metas de matrícula 2026 y 2027 por sede, facultad y carrera.
2. Extracción del CRM del ciclo 2026: leads por carrera, sede, canal y fecha.
3. Inversión comercial 2026 por canal, campaña y mes.

**Una decisión:** autorizar un piloto acotado —**una sede o la vía Advance**— para
el ciclo 2027, con la Vicerrectoría de Admisión como contraparte formal.

**Una fecha:** revisión conjunta del piloto en la primera semana de noviembre,
antes de la PAES.

Pedir el piloto acotado y no la plataforma institucional es deliberado: una
decisión pequeña se toma en la reunión; una decisión grande se deriva a un
comité y se pierde el ciclo.

### 8.7 Qué no hacer

- No mostrar el nombre «efectividad comercial» en la portada.
- No mostrar *rankings* de canal ni de campaña en la primera reunión.
- No mostrar cifras 2026 que dejen mal a un área sin haberlas validado antes con
  ella.
- No presentar el modelo de datos ni fórmulas DAX. Llevar la ficha metodológica
  como respaldo, no como contenido.
- No prometer integración automática, autenticación institucional ni modelo
  predictivo. Están fuera de alcance y prometerlos hace que el piloto se juzgue
  contra algo que no es.
- No usar la reunión para levantar requerimientos. Es una reunión de decisión.

---

## 9. Checklist previo a la reunión

- [ ] Bilateral con Dirección de Admisión realizada y observaciones incorporadas.
- [ ] Bilateral con Marketing realizada y regla de atribución acordada.
- [ ] Módulos 1, 2, 6 y 7 construidos con datos reales del data lake.
- [ ] Curva de *pacing* 2026 vs 2025 lista (el dato que abre la reunión).
- [ ] *Benchmark* SIES descargado y cruzado por sede y área.
- [ ] Ficha metodológica redactada, con fuente, corte y definición por indicador.
- [ ] Todo dato simulado rotulado como tal en pantalla.
- [ ] Sin RUT, nombre ni datos de contacto en ninguna vista.
- [ ] Nombre del proyecto cambiado.
- [ ] Los tres insumos escritos en una diapositiva, con responsable y fecha.

---

## 10. Cambios a introducir en el documento v0.1

Si se decide actualizar el documento antes de presentarlo:

1. Sección 4: reemplazar la cadena única por los tres embudos de 3.1.
2. Sección 5.4: rediseñar el embudo, agregando financiamiento y retracto.
3. Sección 5.5: bajar «costo por matrícula por canal» de indicador a nota
   metodológica; subir «costo por lead calificado».
4. Sección 6: agregar `via_ingreso`, `oferta_academica`, `financiamiento`,
   `mercado`, y `fecha` en `matricula_historica`.
5. Sección 7: agregar *pacing*, tasa de llenado, puntaje promedio de ingreso,
   participación de mercado y retención de primer año.
6. Sección 2.2: quitar «data lake» de lo que está fuera de alcance. Ya está
   disponible.
7. Sección 17: reemplazar el roadmap por semanas por el calendario de la
   sección 6 de este análisis.
8. Sección 18: cambiar el nombre propuesto.
