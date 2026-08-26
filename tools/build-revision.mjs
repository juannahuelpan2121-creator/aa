/* Genera docs/revision-admision-2027.html
 *
 * La pagina se publica a si misma: cuando un revisor guarda, el navegador
 * vuelve a llamar a DOC() con el estado nuevo y publica el documento
 * completo. Por eso el HTML servido y el que produce el navegador salen de
 * las mismas funciones, serializadas con toString(). No se serializa el DOM.
 *
 * OJO: regenerar y volver a publicar este archivo REEMPLAZA las marcas que
 * los revisores hayan dejado. Para conservarlas hay que leer el estado de la
 * version publicada y pasarlo en ESTADO antes de reconstruir.
 */
import { writeFileSync } from "node:fs";

const URL_PRESENTACION = "https://claude.ai/code/artifact/ada79b59-ffb4-4fde-86be-e01bf8978f2a";

/* ------------------------------------------------------------------ CSS */
const CSS = `
:root{
  color-scheme:light;
  --ground:#F1F4F7; --surface:#FFFFFF; --surface-2:#E8EDF1; --raise:#FAFBFC;
  --ink:#1B2733; --ink-2:#455663; --ink-3:#72848F;
  --line:#DCE2E7; --line-2:#C2CCD4;
  --brand:#3E5266; --brand-ink:#FFFFFF;
  --ok:#2F6247; --ok-bg:#E1EDE7; --ok-line:#9DC4B2;
  --fix:#94571C; --fix-bg:#F7EBDB; --fix-line:#DDB683;
  --na:#65757F; --na-bg:#E6EAEE; --na-line:#BCC5CC;
  --pend:#8593A0; --pend-bg:#EDF0F3;
  --warn-bg:#FBF0E4; --warn-line:#E0BE8E; --warn-ink:#7E5316;
  --sans:"Archivo","Helvetica Neue",Arial,sans-serif;
  --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){
  color-scheme:dark;
  --ground:#141C23; --surface:#1B242C; --surface-2:#222D36; --raise:#202A33;
  --ink:#E9EFF3; --ink-2:#B4C2CC; --ink-3:#8595A2;
  --line:#2C3841; --line-2:#3C4A55;
  --brand:#8FA8BF; --brand-ink:#111A21;
  --ok:#84C3A2; --ok-bg:#1D3129; --ok-line:#38624E;
  --fix:#E0A868; --fix-bg:#33281A; --fix-line:#6A5230;
  --na:#93A2AD; --na-bg:#252F38; --na-line:#3E4C57;
  --pend:#7B8B97; --pend-bg:#222C34;
  --warn-bg:#33281A; --warn-line:#6A5230; --warn-ink:#E0A868;
}}
:root[data-theme="dark"]{
  color-scheme:dark;
  --ground:#141C23; --surface:#1B242C; --surface-2:#222D36; --raise:#202A33;
  --ink:#E9EFF3; --ink-2:#B4C2CC; --ink-3:#8595A2;
  --line:#2C3841; --line-2:#3C4A55;
  --brand:#8FA8BF; --brand-ink:#111A21;
  --ok:#84C3A2; --ok-bg:#1D3129; --ok-line:#38624E;
  --fix:#E0A868; --fix-bg:#33281A; --fix-line:#6A5230;
  --na:#93A2AD; --na-bg:#252F38; --na-line:#3E4C57;
  --pend:#7B8B97; --pend-bg:#222C34;
  --warn-bg:#33281A; --warn-line:#6A5230; --warn-ink:#E0A868;
}
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
body{background:var(--ground);color:var(--ink);font-family:var(--sans);font-size:15.5px;line-height:1.55;-webkit-font-smoothing:antialiased}
.wrap{max-width:940px;margin:0 auto;padding:0 26px 90px}
@media(max-width:600px){.wrap{padding:0 15px 60px}}

/* barra superior */
.bar{position:sticky;top:0;z-index:40;background:var(--surface);border-bottom:1px solid var(--line)}
.barIn{max-width:940px;margin:0 auto;padding:11px 26px;display:flex;gap:14px;align-items:center;flex-wrap:wrap}
@media(max-width:600px){.bar{position:static}.barIn{padding:10px 15px;gap:9px}.barName{font-size:13.5px}.who{width:100%;order:5}}
.barName{font-weight:600;font-stretch:112%;font-size:14.5px;letter-spacing:-.01em;white-space:nowrap}
.barTag{font-family:var(--mono);font-size:10px;letter-spacing:.1em;text-transform:uppercase;color:var(--warn-ink);background:var(--warn-bg);border:1px solid var(--warn-line);border-radius:2px;padding:3px 7px;white-space:nowrap}
.barSp{flex:1}
.who{font-family:var(--mono);font-size:12px;padding:6px 9px;border:1px solid var(--line-2);border-radius:3px;background:var(--raise);color:var(--ink);width:150px}
.who::placeholder{color:var(--ink-3)}
button{font-family:var(--sans);font-size:13px;font-weight:500;cursor:pointer;border-radius:3px;border:1px solid var(--line-2);background:var(--raise);color:var(--ink-2);padding:7px 12px}
button:hover{border-color:var(--ink-3);color:var(--ink)}
button.primary{background:var(--brand);color:var(--brand-ink);border-color:var(--brand);font-weight:600}
button.primary:hover{filter:brightness(1.08)}
button:disabled{opacity:.45;cursor:default}
button:disabled:hover{border-color:var(--line-2);color:var(--ink-2);filter:none}

/* encabezado */
header.head{padding:44px 0 30px}
.eyebrow{font-family:var(--mono);font-size:10.5px;letter-spacing:.15em;text-transform:uppercase;color:var(--ink-3)}
h1{font-stretch:118%;font-weight:600;font-size:clamp(1.85rem,4.4vw,2.7rem);line-height:1.08;letter-spacing:-.018em;margin-top:13px;text-wrap:balance}
.stand{margin-top:16px;max-width:62ch;color:var(--ink-2);font-size:1.02rem}
.links{margin-top:22px;display:flex;gap:10px;flex-wrap:wrap}
.links a{display:inline-flex;align-items:center;gap:8px;font-family:var(--mono);font-size:12px;letter-spacing:.03em;text-decoration:none;color:var(--ink);border:1px solid var(--line-2);background:var(--surface);border-radius:3px;padding:8px 12px}
.links a:hover{border-color:var(--brand);color:var(--brand)}

/* avance */
.prog{margin-top:30px;background:var(--surface);border:1px solid var(--line);border-radius:4px;padding:19px 20px 20px}
.progTop{display:flex;justify-content:space-between;align-items:baseline;gap:14px;flex-wrap:wrap}
.progTop b{font-stretch:112%;font-weight:600;font-size:1.02rem}
.progTop span{font-family:var(--mono);font-size:11.5px;color:var(--ink-3)}
.meter{margin-top:14px;height:9px;border-radius:2px;overflow:hidden;display:flex;background:var(--pend-bg);gap:2px}
.meter i{display:block;height:100%}
.meter i.ok{background:var(--ok)}
.meter i.fix{background:var(--fix)}
.meter i.na{background:var(--na-line)}
.keys{margin-top:13px;display:flex;gap:18px;flex-wrap:wrap;font-family:var(--mono);font-size:11.5px;color:var(--ink-2)}
.keys span{display:inline-flex;align-items:center;gap:7px}
.keys i{width:9px;height:9px;border-radius:2px;display:block}

/* bloques de texto */
section{padding-top:44px}
h2{font-stretch:114%;font-weight:600;font-size:1.35rem;letter-spacing:-.012em;line-height:1.2}
.sub{margin-top:9px;color:var(--ink-2);max-width:64ch;font-size:14.5px}
.outline{margin-top:20px;border:1px solid var(--line);border-radius:4px;overflow:hidden;background:var(--line);display:grid;gap:1px}
.outline div{background:var(--surface);padding:13px 16px;display:grid;grid-template-columns:26px 1fr;gap:12px;align-items:baseline}
.outline b{font-family:var(--mono);font-size:11px;color:var(--ink-3);font-weight:400}
.outline p{font-size:14.5px;color:var(--ink-2)}
.outline p em{font-style:normal;color:var(--ink);font-weight:600}
.steps{margin-top:20px;display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:12px}
.steps div{background:var(--surface);border:1px solid var(--line);border-radius:4px;padding:17px 18px}
.steps dt{font-family:var(--mono);font-size:10.5px;letter-spacing:.11em;text-transform:uppercase;color:var(--ink-3)}
.steps p{margin-top:8px;font-size:14px;color:var(--ink-2);line-height:1.5}

/* grupos y puntos */
.grp{padding-top:40px}
.grpHead{display:flex;align-items:baseline;gap:12px;padding-bottom:12px;border-bottom:1px solid var(--line-2)}
.grpHead b{font-family:var(--mono);font-size:11px;color:var(--brand);letter-spacing:.1em}
.grpHead h3{font-stretch:112%;font-weight:600;font-size:1.12rem;letter-spacing:-.01em}
.grpHead small{margin-left:auto;font-family:var(--mono);font-size:11px;color:var(--ink-3);white-space:nowrap}
.pts{display:flex;flex-direction:column;gap:11px;margin-top:14px}
.pt{background:var(--surface);border:1px solid var(--line);border-left:3px solid var(--pend);border-radius:4px;padding:17px 18px 18px}
.pt[data-e="ok"]{border-left-color:var(--ok)}
.pt[data-e="fix"]{border-left-color:var(--fix)}
.pt[data-e="na"]{border-left-color:var(--na-line)}
.ptTop{display:flex;gap:12px;align-items:baseline;flex-wrap:wrap}
.ptId{font-family:var(--mono);font-size:11px;color:var(--ink-3);padding-top:2px}
.ptTitle{font-weight:600;font-size:1rem;line-height:1.32;flex:1;min-width:200px;letter-spacing:-.005em}
.chip{font-family:var(--mono);font-size:10px;letter-spacing:.08em;text-transform:uppercase;padding:3px 7px;border-radius:2px;white-space:nowrap;border:1px solid transparent}
.chip.pend{background:var(--pend-bg);color:var(--pend);border-color:var(--line)}
.chip.ok{background:var(--ok-bg);color:var(--ok);border-color:var(--ok-line)}
.chip.fix{background:var(--fix-bg);color:var(--fix);border-color:var(--fix-line)}
.chip.na{background:var(--na-bg);color:var(--na);border-color:var(--na-line)}
.ptWhy{margin-top:9px;font-size:14px;color:var(--ink-2);line-height:1.5;max-width:70ch}
.ptWho{margin-top:9px;font-family:var(--mono);font-size:11px;color:var(--ink-3)}
.ptWho b{color:var(--ink-2);font-weight:500}
.acts{margin-top:14px;display:flex;gap:7px;flex-wrap:wrap;align-items:center}
.acts button{font-family:var(--mono);font-size:11px;letter-spacing:.05em;text-transform:uppercase;padding:6px 11px}
.acts button[aria-pressed="true"][data-v="ok"]{background:var(--ok-bg);color:var(--ok);border-color:var(--ok-line);font-weight:600}
.acts button[aria-pressed="true"][data-v="fix"]{background:var(--fix-bg);color:var(--fix);border-color:var(--fix-line);font-weight:600}
.acts button[aria-pressed="true"][data-v="na"]{background:var(--na-bg);color:var(--na);border-color:var(--na-line);font-weight:600}
textarea{width:100%;margin-top:11px;min-height:62px;resize:vertical;font-family:var(--sans);font-size:14px;line-height:1.5;color:var(--ink);background:var(--raise);border:1px solid var(--line-2);border-radius:3px;padding:10px 11px}
textarea::placeholder{color:var(--ink-3)}
textarea:disabled{opacity:.6}
.sig{margin-top:9px;font-family:var(--mono);font-size:11px;color:var(--ink-3)}
.sig b{color:var(--ink-2);font-weight:500}
.dirty{box-shadow:inset 3px 0 0 0 var(--brand)}

/* aviso */
.note{margin-top:26px;border:1px solid var(--warn-line);background:var(--warn-bg);border-radius:4px;padding:16px 18px}
.note b{color:var(--warn-ink);font-stretch:110%}
.note p{margin-top:7px;font-size:14px;color:var(--ink-2);line-height:1.55;max-width:70ch}
.ro{display:none;margin-top:26px;border:1px solid var(--line-2);background:var(--surface-2);border-radius:4px;padding:16px 18px}
.ro b{font-stretch:110%}
.ro p{margin-top:7px;font-size:14px;color:var(--ink-2);max-width:66ch}
body[data-ro="1"] .ro{display:block}
body[data-ro="1"] .barSaveWrap{display:none}

footer{margin-top:60px;padding-top:22px;border-top:1px solid var(--line);font-family:var(--mono);font-size:11px;line-height:1.75;color:var(--ink-3)}
footer b{color:var(--ink-2);font-weight:500}
.toast{position:fixed;left:50%;bottom:26px;transform:translateX(-50%) translateY(10px);background:var(--ink);color:var(--ground);font-family:var(--mono);font-size:12px;padding:10px 16px;border-radius:3px;opacity:0;transition:opacity .18s,transform .18s;pointer-events:none;z-index:60}
.toast.on{opacity:1;transform:translateX(-50%) translateY(0)}
:focus-visible{outline:2px solid var(--brand);outline-offset:2px}
@media (prefers-reduced-motion:reduce){*{transition:none!important}}
`;

