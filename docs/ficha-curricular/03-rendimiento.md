# 3 · Optimización de carga de tarjetas y tablas

Ordenado por impacto real medido en los otros dos paneles del repositorio. Los
tres primeros puntos explican casi todo el tiempo de espera; el resto son
ajustes finos.

## 3.1 Resolver malla × CAPP fuera de DAX

El costo dominante de la hoja `Ficha` no está en el render sino en construir la
rejilla en tiempo de consulta. Si la tabla se arma con `GENERATE`,
`ADDCOLUMNS`, `NATURALLEFTOUTERJOIN` o `SUMMARIZE` sobre las tablas CAPP en
crudo, ese trabajo se repite **en cada interacción y para cada visual**.

Materializar `malla_estado` (`02-malla-capp.md` §2.3) lo convierte en un
`COUNTROWS` sobre una tabla pequeña. Es el mismo movimiento que en Solicitudes
llevó una carga de 17 millones de filas a 154.730 —una por solicitud—
(`CONTEXTO_IA_INSTITUCIONAL.md` §5.3 y §6.5).

Regla derivada, ya validada institucionalmente: **el detalle largo de CAPP no
se importa al modelo**. Se mantiene como consulta SQL aparte para auditoría, y
al modelo entra únicamente la tabla resuelta.

## 3.2 Una medida HTML por bloque, no por indicador

Cada visual *HTML Content* es una consulta DAX independiente **más** un iframe
que el navegador tiene que crear, aplicar estilos y pintar. Ocho tarjetas son
ocho de cada cosa.

El patrón del repositorio es el contrario: `HTML KPI Resumen`, en Solicitudes,
dibuja **seis tarjetas dentro de un solo visual** con
`grid-template-columns:repeat(6,1fr)`.

Aplicado a `Ficha`:

| Antes | Después |
| --- | --- |
| Tarjeta datos personales + tarjeta datos académicos (2 visuales) | `Ficha Académica HTML`, una rejilla de 2 columnas, **1 visual** |
| 4 tarjetas de avance (aprobadas, reprobadas, pendientes, % avance) | `HTML KPI Ficha`, `grid` de 4 columnas, **1 visual** |
| Chips de filtro sueltos | `Encabezado Ficha`, **1 visual** |

Además: el `<style>` va **una sola vez** al inicio de la medida, y las clases se
reutilizan. Repetir estilos en línea por cada `div` engorda la cadena que DAX
concatena y que el motor transporta.

## 3.3 Cortocircuitar las medidas hasta que haya un estudiante

Sin estudiante seleccionado, la hoja no tiene nada que mostrar, pero los
visuales igual lanzan su consulta contra todo el modelo. Poner la salida rápida
al principio de cada medida cara:

```dax
Matriz Malla Valor =
VAR _rut = SELECTEDVALUE ( «alumno»[rut] )
RETURN
    IF ( ISBLANK ( _rut ), BLANK (), <cálculo real> )
```

`BLANK()` devuelto temprano evita el escaneo completo. Con la guarda al final
—dentro del `IF` de presentación— el cálculo ya se ejecutó y no se ahorra nada.

## 3.4 Reducir lo que entra al modelo

1. **Quitar columnas que ningún visual usa.** En VertiPaq cada columna se
   comprime y se carga por separado; una columna que nadie consulta sigue
   costando memoria y tiempo de actualización. Especial atención al extracto
   CAPP, que trae muchas columnas de auditoría.
2. **Desactivar `Fecha y hora automáticas`** (Opciones → Carga de datos). Genera
   una tabla de fechas oculta por cada columna de fecha del modelo.
3. **`int64` para `periodo`**, no texto. Las relaciones y los filtros sobre
   enteros son sensiblemente más rápidos que sobre cadenas, y `periodo` es la
   columna que más se filtra.
4. **Ordenar el origen por columnas de baja cardinalidad** (`programa`,
   `nivel_malla`, `estado`) antes de importar: mejora la compresión RLE y baja
   el tamaño del modelo.
