# Análisis de comentarios abiertos · Campus Ciudad Empresarial

Lectura de la pregunta abierta **SS17** de la *Encuesta de Servicio-Presencial-2024*
(`ESSPRE24`), periodo **202610**, campus **CES**, nivel Postítulo de Especialización.

## Base de datos

El extracto trae **1.280 filas**, pero corresponden a **256 respuestas** replicadas una
vez por cada una de las cinco áreas del instrumento (`tipo_pregunta_area`). Todas las
demás columnas —periodo, NRC, asignatura, campus, código de pregunta— son constantes.

| Concepto | Valor |
| --- | --- |
| Filas del extracto | 1.280 |
| Respuestas únicas | 256 |
| Comentarios con contenido | 249 |
| Respuestas vacías o de un carácter | 7 |

Al contar comentarios hay que **deduplicar por `comentario_estudiante`**: si no, cada
comentario pesa cinco veces.

## Qué se repite

Clasificación por coincidencia de términos más revisión manual, sobre los 249
comentarios con contenido. Un mismo comentario puede quedar en varios temas, por lo
que los porcentajes suman más de 100 %.

| # | Tema | Menciones | % de 249 |
| --- | --- | ---: | ---: |
| 1 | Espacios comunes, descanso y áreas verdes | 74 | 30 % |
| 2 | Alimentación: casino, variedad y precios | 74 | 30 % |
| 3 | Sede CES: lejanía, traslado y cambio de sede | 61 | 25 % |
| 4 | Aire acondicionado y ventilación | 33 | 13 % |
| 5 | Gestión y atención (DAFA, secretarías, dirección) | 33 | 13 % |
| 6 | Plataformas digitales (Blackboard, web, app/QR, wifi, impresoras) | 27 | 11 % |
| 7 | Mobiliario y equipamiento de salas | 26 | 10 % |
| 8 | Arancel y costos | 25 | 10 % |
| 9 | Deporte y vida universitaria | 24 | 10 % |
| 10 | Seguridad y robos | 23 | 9 % |
| 11 | Toma de ramos y horarios | 23 | 9 % |
| 12 | Estacionamiento | 21 | 8 % |
| 13 | Salas espejo y simulación | 20 | 8 % |
| 14 | Baños y limpieza | 15 | 6 % |
| 15 | Salud mental | 14 | 6 % |
| 16 | Consumo de drogas/alcohol en el frontis | 11 | 4 % |
| 17 | Biblioteca y recursos de estudio | 8 | 3 % |

Los **docentes** aparecen en 27 comentarios, pero casi siempre en positivo (8 elogios
explícitos frente a 3 críticas), por eso no figuran en la tabla de problemas.

## Detalle de los cinco primeros

**1 · Espacios comunes.** El único espacio amplio es un estacionamiento reconvertido y
se satura en ventanas y almuerzo. Piden mobiliario cómodo (sillones en vez de asientos
plásticos), áreas verdes propias —19 comentarios— y salas de estudio y biblioteca con
horario más largo.

**2 · Alimentación.** 33 comentarios señalan que solo existen el casino y un food truck
y piden sumar locales; 15 describen saturación en el horario de almuerzo; 16 reclaman
precios; 9 piden opciones vegetarianas, veganas o sin gluten; 5 piden más microondas.

**3 · Sede CES.** 29 comentarios comparan explícitamente con Los Leones o Bellavista;
19 mencionan promesas incumplidas del traslado; 8 piden más paraderos y mejores
horarios de buses de acercamiento.

**4 · Aire acondicionado.** 8 comentarios piden control local del equipo por parte del
docente o la sala. El reclamo concreto es el modo automático (aire frío en invierno),
el ruido que tapa la voz del docente y, en 4 casos, alumnos enfermos.

**5 · Gestión y atención.** 9 comentarios nombran a DAFA y 9 a secretarías. La queja
dominante es de **trato y de respuesta a correos**, no de tiempos de trámite.

## Punto ciego del instrumento

Al cruzar los temas del comentario abierto con las 16 preguntas cerradas, seis de los
quince temas principales no tienen ítem que los mida y por tanto **no entran en el
Neto**:

| Tema | Menciones | Pregunta cerrada |
| --- | ---: | --- |
| Espacios comunes y descanso | 74 | 4 · Espacios comunes adecuados |
| Alimentación | 74 | 3 · Espacios de alimentación |
| Sede, lejanía y traslado | 61 | **ninguna** |
| Aire acondicionado y ventilación | 33 | 6 · Equipamiento en salas |
| Gestión y atención al estudiante | 33 | 8, 9, 10 · Director, secretario, registros |
| Plataformas digitales | 27 | 11, 12, 13 · Wifi, web, plataformas |
| Mobiliario de salas | 26 | 6 · Equipamiento en salas |
| Arancel y costos | 25 | **ninguna** |
| Deporte y vida universitaria | 24 | **ninguna** |
| Seguridad y robos | 23 | 5 · Campus seguro |
| Toma de ramos y horarios | 23 | **ninguna** |
| Estacionamiento | 21 | **ninguna** |
| Salas espejo y simulación | 20 | 7 · Equipamiento en labs/talleres |
| Baños | 15 | 1 · Baños limpios |
| Salud mental | 14 | **ninguna** |

El tercer tema más mencionado —la lejanía de la sede— es invisible en la parte
cuantitativa del panel. Si se quiere seguirlo, hay que hacerlo desde SS17.

## Implicancia para el panel

- Al contar comentarios, deduplicar por `comentario_estudiante`; el extracto replica
  cada respuesta cinco veces.
- Las preguntas **3** y **4** son las que concentran el texto libre: conviene que la
  página de Infraestructura Académica muestre el Neto junto al volumen de comentarios.
- Vale la pena una página de comentarios con la clasificación temática de arriba, ya
  que seis temas relevantes no tienen Neto que los represente.