/* -------------------------------------------------------------- CONTENIDO */
const CONTENIDO = {
  url: URL_PRESENTACION,
  esquema: [
    ["1", "<em>En enero se decide el año.</em> Curva diaria de matrícula contra el año anterior, marcada en el día 4."],
    ["2", "<em>Tres preguntas que no llegan a tiempo:</em> cómo vamos, es nuestro o del mercado, qué pasó después."],
    ["3", "<em>Qué es:</em> panel del ciclo de admisión, solo pregrado, en sus tres vías de ingreso."],
    ["4", "<em>Cinco cosas que hoy no existen:</em> cifra única, alerta temprana, mercado, embudo por vía, retención."],
    ["5", "<em>Un resultado no se lee solo:</em> variación por sede contra el mercado regional comparable."],
    ["6", "<em>La mitad ya está construida:</em> lo que da el data lake y los cuatro insumos que se piden."],
    ["7", "<em>Quién es dueño de qué:</em> la VRA dueña, Calidad custodia definiciones, nadie se entera ahí de su número."],
    ["8", "<em>El calendario manda:</em> noviembre como punto de no retorno, enero como prueba de valor."],
    ["9", "<em>El pedido:</em> cuatro insumos, un piloto acotado y una fecha en la primera semana de noviembre."]
  ],
  grupos: [
    { id: "A", titulo: "Cifras y fuentes", nota: "Hoy toda cifra de la presentación es inventada y está rotulada como ilustrativa.", puntos: [
      { id:"A1", t:"Reemplazar la curva del hero por el ciclo 2026 real", q:"Calidad",
        w:"Es el dato que abre la reunión. Con cifras reales el pitch cambia de categoría: deja de pedir un acto de fe y pasa a mostrar algo que ya funciona. Requiere la fecha de matrícula, no solo el año." },
      { id:"A2", t:"Confirmar el volumen de matrícula nueva de pregrado y su corte", q:"Calidad · Admisión",
        w:"La presentación usa un orden de magnitud cercano a 9.700. Si el número real es otro, cualquier asistente lo va a notar en el primer minuto y se pierde credibilidad." },
      { id:"A3", t:"Confirmar cuántos días dura realmente el proceso de matrícula", q:"Admisión",
        w:"El gráfico y las tres cifras del hero asumen doce días de proceso y una lectura al día 4. Si el proceso real es más corto o más largo, cambia el argumento del margen para reaccionar." },
      { id:"A4", t:"Descargar el benchmark SIES y cruzarlo por sede y área", q:"Calidad",
        w:"Es el argumento más fuerte de la propuesta y no depende de nadie: son datos públicos. Hay que verificar que el cruce por región y grupo de áreas efectivamente se pueda construir con lo publicado." },
      { id:"A5", t:"Decidir si se muestran cifras reales de 2026 o solo la estructura", q:"Dirección de Calidad",
        w:"Mostrar resultados reales de sedes o carreras sin haberlos validado antes con el área responsable rompe la regla que la misma presentación propone. Puede convenir llevar reales a nivel institucional e ilustrativos a nivel carrera." }
    ]},
    { id: "B", titulo: "Definiciones", nota: "Sin esto acordado, el panel produce cifras que nadie reconoce como propias.", puntos: [
      { id:"B1", t:"Matrícula nueva: ¿qué entra y qué no?", q:"Calidad · Admisión",
        w:"¿Primer año primera vez, o incluye traslados, continuidad de estudios y cambios de carrera? La definición tiene que reconciliar con el reporte oficial, o el panel va a competir con él en vez de alimentarlo." },
      { id:"B2", t:"Matrícula efectiva: corte oficial y tratamiento del retracto", q:"Admisión · Calidad",
        w:"La presentación distingue matrícula bruta de efectiva y propone el retracto como etapa de pérdida. Hay que fijar qué corte se usa y cómo se registran anulaciones para que la resta sea auditable." },
      { id:"B3", t:"Nombres oficiales de las vías de ingreso de pregrado", q:"Admisión",
        w:"La presentación nombra tres: regular vía PAES, admisión especial y continuidad de estudios. Si la nomenclatura institucional es distinta, hay que corregirla antes de la reunión." },
      { id:"B4", t:"Unidad de análisis y llave de homologación", q:"Calidad · TI / Datos",
        w:"Carrera × sede × jornada es la unidad propuesta. Falta confirmar que existe una llave estable entre el código de Banner, el del SIES y el del CRM. Sin eso ningún cruce se sostiene." }
    ]},
    { id: "C", titulo: "Calendario", nota: "El roadmap de la presentación está colgado de fechas que hay que verificar.", puntos: [
      { id:"C1", t:"Fechas reales del proceso de admisión 2027", q:"Admisión",
        w:"PAES, publicación de resultados, postulación, selección, matrícula y retracto. Todo el argumento del punto de no retorno depende de que estas fechas sean las correctas." },
      { id:"C2", t:"¿Noviembre es efectivamente el punto de no retorno?", q:"Calidad · Admisión",
        w:"Es la afirmación más comprometedora de la presentación y la que fuerza la decisión. Si el panel se puede instrumentar en diciembre sin perder el ciclo, hay que decirlo así y no exagerar." },
      { id:"C3", t:"Disponibilidad del equipo en enero", q:"Dirección de Calidad",
        w:"Operar un tablero diario durante las dos semanas de matrícula tiene un costo de horas concreto. Comprometerlo sin haberlo conversado internamente es la forma más rápida de incumplir." }
    ]},
    { id: "D", titulo: "Los cuatro insumos que se piden", nota: "Pedir algo que no existe en el formato que se pide deja mal parada la propuesta.", puntos: [
      { id:"D1", t:"¿Existen metas formalizadas por carrera y sede?", q:"Admisión",
        w:"La presentación muestra semáforos de cumplimiento. Si las metas solo están definidas a nivel institucional o de facultad, hay que ajustar el alcance y decirlo antes, no descubrirlo después." },
      { id:"D2", t:"¿El CRM exporta contactos con fecha y origen?", q:"Admisión · TI / Datos",
        w:"Sin fecha no hay curva de leads; sin origen no hay análisis por canal. Conviene ver una exportación de muestra antes de comprometer el módulo de embudo." },
      { id:"D3", t:"¿Marketing lleva la inversión desagregada por canal y campaña?", q:"Marketing",
        w:"Si la inversión solo existe consolidada por mes, el costo por lead calificado no se puede calcular y hay que sacar ese indicador de la presentación." },
      { id:"D4", t:"¿Vacantes, puntaje de corte y lista de espera están en una sola fuente?", q:"Admisión · Dirección Académica",
        w:"Es lo que hace interpretable el cumplimiento de meta. Si están repartidos entre planillas de distintas unidades, el esfuerzo de levantamiento es mayor que el declarado." }
    ]},
    { id: "E", titulo: "Gobernanza y riesgos", nota: "Aquí se juega que la propuesta no se lea como una auditoría.", puntos: [
      { id:"E1", t:"¿La gobernanza propuesta es aceptable para Admisión y Marketing?", q:"Admisión · Marketing",
        w:"La VRA como dueña del tablero y Calidad como custodia de definiciones. Si a alguna de las áreas no le acomoda, es mejor saberlo en una bilateral que en la reunión con la Vicerrectoría." },
      { id:"E2", t:"¿Admisión ya tiene un reporte equivalente?", q:"Admisión",
        w:"Es el riesgo más serio de todos: aparecer construyendo lo que otra unidad ya construyó. Hay que preguntarlo explícitamente y, si existe, reposicionar el panel como consumidor de ese reporte." },
      { id:"E3", t:"Datos personales: unidad responsable y vigencia de la Ley 21.719", q:"Calidad · unidad de datos personales",
        w:"Los contactos del CRM son datos personales y buena parte corresponde a personas de 17 y 18 años. Hay que confirmar la fecha de entrada en vigencia y quién es la contraparte institucional." },
      { id:"E4", t:"¿El nombre «Torre de Control» funciona en la cultura institucional?", q:"Dirección de Calidad",
        w:"Se eligió por sobre «Monitor de Efectividad Comercial» para evitar la lectura fiscalizadora. Si igual suena a control, «Panel de Ciclo de Admisión» es la alternativa neutra." }
    ]},
    { id: "F", titulo: "La reunión", nota: "La presentación pide una decisión concreta. Falta definir quién la pide y a quién.", puntos: [
      { id:"F1", t:"¿Se hicieron las bilaterales con Admisión y Marketing?", q:"Dirección de Calidad",
        w:"La reunión con la Vicerrectoría debería ser la segunda conversación, no la primera. Llegar en frío convierte la propuesta en una intervención sobre el área de otro." },
      { id:"F2", t:"¿Quién copresenta?", q:"Dirección de Calidad · Admisión",
        w:"Si la Dirección de Admisión copresenta, la propuesta llega como algo ya conversado. Si Calidad va sola, llega como una evaluación externa." },
      { id:"F3", t:"¿El piloto es una sede o la vía de continuidad de estudios?", q:"Dirección de Calidad",
        w:"Hay que llegar con la recomendación tomada, no abrir la pregunta en la mesa. Continuidad de estudios permite probar el embudo completo; una sede permite probar el contexto de mercado." },
      { id:"F4", t:"¿Quién es la contraparte formal en la Vicerrectoría?", q:"Vicerrectoría de Admisión",
        w:"La decisión que se pide incluye nombrar una contraparte. Sin nombre y sin fecha, el compromiso se diluye en la semana siguiente." }
    ]}
  ]
};