5. **Eliminar tablas sin consumidores.** Precedente directo: en Solicitudes se
   sacaron del modelo activo `solicitudes_consolidadas` y `dim_tipo_solicitud`
   por duplicar lógica o no tener uso (`CONTEXTO_IA_INSTITUCIONAL.md` §5.4).

## 3.5 Relaciones

- Una sola relación activa, **uno a muchos, dirección única**, desde `«alumno»`
  hacia `malla_estado` por `rut` (o por `rut` + `programa` mediante una columna
  llave concatenada en el origen, nunca con `COMBINEVALUES` calculado en DAX).
- **Sin filtrado bidireccional.** Es causa documentada de resultados vacíos y
  tasas imposibles en estos paneles (§6.8), y además obliga al motor a evaluar
  la propagación en ambos sentidos en cada consulta.
- Las columnas llave deben ser del mismo tipo en ambos lados. Una relación
  texto↔número obliga a conversión implícita en cada evaluación.

## 3.6 Interacciones entre visuales

Cada visual que reacciona a una selección se vuelve a consultar. En una hoja de
ficha individual, casi ninguna interacción cruzada aporta:

- **Formato → Editar interacciones**: dejar las segmentaciones filtrando, y
  poner en **Ninguna** el resto de las combinaciones (que la matriz de malla
  filtre las tarjetas, por ejemplo, no tiene sentido funcional y sí costo).
- Activar **Opciones → Reducción de consultas → Deshabilitar resaltado cruzado**.
- Si hay muchas segmentaciones, agregar el botón **Aplicar** de la reducción de
  consultas: dispara una sola tanda en vez de una por clic.

## 3.7 La matriz

- Subtotales de fila y de columna **apagados**, salvo el subtotal de nivel que
  sí se muestra. Cada subtotal es un grupo de evaluación adicional.
- Iconos `+/-` desactivados si la jerarquía va expandida por defecto.
- Proyectar **solo** las columnas que se muestran. Una matriz con 20 columnas
  transporta 20 columnas aunque el usuario mire 6.
- Formato condicional **por medida** (`[Color Estado]`), no por reglas de rango
  encadenadas: las reglas se evalúan celda a celda.
- Ordenamiento fijo en el visual (`nivel_malla`, `orden_estado`,
  `cod_asignatura`); dejar que el usuario reordene por una columna calculada
  fuerza a recalcularla.

## 3.8 Verificación

Medir antes y después, no estimar:

1. **Analizador de rendimiento** (Vista → Analizador de rendimiento) → *Iniciar
   grabación* → *Actualizar objetos visuales*. Anotar, por visual: `Consulta
   DAX`, `Presentación visual` y `Otros`.
2. Objetivo razonable para esta hoja: ningún visual sobre **300 ms** de consulta
   DAX con un estudiante seleccionado.
3. Si un visual sigue alto, copiar su consulta desde el analizador y ejecutarla
   en **DAX Studio** con *Server Timings* para separar tiempo de motor de
   fórmulas (FE) de tiempo de motor de almacenamiento (SE). FE alto casi siempre
   señala iteración fila a fila que debería estar resuelta en el origen —
   volver a §3.1.
4. Cerrar y reabrir el PBIP antes de dar por buena la medición: el motor cachea
   resultados dentro de la sesión y la segunda pasada siempre parece mejor.

## 3.9 Antes de publicar

Lista mínima, alineada con §8 del contexto institucional:

- [ ] `filas = pares` en el control de `malla_estado` (§2.3).
- [ ] Un estudiante con asignaturas reprobadas muestra `REPROBADA`, y el mismo
      ramo aprobado después aparece como `APROBADA`.
- [ ] Un estudiante nuevo, sin cursos, muestra la malla completa en
      `PENDIENTE`.
- [ ] La tarjeta aparece al seleccionar Nivel + Programa, y también al
      seleccionar solo Estudiante cuando este tiene un único programa.
- [ ] `% Avance` sobre créditos coincide con el `Total Créditos` del informe
      CAPP para un caso de prueba.
- [ ] Archivos en UTF-8: sin `InscripciÃ³n` ni similares (§6.6).
- [ ] Analizador de rendimiento ejecutado tras reabrir el PBIP.
