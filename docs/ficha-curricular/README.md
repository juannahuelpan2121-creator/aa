# Ficha Curricular · hoja **Ficha**

Trabajo acotado **exclusivamente a la hoja `Ficha`** del panel Ficha Curricular.
Tres cambios, en este orden de dependencia:

| # | Documento | Problema que resuelve |
| --- | --- | --- |
| 1 | [`01-tarjeta-ficha-academica.md`](01-tarjeta-ficha-academica.md) | La tarjeta queda en el mensaje «Seleccione un Nivel Académico y un Programa» aun con Nivel y Programa elegidos. Además no tiene color institucional. |
| 2 | [`02-malla-capp.md`](02-malla-capp.md) | Aprobadas y reprobadas se arman desde la **malla** del estudiante y se rellenan con **CAPP** (usadas → aprobadas) y **CAPP no usadas** (→ reprobadas). |
| 3 | [`03-rendimiento.md`](03-rendimiento.md) | Tarjetas y tablas tardan en cargar. |

Para **ejecutar** el trabajo hay un documento aparte: [`INSTRUCCIONES-CLAUDE-CODE.md`](INSTRUCCIONES-CLAUDE-CODE.md),
la lista de actividades lista para entregar a una sesión de Claude Code con
acceso a la carpeta del proyecto.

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

## Dónde se aplica cada cambio

Un PBIP son tres piezas y ninguno de los tres cambios vive en una sola:

```
Ficha Curricular/
├── Ficha Curricular.pbip              apunta a las otras dos
├── Ficha Curricular.SemanticModel/    modelo: tablas, medidas, relaciones (TMDL)
└── Ficha Curricular.Report/           visuales: páginas, tema, marcadores (PBIR)
```

| Cambio | En `.SemanticModel` | En `.Report` |
| --- | --- | --- |
| 1 · Tarjeta | `tables/«_Medidas Ficha».tmdl` → `Ficha Académica HTML`, `Encabezado Ficha`, `_diag Ficha` | `pages/«ficha»/visuals/«tarjeta»/visual.json` → el HTML Content y la fusión de las dos tarjetas en una |
| 2 · Malla + CAPP | `expressions.tmdl` (consultas M), `tables/malla_estado.tmdl` (tabla nueva), `relationships.tmdl` (`«alumno»` → `malla_estado`), medidas de avance | `visuals/«matriz»/visual.json` → proyecciones, formato condicional con `[Color Estado]`, subtotales, orden |
| 3 · Rendimiento | `model.tmdl` (fecha/hora automática), `tables/*.tmdl` (columnas fuera, tipos, `isHidden`), `relationships.tmdl` (sacar bidireccional) | `page.json` (interacciones entre visuales), `visual.json` de matriz y tarjetas |

El cambio 2 es el más repartido: `malla_estado` todavía no existe, así que hay
que crearla en el modelo **y** reapuntar la matriz en el reporte.

Al verificar que el proyecto viajó completo:

- `.Report/definition.pbir` apunta al `.SemanticModel` por ruta relativa; si
  falta una de las dos carpetas, el proyecto no abre.
- `.Report/StaticResources/RegisteredResources/` trae el tema y el logo USS. De
  ahí salen los colores institucionales.
- `.pbi/` (`localSettings.json`, `cache.abf`) queda fuera por `.gitignore`, y
  está bien: es estado local de la máquina.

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
