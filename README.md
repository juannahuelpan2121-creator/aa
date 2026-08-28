# Panel Encuesta de Servicio · USS

Proyecto Power BI (**PBIP**) del panel de Encuesta de Servicio de pregrado.
El modelo y las consultas Power Query se conservan tal como venían; el trabajo
está en la capa DAX y en la capa visual.

## Estructura

```
Encuesta de Serivicio.pbip
Encuesta de Serivicio.SemanticModel/    modelo (TMDL)
Encuesta de Serivicio.Report/           reporte (PBIR)
docs/
  medidas-dax.md                        catálogo de medidas, con código y criterio
  plan-interfaz.md                      retícula y plan de ensamblaje visual
  contexto-sesion.md                    traspaso: decisiones, supuestos y pendientes
```

Se abre con **Power BI Desktop → Abrir → `Encuesta de Serivicio.pbip`**. El PBIP
se entrega sin datos importados: hay que configurar las credenciales del DSN
`uss-athena-datalake-prod` y actualizar.

## Qué contiene

- **41 medidas DAX** en la tabla dedicada `_Medidas Encuesta`, organizadas en
  ocho carpetas de visualización, incluidas seis tarjetas KPI en HTML.
- **7 columnas calculadas** sobre `encuesta` que dan eje a los visuales por
  pregunta y categoría.
- **9 páginas** sobre una retícula común de 1280 × 720, con paneles laterales
  de **Filtros**, **Menu** e **Info** accionados por marcador (35 marcadores).
- Tema `encuesta_servicio_uss.json` con la paleta institucional.

El indicador troncal es el **Neto**: `(5+4) - (1+2)` sobre las notas 1 a 5.
Las respuestas 0, 6 y 7 quedan excluidas.

## Pendiente

`segmento_alumno` (Nuevos / Antiguos) se deduce del texto de `nombre_encuesta`,
el único discriminador disponible en el modelo actual. Ver el cierre de
`docs/plan-interfaz.md`.

## Ficha Curricular

`docs/ficha-curricular/` contiene el diseño de las mejoras pedidas para la hoja
**Ficha** del panel Ficha Curricular: corrección de la tarjeta «Ficha
Académica», construcción de aprobadas/reprobadas desde la malla rellenada con
CAPP, y optimización de carga. El PBIP de ese panel no vive en este
repositorio; los documentos usan marcadores `«tabla»` para los nombres del
modelo.
