# Ficha Curricular · hoja **Ficha**

Trabajo acotado **exclusivamente a la hoja `Ficha`** del panel Ficha Curricular.
Tres cambios, en este orden de dependencia:

| # | Documento | Problema que resuelve |
| --- | --- | --- |
| 1 | [`01-tarjeta-ficha-academica.md`](01-tarjeta-ficha-academica.md) | La tarjeta queda en el mensaje «Seleccione un Nivel Académico y un Programa» aun con Nivel y Programa elegidos. Además no tiene color institucional. |
| 2 | [`02-malla-capp.md`](02-malla-capp.md) | Aprobadas y reprobadas se arman desde la **malla** del estudiante y se rellenan con **CAPP** (usadas → aprobadas) y **CAPP no usadas** (→ reprobadas). |
| 3 | [`03-rendimiento.md`](03-rendimiento.md) | Tarjetas y tablas tardan en cargar. |

El orden importa: el cambio 2 mueve la resolución malla × CAPP desde DAX hacia
Power Query, y esa misma decisión es la mitad del cambio 3.

## Estándar aplicado

Se reutiliza el kit **MODUSS** ya validado en `Encuesta de Servicio` y
`Solicitudes Operacionales` (ver `CONTEXTO_IA_INSTITUCIONAL.md` §3 en el
repositorio `Paneles`).

| Rol | Color |
| --- | --- |
| Fondo | `#FFFFFF` |
| Azul institucional (títulos, valores) | `#112B42` |
| Dorado (acento, borde izquierdo de tarjeta) | `#C6B27F` |
| Dorado texto (etiquetas de apoyo) | `#8A7440` |
| Azul claro (chip sin selección) | `#EAF1FB` |
| Dorado claro (chip con filtro activo) | `#F3E7C4` |
| Bordes | `#D9DEE7` / `#E1E6ED` |
| Texto secundario | `#58616E` |

Tarjeta canónica: fondo blanco, `border:1px solid #D9DEE7`,
`border-left:4px solid #C6B27F`, `border-radius:9px`,
`box-shadow:0 3px 10px rgba(17,43,66,.06)`.

## Convención de nombres en estos documentos

El PBIP de Ficha Curricular no está en este repositorio, así que las
referencias al modelo van entre `«»`. Al aplicar, reemplazar por el nombre real:

| Marcador | Qué es |
| --- | --- |
| `«alumno»` | Tabla maestro con una fila por estudiante-programa (RUT, sede, estatus, facultad, condición). |
| `«malla»` | Plan de estudios: una fila por asignatura del programa/catálogo. |
| `«capp_detalle»` | Requerimientos de detalle CAPP: cursos **usados** para cumplir reglas. |
| `«capp_no_usadas»` | Cursos **no utilizados** por CAPP. |
| `«_Medidas Ficha»` | Tabla dedicada de medidas. Si no existe, crearla. |
