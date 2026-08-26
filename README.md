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
  viabilidad-demo-efectividad-comercial.md   análisis del demo de admisión y matrícula
  presentacion-admision-2027.html            landing de pitch para la Vicerrectoría de Admisión
  revision-admision-2027.html                hoja de revisión interna previa a esa presentación
tools/
  build-revision.mjs                         genera la hoja de revisión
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