/* ----------------------------------------------------------------- ESTADO */
const ESTADO = { v: 1, actualizado: null, puntos: {} };
for (const g of CONTENIDO.grupos)
  for (const p of g.puntos)
    ESTADO.puntos[p.id] = { e: "pend", nota: "", quien: "", cuando: "" };

/* --------------------------------------------------- funciones compartidas */
function ESC(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;")
    .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function RENDER(C, E) {
  var ROT = { pend: "Pendiente", ok: "Confirmado", fix: "Corregir", na: "No aplica" };
  var ids = [], g, p, i, j;
  for (i = 0; i < C.grupos.length; i++)
    for (j = 0; j < C.grupos[i].puntos.length; j++) ids.push(C.grupos[i].puntos[j].id);
  var n = { pend: 0, ok: 0, fix: 0, na: 0 };
  for (i = 0; i < ids.length; i++) n[(E.puntos[ids[i]] || { e: "pend" }).e]++;
  var total = ids.length, resueltos = n.ok + n.fix + n.na;
  var pct = function (k) { return total ? (n[k] / total * 100).toFixed(2) + "%" : "0%"; };

  var h = "";
  h += '<div class="bar"><div class="barIn">'
    + '<span class="barName">Revisión previa · Admisión 2027</span>'
    + '<span class="barTag">No enviar a Admisión</span>'
    + '<span class="barSp"></span>'
    + '<input class="who" id="quien" placeholder="Tu nombre o iniciales" aria-label="Tu nombre o iniciales">'
    + '<button id="copiar">Copiar resumen</button>'
    + '<span class="barSaveWrap"><button class="primary" id="guardar" disabled>Guardar</button></span>'
    + '</div></div>';

  h += '<div class="wrap">';
  h += '<header class="head">'
    + '<div class="eyebrow">Dirección de Calidad y Análisis Institucional · Documento de trabajo</div>'
    + '<h1>Qué hay que cerrar antes de ir a Admisión</h1>'
    + '<p class="stand">Esta es la lista de lo que falta confirmar para que la presentación del piloto se sostenga frente a la Vicerrectoría. '
    + 'Marca cada punto y deja tu observación: lo que escribas queda guardado en la página y lo ven todos los que tengan el enlace.</p>'
    + '<div class="links"><a href="' + ESC(C.url) + '" target="_blank" rel="noopener">Ver la presentación ↗</a></div>'
    + '</header>';

  h += '<div class="prog">'
    + '<div class="progTop"><b>' + resueltos + ' de ' + total + ' puntos resueltos</b>'
    + '<span>' + (E.actualizado ? "Última edición: " + ESC(E.actualizado) : "Sin ediciones todavía") + '</span></div>'
    + '<div class="meter" role="img" aria-label="' + n.ok + ' confirmados, ' + n.fix + ' por corregir, ' + n.na + ' no aplican, ' + n.pend + ' pendientes">'
    + '<i class="ok" style="width:' + pct("ok") + '"></i>'
    + '<i class="fix" style="width:' + pct("fix") + '"></i>'
    + '<i class="na" style="width:' + pct("na") + '"></i></div>'
    + '<div class="keys">'
    + '<span><i style="background:var(--ok)"></i> Confirmado ' + n.ok + '</span>'
    + '<span><i style="background:var(--fix)"></i> Corregir ' + n.fix + '</span>'
    + '<span><i style="background:var(--na-line)"></i> No aplica ' + n.na + '</span>'
    + '<span><i style="background:var(--pend-bg);border:1px solid var(--line-2)"></i> Pendiente ' + n.pend + '</span>'
    + '</div></div>';

  h += '<div class="note"><b>Todas las cifras de la presentación son inventadas.</b>'
    + '<p>Están rotuladas como ilustrativas en cada gráfico y en el pie de página, y existen solo para mostrar las vistas. '
    + 'Ningún número de esa página debe citarse ni sobrevivir a esta revisión sin reemplazo.</p></div>';

  h += '<div class="ro"><b>Estás viendo esta página en modo lectura.</b>'
    + '<p>Puedes revisar y copiar el resumen, pero tus marcas no se van a guardar. '
    + 'Pide acceso de edición a quien te compartió el enlace.</p></div>';

  h += '<section><h2>Lo que se va a presentar</h2>'
    + '<p class="sub">Nueve bloques. Cada punto de esta revisión afecta a uno o más de ellos.</p>'
    + '<div class="outline">';
  for (i = 0; i < C.esquema.length; i++)
    h += '<div><b>' + C.esquema[i][0] + '</b><p>' + C.esquema[i][1] + '</p></div>';
  h += '</div></section>';

  h += '<section><h2>Cómo revisar</h2><div class="steps">'
    + '<div><dt>Uno</dt><p>Escribe tu nombre arriba antes de marcar, para que cada observación quede atribuida.</p></div>'
    + '<div><dt>Dos</dt><p>Marca cada punto como confirmado, por corregir o no aplica, y escribe la corrección concreta si corresponde.</p></div>'
    + '<div><dt>Tres</dt><p>Guarda al terminar. Si alguien guardó mientras revisabas, la página se recarga con su versión y tus cambios vuelven a quedar sin guardar.</p></div>'
    + '</div></section>';

  for (i = 0; i < C.grupos.length; i++) {
    g = C.grupos[i];
    var gr = { pend: 0, ok: 0, fix: 0, na: 0 };
    for (j = 0; j < g.puntos.length; j++) gr[(E.puntos[g.puntos[j].id] || { e: "pend" }).e]++;
    h += '<div class="grp"><div class="grpHead"><b>' + g.id + '</b><h3>' + ESC(g.titulo) + '</h3>'
      + '<small>' + (g.puntos.length - gr.pend) + '/' + g.puntos.length + '</small></div>'
      + '<p class="sub">' + ESC(g.nota) + '</p><div class="pts">';
    for (j = 0; j < g.puntos.length; j++) {
      p = g.puntos[j];
      var s = E.puntos[p.id] || { e: "pend", nota: "", quien: "", cuando: "" };
      h += '<article class="pt" data-e="' + s.e + '" data-id="' + p.id + '">'
        + '<div class="ptTop"><span class="ptId">' + p.id + '</span>'
        + '<span class="ptTitle">' + ESC(p.t) + '</span>'
        + '<span class="chip ' + s.e + '">' + ROT[s.e] + '</span></div>'
        + '<p class="ptWhy">' + ESC(p.w) + '</p>'
        + '<p class="ptWho">Le corresponde a <b>' + ESC(p.q) + '</b></p>'
        + '<div class="acts">'
        + '<button data-v="ok" aria-pressed="' + (s.e === "ok") + '">Confirmado</button>'
        + '<button data-v="fix" aria-pressed="' + (s.e === "fix") + '">Corregir</button>'
        + '<button data-v="na" aria-pressed="' + (s.e === "na") + '">No aplica</button>'
        + '</div>'
        + '<textarea placeholder="Observación, corrección concreta o dato que falta" aria-label="Observación sobre ' + ESC(p.t) + '">' + ESC(s.nota) + '</textarea>'
        + '<p class="sig">' + (s.quien ? 'Marcado por <b>' + ESC(s.quien) + '</b>' + (s.cuando ? ' · ' + ESC(s.cuando) : '') : 'Sin marcar') + '</p>'
        + '</article>';
    }
    h += '</div></div>';
  }

  h += '<footer><b>Documento interno de la Dirección de Calidad y Análisis Institucional.</b><br>'
    + 'Acompaña a la presentación del piloto de admisión 2027, acotado a pregrado. '
    + 'Las observaciones se guardan en esta misma página cuando alguien pulsa Guardar.</footer>';
  h += '</div><div class="toast" id="toast"></div>';
  return h;
}

function BOOT() {
  var pend = {}, ro = false, api = null;
  var app = document.getElementById("app");
  var quien = document.getElementById("quien");
  var btnGuardar = document.getElementById("guardar");
  var btnCopiar = document.getElementById("copiar");
  var toastEl = document.getElementById("toast");
  var ROT = { pend: "Pendiente", ok: "Confirmado", fix: "Corregir", na: "No aplica" };

  function toast(t) {
    toastEl.textContent = t; toastEl.classList.add("on");
    clearTimeout(toastEl._t); toastEl._t = setTimeout(function () { toastEl.classList.remove("on"); }, 2600);
  }
  function nombre() { return (quien.value || "").trim(); }
  function stamp() {
    var d = new Date();
    return d.toLocaleDateString("es-CL") + " " + d.toLocaleTimeString("es-CL", { hour: "2-digit", minute: "2-digit" });
  }
  function count() { return Object.keys(pend).length; }
  function refreshSave() {
    var n = count();
    btnGuardar.disabled = ro || n === 0;
    btnGuardar.textContent = n ? "Guardar (" + n + ")" : "Guardar";
  }
  function touch(id) {
    var base = ESTADO.puntos[id] || { e: "pend", nota: "", quien: "", cuando: "" };
    if (!pend[id]) pend[id] = { e: base.e, nota: base.nota, quien: base.quien, cuando: base.cuando };
    return pend[id];
  }
  function cur(id) { return pend[id] || ESTADO.puntos[id] || { e: "pend", nota: "" }; }

  try { var g = localStorage.getItem("rev.quien"); if (g) quien.value = g; } catch (e) {}
  quien.addEventListener("input", function () {
    try { localStorage.setItem("rev.quien", quien.value); } catch (e) {}
  });

  try {
    var st = sessionStorage.getItem("rev.pend");
    if (st) {
      var rec = JSON.parse(st);
      sessionStorage.removeItem("rev.pend");
      var hay = false;
      for (var k in rec) {
        var live = ESTADO.puntos[k] || {};
        if (live.e !== rec[k].e || live.nota !== rec[k].nota) { pend[k] = rec[k]; hay = true; }
      }
      if (hay) toast("Alguien guardó primero. Tus cambios siguen sin guardar.");
    }
  } catch (e) {}

  app.addEventListener("click", function (ev) {
    var b = ev.target.closest ? ev.target.closest(".acts button") : null;
    if (!b || ro) return;
    var art = b.closest(".pt"), id = art.getAttribute("data-id");
    var s = touch(id);
    s.e = (s.e === b.getAttribute("data-v")) ? "pend" : b.getAttribute("data-v");
    s.quien = nombre() || s.quien; s.cuando = stamp();
    art.setAttribute("data-e", s.e);
    art.classList.add("dirty");
    var chip = art.querySelector(".chip");
    chip.className = "chip " + s.e; chip.textContent = ROT[s.e];
    var bs = art.querySelectorAll(".acts button");
    for (var i = 0; i < bs.length; i++)
      bs[i].setAttribute("aria-pressed", String(bs[i].getAttribute("data-v") === s.e));
    art.querySelector(".sig").innerHTML = s.quien
      ? "Marcado por <b>" + s.quien.replace(/</g, "&lt;") + "</b> · " + s.cuando + " (sin guardar)"
      : "Sin guardar";
    refreshSave();
  });

  app.addEventListener("input", function (ev) {
    if (ev.target.tagName !== "TEXTAREA" || ro) return;
    var art = ev.target.closest(".pt"), id = art.getAttribute("data-id");
    var s = touch(id);
    s.nota = ev.target.value;
    s.quien = nombre() || s.quien; s.cuando = stamp();
    art.classList.add("dirty");
    refreshSave();
  });

  btnCopiar.addEventListener("click", function () {
    var out = ["Revisión previa · Presentación piloto Admisión 2027", ""];
    for (var i = 0; i < CONTENIDO.grupos.length; i++) {
      var g2 = CONTENIDO.grupos[i];
      out.push(g2.id + ". " + g2.titulo.toUpperCase());
      for (var j = 0; j < g2.puntos.length; j++) {
        var p = g2.puntos[j], s = cur(p.id);
        out.push("  [" + ROT[s.e] + "] " + p.id + " · " + p.t + "  (" + p.q + ")");
        if (s.nota) out.push("      " + s.nota.replace(/\n/g, "\n      "));
      }
      out.push("");
    }
    var txt = out.join("\n");
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(function () { toast("Resumen copiado al portapapeles"); },
        function () { toast("No se pudo copiar"); });
    } else toast("No se pudo copiar");
  });

  btnGuardar.addEventListener("click", function () {
    if (ro || !count() || !api) return;
    btnGuardar.disabled = true; btnGuardar.textContent = "Guardando…";
    var nuevo = { v: ESTADO.v, actualizado: stamp() + (nombre() ? " · " + nombre() : ""), puntos: {} };
    for (var k in ESTADO.puntos) nuevo.puntos[k] = ESTADO.puntos[k];
    for (var k2 in pend) nuevo.puntos[k2] = pend[k2];
    try { sessionStorage.setItem("rev.pend", JSON.stringify(pend)); } catch (e) {}
    api.publish(DOC(CSS, CONTENIDO, nuevo)).then(function () {
      try { sessionStorage.removeItem("rev.pend"); } catch (e) {}
    }, function (err) {
      var c = err && err.code;
      if (c === "conflict") return;
      if (c === "not_writer" || c === "not_granted" || c === "not_declared" || c === "capability_disabled") {
        ro = true; document.body.setAttribute("data-ro", "1");
        toast("Esta vista es de solo lectura.");
      } else if (c === "rate_limited") toast("Demasiados guardados seguidos. Espera unos segundos.");
      else toast("No se pudo guardar. Vuelve a intentar.");
      refreshSave();
    });
  });

  refreshSave();

  if (window.claude && window.claude.use) {
    window.claude.use("artifact").then(function (a) {
      if (!a) { ro = true; document.body.setAttribute("data-ro", "1"); }
      else api = a;
      refreshSave();
    }, function () { ro = true; document.body.setAttribute("data-ro", "1"); refreshSave(); });
  } else { ro = true; document.body.setAttribute("data-ro", "1"); refreshSave(); }
}

/* -------------------------------------------------------------------- DOC */
function DOC(css, C, E) {
  return '<!doctype html>\n<html lang="es"><head><meta charset="utf-8">'
    + '<meta name="viewport" content="width=device-width,initial-scale=1">'
    + '<title>Revisión previa · Admisión 2027</title>'
    + '<link rel="preconnect" href="https://fonts.googleapis.com">'
    + '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>'
    + '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,300..700&family=IBM+Plex+Mono:wght@400;500&display=swap">'
    + '<style>' + css + '</style></head><body><div id="app">'
    + RENDER(C, E)
    + '</div><script>\n'
    + 'var CSS=' + JSON.stringify(css) + ';\n'
    + 'var CONTENIDO=' + JSON.stringify(C) + ';\n'
    + 'var ESTADO=' + JSON.stringify(E) + ';\n'
    + ESC.toString() + '\n' + RENDER.toString() + '\n' + DOC.toString() + '\n' + BOOT.toString() + '\n'
    + 'BOOT();\n'
    + '<\/script></body></html>';
}

writeFileSync(new URL("../docs/revision-admision-2027.html", import.meta.url), DOC(CSS, CONTENIDO, ESTADO));
console.log("escrito docs/revision-admision-2027.html");
