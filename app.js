'use strict';

/* =========================================================
   DATOS DE LA RUTINA (fuente única de verdad)
   ========================================================= */
/** Set de bandas circulares cerradas (Fibra Fitness), de la más liviana a la más pesada. */
const BANDS = [
  { id: 'amarilla', name: 'Amarilla', range: '2,27 – 6,80 kg', use: 'Calentamiento de hombros, movilidad y rotaciones.', color: '#facc15' },
  { id: 'roja', name: 'Roja', range: '6,80 – 15,88 kg', use: 'Pull-aparts (aperturas de pecho/hombros) y trabajo de brazos.', color: '#dc2626' },
  { id: 'negra', name: 'Negra', range: '11,34 – 29,45 kg', use: 'Remo de espalda (ideal para empezar) o empujes.', color: '#111827' },
  { id: 'violeta', name: 'Violeta', range: '15,88 – 38,56 kg', use: 'Remo pesado y peso muerto (nivel intermedio).', color: '#7c3aed' },
  { id: 'verde', name: 'Verde', range: '24,95 – 56,70 kg', use: 'Peso muerto pesado (ideal para piernas fuertes).', color: '#16a34a' }
];
const KB = 'Pesa rusa 6 kg';

const EXERCISES = [
  {
    id: 'remo', block: 'A', name: 'Remo inclinado de pie con banda', short: 'Remo',
    target: 'Espalda media y postura', reps: '12 a 15', defReps: 15,
    load: 'Banda Negra (11–29 kg) o Violeta (16–38 kg)', defLoad: 'Banda Negra',
    search: 'Remo inclinado con banda elastica de pie short',
    how: [
      'Pisá la banda con ambos pies separados <b>al ancho de los hombros o un poco más</b> y agarrá el otro extremo con ambas manos. Rodillas semiflexionadas y torso inclinado a 45° con la espalda recta.',
      'Sin mover el torso, llevá los codos hacia atrás pegados al cuerpo juntando los omóplatos. Volvé controlando.'
    ],
    tips: ['Juntá los omóplatos al final del tirón.', 'Si la Negra queda liviana, pasá a la Violeta.', 'Si se cansa la cintura, hacelo sentado en el borde de la silla, con la banda debajo de los pies.']
  },
  {
    id: 'pullapart', block: 'A', name: 'Pull-aparts / Aperturas de hombros', short: 'Pull-aparts',
    target: 'Espalda alta y hombros', reps: '12 a 15', defReps: 15,
    load: 'Banda Roja agarrada simple (un solo lado) o Amarilla. NO uses la Negra ni la Violeta: tensan el cuello.', defLoad: 'Banda Roja',
    search: 'Band pull apart tecnica short',
    how: [
      'De pie o sentado derecho en la silla, manos al ancho de los hombros, brazos extendidos al frente a la altura del pecho.',
      'Abrí los brazos en cruz hasta tocar el pecho con la banda y volvé controlando.'
    ],
    tips: ['Hombros lejos de las orejas.', 'Movimiento lento en la vuelta.']
  },
  {
    id: 'pmr', block: 'A', name: 'Peso muerto rumano postura ancha con banda', short: 'Peso muerto',
    target: 'Isquiotibiales, glúteos y cintura', reps: '12 a 15', defReps: 12,
    load: 'Banda Violeta (16–38 kg) o Verde (25–56 kg)', defLoad: 'Banda Violeta',
    search: 'Peso muerto rumano con banda elastica short',
    how: [
      'Pisá la banda con ambos pies separados <b>más allá del ancho de tus hombros</b>, puntas levemente hacia afuera para dejar espacio libre al abdomen.',
      'Agarrá el extremo superior con ambas manos, destrabá apenas las rodillas y llevá la cadera hacia atrás con la espalda totalmente recta. Subí apretando los glúteos.'
    ],
    tips: ['Espalda baja 100% recta.', 'Subí apretando glúteos, sin hiperextender.']
  },
  {
    id: 'pmkb', block: 'A', name: 'Peso muerto postura ancha con pesa rusa de 6 kg', short: 'Peso muerto 6 kg', altOf: 'pmr',
    target: 'Isquiotibiales, glúteos y cintura', reps: '12 a 15', defReps: 15,
    load: KB, defLoad: KB,
    search: 'Kettlebell deadlift tecnica principiante short',
    how: [
      'Pies separados <b>más allá del ancho de los hombros</b>, puntas levemente hacia afuera, y la pesa rusa en el piso entre los pies (a la altura de los tobillos).',
      'Destrabá apenas las rodillas y llevá la cadera hacia atrás con la espalda totalmente recta hasta agarrar el asa con ambas manos. Subí empujando el piso y apretando los glúteos; bajá la pesa controlando.'
    ],
    tips: ['Espalda baja 100% recta: la pesa baja porque la cadera va atrás, no porque se curva la espalda.', 'Con 6 kg queda liviano: bajá lento (3 s) y hacé una pausa abajo. Si igual sobra, volvé a la banda Violeta o Verde.']
  },
  {
    id: 'swing', block: 'A', name: 'Kettlebell Swing con pesa rusa de 6 kg', short: 'Swing 6 kg', altOf: 'pmr',
    target: 'Glúteos, cadera y cardio sin impacto', reps: '12 a 15', defReps: 15,
    load: KB, defLoad: KB,
    search: 'Kettlebell swing tecnica principiante short',
    how: [
      'Misma postura ancha que el peso muerto. Sujetá la pesa rusa con ambas manos entre las piernas.',
      'Llevá la cadera hacia atrás y empujala fuerte hacia adelante para que la pesa suba por inercia hasta la altura del pecho.'
    ],
    tips: ['La fuerza sale de la cadera, no de los hombros.', 'Excelente para cardio y glúteos sin impacto.']
  },
  {
    id: 'swingalto', block: 'A', name: 'Swing alto a una mano con pesa rusa de 6 kg', short: 'Swing alto 6 kg',
    target: 'Glúteos, cadera, hombros y core', reps: '12 a 15 totales (6 a 8 por lado)', defReps: 12,
    load: KB, defLoad: KB,
    search: 'Kettlebell swing a una mano tecnica short',
    how: [
      'De pie, pies separados <b>más allá del ancho de los hombros</b>. Sujetá la pesa rusa con una mano y llevala hacia atrás entre las piernas, con la cadera atrás y la espalda recta.',
      'Extendé la cadera con fuerza y acompañá la pesa con el brazo hasta que quede sobre la cabeza. Bajala controlando, de nuevo entre las piernas.',
      'Hacé 6 a 8 repeticiones con un brazo, cambiá de mano y completá el otro lado sin frenar el ritmo.'
    ],
    tips: ['El impulso sale de la cadera; el brazo solo guía.', 'Arriba apretá abdomen y glúteos: no rotes el torso ni arquees la cintura.', 'Hacelo sobre piso firme, no sobre la colchoneta. Dejá espacio libre adelante y arriba.', 'Si molestan los hombros o la cintura, subí solo hasta el pecho.']
  },
  {
    id: 'puente', block: 'B', name: 'Puente de glúteos con pesa rusa de 6 kg', short: 'Puente de glúteos',
    target: 'Glúteos e isquiotibiales', reps: '15 (2 s arriba)', defReps: 15,
    load: `${KB} (blanda: se apoya sobre la pelvis sin lastimar)`, defLoad: KB,
    search: 'Glute bridge tecnica short',
    how: [
      'Acostado boca arriba, pies separados al ancho de la colchoneta.',
      'Apoyá la pesa rusa blanda sobre la cadera sujetándola con ambas manos, empujá el piso con los talones y apretá fuerte los glúteos arriba. Sostené 2 segundos.'
    ],
    tips: ['El empuje sale del talón, no de la punta.', 'No arquees la zona lumbar arriba.']
  },
  {
    id: 'deadbug', block: 'B', name: 'Dead Bug adaptado con pies apoyados', short: 'Dead Bug',
    target: 'Core y protección lumbar sin ahogo', reps: '12 totales (6 por lado)', defReps: 12,
    load: 'Peso corporal', defLoad: 'Peso corporal', bodyweight: true,
    search: 'Dead bug progression heel slides short',
    how: [
      'Boca arriba con las dos plantas de los pies apoyadas en el piso y la cintura pegada a la colchoneta.',
      'Estirá una sola pierna hacia adelante mientras llevás el brazo contrario hacia atrás. Volvé a apoyar el pie y cambiá de lado.'
    ],
    tips: ['Versión adaptada: dos piernas en el aire arquean la cintura y comprimen el diafragma.', 'Exhalá al estirar.']
  },
  {
    id: 'twist', block: 'B', name: 'Twist ruso sentado con pesa rusa de 6 kg', short: 'Twist 6 kg', altOf: 'deadbug',
    target: 'Core y oblicuos sin ahogo', reps: '12 totales (6 por lado)', defReps: 12,
    load: KB, defLoad: KB,
    search: 'Russian twist kettlebell principiante short',
    how: [
      'Sentado en la silla o en la colchoneta, torso levemente inclinado hacia atrás y espalda recta.',
      'Sostené la pesa rusa frente al pecho y girá el torso suavemente de un lado al otro (6 giros por lado).'
    ],
    tips: ['Giro lento y controlado, sin tirones.', 'Si molesta la zona lumbar, volvé al Dead Bug.']
  },
  {
    id: 'pullover', block: 'B', name: 'Pullover en el piso con pesa rusa de 6 kg', short: 'Pullover 6 kg',
    target: 'Pecho, dorsales y tríceps', reps: '12 a 15', defReps: 12,
    load: KB, defLoad: KB,
    search: 'Kettlebell pullover en el piso tecnica short',
    how: [
      'Boca arriba en la colchoneta, rodillas flexionadas y pies apoyados. Sostené la pesa rusa con ambas manos sobre el pecho, con los brazos casi estirados.',
      'Llevá la pesa hacia atrás por encima de la cabeza, en arco, hasta que los brazos queden cerca del piso. Volvé por el mismo camino hasta dejarla sobre el pecho.'
    ],
    tips: ['Codos apenas flexionados y fijos: el movimiento sale de los hombros.', 'Cintura pegada a la colchoneta: si se arquea, acortá el recorrido.', 'Inhalá al llevarla atrás y exhalá al volver.', 'Agarrá firme la pesa: pasa por encima de la cara. Si molesta el hombro, bajá menos.']
  }
];

const STRETCHES = [
  {
    id: 'lumbar', name: 'Espalda baja sin comprimir la panza', short: 'Espalda baja (30 s)',
    phases: [{ label: 'Rodillas al pecho, bien abiertas', sec: 30 }],
    search: 'estiramiento rodillas al pecho espalda baja short',
    how: ['Boca arriba (o sentado en la silla con piernas bien abiertas), llevá las rodillas hacia el pecho abriéndolas hacia los costados, apuntando a las axilas. 30 s.']
  },
  {
    id: 'cuadriceps', name: 'Cuádriceps de pie', short: 'Cuádriceps (30 s por lado)',
    phases: [{ label: 'Cuádriceps · lado izquierdo', sec: 30 }, { label: 'Cuádriceps · lado derecho', sec: 30 }],
    search: 'estiramiento cuadriceps de pie short',
    how: ['Una mano en la pared o el respaldo de la silla para el equilibrio, llevá un talón al glúteo. 30 s por lado.']
  },
  {
    id: 'pecho', name: 'Pecho y hombros', short: 'Pecho y hombros (30 s)',
    phases: [{ label: 'Manos entrelazadas atrás, abrí el pecho', sec: 30 }],
    search: 'estiramiento pecho manos detras de la espalda short',
    how: ['Sentado o de pie, entrelazá las manos detrás de la espalda y abrí el pecho. 30 s.']
  }
];

const PEDAL = {
  id: 'pedaleador', name: 'Posición en el pedaleador compacto',
  search: 'pedaleador mini bike sentado en silla short',
  how: [
    '<b>Alejá el aparato hacia adelante:</b> pedaleá empujando en diagonal (estilo bici reclinada) con la espalda contra el respaldo de una silla firme. Abre el ángulo de cadera, los muslos no chocan con la panza y no cargás las rodillas.',
    '<b>Traba antideslizante:</b> apoyalo en la punta de la colchoneta o contra la pared / pata de un mueble pesado.',
    '<b>Bonus tren superior (5 min):</b> en el enfriamiento podés apoyarlo sobre una mesa firme y pedalear con las manos hacia adelante y atrás.'
  ]
};

const ROPE = {
  id: 'soga', name: 'Soga para saltar (sin impacto)',
  search: 'saltar la soga sin impacto principiantes short',
  how: [
    '<b>Saltos suaves o "paso de boxeador":</b> alternando pies, sin despegar alto del piso. Bloques breves y controlados.',
    '<b>Sin impacto:</b> giros de soga al costado del cuerpo (activan muñecas y hombros) o saltos simulados / marcha rápida.'
  ],
  tips: ['Con 95 kg, cuidá tobillos y rodillas: si sentís molestia, usá siempre la versión sin impacto.']
};

const EX = Object.fromEntries([...EXERCISES, ...STRETCHES, PEDAL, ROPE].map(e => [e.id, e]));
const ROUNDS = 3;
// Intercala espalda/hombros con cadera para que el swing alto y el peso muerto no queden seguidos.
const BLOCK_A = ['remo', 'swingalto', 'pullapart', 'pmr'];
const BLOCK_B = ['puente', 'deadbug', 'pullover'];
/** Ejercicios con alternativa: la posición (slot) se identifica por el ejercicio principal. */
const ALTS = {
  pmr: { label: 'Peso muerto', options: ['pmr', 'pmkb', 'swing'], names: { pmr: 'Banda', pmkb: 'Pesa 6 kg', swing: 'Swing 6 kg' } },
  deadbug: { label: 'Core', options: ['deadbug', 'twist'], names: { deadbug: 'Dead Bug', twist: 'Twist 6 kg' } }
};
const WEEKLY_GOAL = 3;
/** Cargas que se resumen en cada sesión del historial. */
const HIST_LOADS = { remo: 'Remo', pmr: 'P. muerto', pmkb: 'P. muerto', swing: 'Swing' };

const TYPES = {
  fondo: { label: 'Fondo constante', hint: '35 min a ritmo aeróbico sostenido + 5 min suaves.' },
  intervalos: { label: 'Intervalos con soga', hint: '15 min estables + 3 bloques (2 min pesado · 30 s soga · 30 s pausa) + 16 min bajando la intensidad.' }
};

const WARMUP_PHASES = [
  { label: 'Pedaleador suave: resistencia mínima, cadencia ágil', sec: 240, kind: 'easy' },
  { label: 'Soga suave 1/2 (o giros de soga al costado)', sec: 20, kind: 'steady' },
  { label: 'Pausa', sec: 10, kind: 'easy' },
  { label: 'Soga suave 2/2 (o giros de soga al costado)', sec: 20, kind: 'steady' },
  { label: 'Pausa: preparate para la fuerza', sec: 10, kind: 'easy' }
];

function mainPhases(type) {
  if (type === 'intervalos') {
    // El PDF arma 15 + 3×3 + 15 = 39 min: se suma 1 min al cierre para completar los 40.
    const p = [{ label: 'Ritmo estable', sec: 900, kind: 'steady' }];
    for (let i = 1; i <= 3; i++) {
      p.push({ label: `Bloque ${i}/3 · PEDALEO PESADO (subí la perilla de tensión)`, sec: 120, kind: 'hard' });
      p.push({ label: `Bloque ${i}/3 · Soga suave (o marcha rápida sin impacto)`, sec: 30, kind: 'steady' });
      p.push({ label: `Bloque ${i}/3 · Pausa`, sec: 30, kind: 'easy' });
    }
    p.push({ label: 'Pedaleador bajando progresivamente la intensidad', sec: 960, kind: 'easy' });
    return p;
  }
  return [
    { label: 'Ritmo aeróbico sostenido', sec: 2100, kind: 'steady' },
    { label: 'Vuelta a la calma suave (bonus: con las manos sobre la mesa)', sec: 300, kind: 'easy' }
  ];
}

/* =========================================================
   UTILIDADES
   ========================================================= */
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad = n => String(n).padStart(2, '0');
const mmss = ms => { const t = Math.max(0, Math.ceil(ms / 1000)); return `${pad(Math.floor(t / 60))}:${pad(t % 60)}`; };
const localDay = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

const K = {
  history: 'rc.history', current: 'rc.current', videos: 'rc.videos', last: 'rc.lastLoad',
  deleted: 'rc.deleted', meta: 'rc.meta', gh: 'rc.github', currentAt: 'rc.currentAt'
};
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* modo privado */ } }
};

function ytSearch(q) {
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}&sp=EgIYAQ%253D%253D`;
}

function mediaHTML(url) {
  if (!url) return '';
  const yt = url.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{11})/);
  if (yt) {
    const vertical = /shorts\//.test(url) ? ' vertical' : '';
    return `<div class="media-frame${vertical}"><iframe src="https://www.youtube-nocookie.com/embed/${yt[1]}?rel=0&loop=1&playlist=${yt[1]}" title="Video de referencia" loading="lazy" allow="encrypted-media; picture-in-picture" allowfullscreen></iframe></div>`;
  }
  const safe = /^https:\/\//i.test(url) || /^media\//.test(url);
  if (!safe) return '';
  if (/\.(mp4|webm)(\?|#|$)/i.test(url)) return `<video class="media-img" src="${esc(url)}" autoplay loop muted playsinline controls></video>`;
  return `<img class="media-img" src="${esc(url)}" alt="Referencia del ejercicio" loading="lazy">`;
}

function suggestType() {
  const day = new Date().getDay();
  return day === 3 ? 'intervalos' : 'fondo'; // miércoles = cambios de ritmo
}

/* =========================================================
   ESTADO
   ========================================================= */
const state = {
  view: 'hoy',
  current: store.get(K.current, null),
  history: store.get(K.history, []),
  videos: store.get(K.videos, {}),
  deleted: store.get(K.deleted, []),
  editing: null
};

/** Marca la fecha del último cambio de un dato "gana el más reciente" (videos / bandas). */
function touchMeta(key) {
  const meta = store.get(K.meta, {});
  meta[key] = new Date().toISOString();
  store.set(K.meta, meta);
}

/**
 * Carga sugerida para un ejercicio: la última que usaste, salvo que sea del equipamiento
 * anterior (bandas en libras, o "Peso corporal" en un ejercicio que ahora lleva carga).
 */
function loadFor(id) {
  const v = store.get(K.last, {})[id];
  const legacy = !v || /\blb\b/i.test(v) || (v === 'Peso corporal' && !EX[id].bodyweight);
  return legacy ? EX[id].defLoad : v;
}

/** Alternativa elegida para cada slot (las sesiones viejas no tienen `alt`). */
const altOf = (s, slot) => s.alt?.[slot] || slot;

/** Cambia el ejercicio del slot en todas las vueltas; conserva lo ya tildado y las reps. */
function applyAlt(s, slot, id) {
  s.alt = { ...s.alt, [slot]: id };
  [...s.a, ...s.b].forEach(rows => rows.forEach(x => {
    if (ALTS[slot].options.includes(x.id)) { x.id = id; x.load = loadFor(id); }
  }));
}

function newSession(type) {
  const row = id => ({ id, done: false, reps: EX[id].defReps, load: loadFor(id) });
  return {
    id: Date.now().toString(36),
    date: new Date().toISOString(),
    type,
    alt: Object.fromEntries(Object.keys(ALTS).map(k => [k, k])),
    warmup: false,
    a: Array.from({ length: ROUNDS }, () => BLOCK_A.map(row)),
    b: Array.from({ length: ROUNDS }, () => BLOCK_B.map(row)),
    main: false,
    stretch: STRETCHES.map(() => false),
    rpe: 6,
    notes: ''
  };
}

function progress(s) {
  const items = [s.warmup, ...s.a.flat().map(x => x.done), ...s.b.flat().map(x => x.done), s.main, ...s.stretch];
  return Math.round(items.filter(Boolean).length / items.length * 100);
}

/** La sesión en curso se empezó otro día y todavía no se confirmó que se retoma hoy. */
const isStale = s => !!s && localDay(new Date(s.date)) !== localDay(new Date()) && s.ackDay !== localDay(new Date());

/**
 * Una sesión de otro día sin ningún avance no tiene nada que perder: se cierra sola.
 * Pasa por saveCurrent() para que el cierre también se propague a los otros dispositivos.
 */
function dropEmptyStaleSession() {
  const s = state.current;
  if (isStale(s) && progress(s) === 0 && !s.notes?.trim()) { state.current = null; saveCurrent(); }
}

/**
 * Único punto de escritura de la sesión en curso. Marca la fecha del cambio
 * (también al cerrarla: null + fecha = "se cerró") para que la sincronización
 * sepa qué dispositivo tiene la versión más nueva.
 */
function saveCurrent() {
  store.set(K.current, state.current);
  store.set(K.currentAt, new Date().toISOString());
  scheduleSync();
}

function setPath(obj, path, value) {
  const keys = path.split('.');
  const last = keys.pop();
  const target = keys.reduce((o, k) => o[k], obj);
  target[last] = value;
}

/* =========================================================
   VISTAS
   ========================================================= */
const view = $('#view');

function render() {
  dropEmptyStaleSession();
  document.querySelectorAll('.tabs a').forEach(a => a.classList.toggle('active', a.dataset.view === state.view));
  if (state.view === 'ejercicios') view.innerHTML = renderLibrary();
  else if (state.view === 'historial') view.innerHTML = renderHistory();
  else if (state.view === 'cuenta') view.innerHTML = renderAccount();
  else view.innerHTML = renderToday();
  drawSync();
}

// Sin GIF en media/: reemplazamos la imagen rota por una pista (CSP prohíbe onerror inline)
document.addEventListener('error', e => {
  const img = e.target;
  if (img.tagName !== 'IMG' || !img.dataset.fallback) return;
  img.replaceWith(Object.assign(document.createElement('p'), {
    className: 'muted small',
    textContent: `Sin video propio todavía. Pegá un link de YouTube Shorts abajo o agregá media/${img.dataset.fallback}.gif al repo.`
  }));
}, true);

/* ---------- HOY ---------- */
function renderToday() {
  const s = state.current;
  if (!s) {
    const sug = suggestType();
    const week = sessionsThisWeek();
    return `
      <section class="card hero">
        <h2>¿Entrenamos?</h2>
        <p class="muted">Esta semana: <b>${week}</b> de ${WEEKLY_GOAL}–4 sesiones.</p>
        <div class="choice">
          ${Object.entries(TYPES).map(([k, t]) => `
            <button class="choice-btn ${k === sug ? 'suggested' : ''}" data-act="start" data-type="${k}">
              <span class="choice-title">${t.label}${k === sug ? ' <em>sugerido hoy</em>' : ''}</span>
              <span class="muted">${t.hint}</span>
            </button>`).join('')}
        </div>
      </section>
      <section class="card">
        <h3>Cómo está armada la sesión</h3>
        <ol class="timeline">
          <li><b>0–5'</b> Entrada en calor: 4 min de pedaleador suave + 1 min de soga suave o movilidad sin impacto.</li>
          <li><b>5–28'</b> Fuerza: 3 vueltas de pie y después 3 vueltas en colchoneta (bajás una sola vez al piso). Descansos de 30–45 s entre ejercicios.</li>
          <li><b>28–68'</b> Cardio principal de 40 min: fondo constante o intervalos con soga.</li>
          <li><b>+3'</b> Elongación adaptada.</li>
        </ol>
      </section>`;
  }

  const pct = progress(s);
  const staleBanner = isStale(s) ? `
    <section class="card stale">
      <p><b>Sesión del ${new Date(s.date).toLocaleDateString('es-AR', { weekday: 'long', day: 'numeric', month: 'numeric' })} sin cerrar</b> (${pct}% hecho).</p>
      <div class="row gap">
        <button class="btn primary sm" data-act="continue-stale">Continuar</button>
        <button class="btn ghost sm" data-act="finish">Guardar en historial</button>
        <button class="btn ghost danger sm" data-act="discard">Descartar</button>
      </div>
    </section>` : '';
  return `${staleBanner}
    <section class="card sticky-progress">
      <div class="row between">
        <div>
          <p class="muted small">${new Date(s.date).toLocaleDateString('es-AR', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
          <label class="inline">Tipo de día
            <select data-path="type" data-rerender="1">
              ${Object.entries(TYPES).map(([k, t]) => `<option value="${k}" ${k === s.type ? 'selected' : ''}>${t.label}</option>`).join('')}
            </select>
          </label>
        </div>
        <strong id="pct" class="pct">${pct}%</strong>
      </div>
      <div class="bar"><span id="pct-bar" style="width:${pct}%"></span></div>
    </section>

    <section class="card">
      <div class="row between"><h3>1 · Entrada en calor</h3><span class="chip">5 min</span></div>
      <label class="check big ${s.warmup ? 'done' : ''}">
        <input type="checkbox" data-path="warmup" ${s.warmup ? 'checked' : ''}>
        <span>4 min pedaleador suave (alejado hacia adelante, espalda en la silla) + 1 min soga suave o movilidad</span>
      </label>
      <div class="row gap">
        <button class="btn" data-act="timer-warmup">▶ Iniciar 5 min</button>
        <button class="btn ghost" data-act="info" data-id="pedaleador">Ver posición</button>
        <button class="btn ghost" data-act="info" data-id="soga">Soga sin impacto</button>
      </div>
    </section>

    <section class="card">
      <div class="row between"><h3>2A · De pie</h3><span class="chip">3 vueltas</span></div>
      <p class="muted small">Alterná los 4 ejercicios descansando 30–45 s entre cada uno. Completá las 3 vueltas antes de ir al piso.</p>
      ${altPickerHTML(s, 'pmr')}
      ${s.a.map((rows, r) => roundHTML('a', r, rows)).join('')}
    </section>

    <section class="card">
      <div class="row between"><h3>2B · Colchoneta</h3><span class="chip">3 vueltas</span></div>
      <p class="muted small">Bajás al piso una sola vez.</p>
      ${altPickerHTML(s, 'deadbug')}
      ${s.b.map((rows, r) => roundHTML('b', r, rows)).join('')}
    </section>

    <section class="card">
      <div class="row between"><h3>3 · Pedaleo principal</h3><span class="chip">40 min</span></div>
      <p class="muted">${TYPES[s.type].hint}</p>
      <label class="check big ${s.main ? 'done' : ''}">
        <input type="checkbox" data-path="main" ${s.main ? 'checked' : ''}>
        <span>${TYPES[s.type].label} completado</span>
      </label>
      <button class="btn" data-act="timer-main">▶ Iniciar 40 min guiados</button>
    </section>

    <section class="card">
      <div class="row between"><h3>4 · Elongación</h3><span class="chip">3 min</span></div>
      ${STRETCHES.map((st, i) => `
        <div class="ex-row ${s.stretch[i] ? 'done' : ''}">
          <label class="check"><input type="checkbox" data-path="stretch.${i}" ${s.stretch[i] ? 'checked' : ''}><span>${esc(st.short)}</span></label>
          <div class="ex-inputs">
            <button class="btn ghost sm" data-act="timer-stretch" data-i="${i}">⏱</button>
            <button class="icon-btn" data-act="info" data-id="${st.id}" aria-label="Ver técnica">?</button>
          </div>
        </div>`).join('')}
    </section>

    <section class="card">
      <h3>Cierre</h3>
      <label class="field">Esfuerzo percibido (RPE): <b id="rpe-val">${s.rpe}</b>/10
        <input type="range" min="1" max="10" data-path="rpe" value="${s.rpe}">
      </label>
      <label class="field">Notas (sensaciones, molestias, cambios de banda)
        <textarea rows="3" data-path="notes" placeholder="Ej: el remo con la Negra quedó liviano, probar la Violeta">${esc(s.notes)}</textarea>
      </label>
      <div class="row gap">
        <button class="btn primary" data-act="finish">✔ Guardar sesión</button>
        <button class="btn ghost danger" data-act="discard">Descartar</button>
      </div>
    </section>`;
}

function altPickerHTML(s, slot, act = 'alt') {
  const a = ALTS[slot];
  const cur = altOf(s, slot);
  return `
    <div class="seg" role="group" aria-label="${esc(a.label)}">
      <span class="seg-label">${esc(a.label)}:</span>
      ${a.options.map(id => `<button class="seg-btn ${id === cur ? 'on' : ''}" data-act="${act}" data-sid="${esc(s.id)}" data-slot="${slot}" data-id="${id}" aria-pressed="${id === cur}">${esc(a.names[id])}</button>`).join('')}
    </div>`;
}

/** Cargas posibles: todas las bandas + la pesa rusa. */
const LOADS = [...BANDS.map(b => `Banda ${b.name}`), KB];

/**
 * Selector de carga. Un <input list> filtraba las sugerencias por el texto ya cargado
 * y solo mostraba la banda actual; un <select> muestra siempre todas las opciones.
 * Un valor fuera de la lista (de sesiones viejas) se conserva como opción extra.
 */
function loadSelectHTML(path, value) {
  const opts = LOADS.includes(value) || !value ? LOADS : [value, ...LOADS];
  return `<select data-path="${path}">${opts.map(o => `<option ${o === value ? 'selected' : ''}>${esc(o)}</option>`).join('')}</select>`;
}

function roundHTML(key, r, rows) {
  return `
    <div class="round">
      <div class="row between round-head">
        <h4>Vuelta ${r + 1}</h4>
        <button class="btn ghost sm" data-act="rest">⏱ Descanso 45 s</button>
      </div>
      ${rows.map((x, j) => {
        const ex = EX[x.id];
        const p = `${key}.${r}.${j}`;
        return `
          <div class="ex-row ${x.done ? 'done' : ''}">
            <label class="check"><input type="checkbox" data-path="${p}.done" ${x.done ? 'checked' : ''}><span>${esc(ex.short)}</span></label>
            <div class="ex-inputs">
              <label class="mini">Reps<input type="number" inputmode="numeric" min="0" max="99" data-path="${p}.reps" value="${esc(x.reps)}"></label>
              ${ex.bodyweight ? '' : `<label class="mini wide">Carga${loadSelectHTML(`${p}.load`, x.load)}</label>`}
              <button class="icon-btn" data-act="info" data-id="${ex.id}" aria-label="Ver técnica de ${esc(ex.name)}">?</button>
            </div>
          </div>`;
      }).join('')}
    </div>`;
}

/* ---------- EJERCICIOS ---------- */
function cardHTML(ex, { editable = true } = {}) {
  const custom = state.videos[ex.id];
  const media = custom
    ? mediaHTML(custom)
    : `<img class="media-img" src="media/${ex.id}.gif" alt="${esc(ex.name)}" loading="lazy" data-fallback="${ex.id}">`;
  const chips = [ex.target, ex.reps && `${ex.reps} reps`, ex.load].filter(Boolean)
    .map(c => `<span class="chip">${esc(c)}</span>`).join('');
  return `
    <article class="card ex-card" id="ex-${ex.id}">
      <h3>${esc(ex.name)}</h3>
      ${ex.altOf ? `<p class="muted small">Alternativa a: ${esc(EX[ex.altOf].name)}. La elegís en la sesión.</p>` : ''}
      ${chips ? `<div class="chips">${chips}</div>` : ''}
      <div class="media">${media}</div>
      <h4>Cómo se hace</h4>
      <ul>${ex.how.map(h => `<li>${h}</li>`).join('')}</ul>
      ${ex.tips ? `<h4>Claves</h4><ul>${ex.tips.map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}
      <a class="btn ghost block" href="${ytSearch(ex.search)}" target="_blank" rel="noopener">▶ Buscar en YouTube Shorts: “${esc(ex.search)}”</a>
      ${editable ? `
        <details class="video-edit">
          <summary>${custom ? 'Cambiar mi video de referencia' : 'Fijar mi video de referencia'}</summary>
          <p class="muted small">Pegá un link de YouTube / Shorts, o una URL https de un GIF/MP4.</p>
          <div class="row gap">
            <input type="url" id="vid-${ex.id}" placeholder="https://youtube.com/shorts/..." value="${esc(custom || '')}">
            <button class="btn sm" data-act="save-video" data-id="${ex.id}">Guardar</button>
            ${custom ? `<button class="btn ghost sm" data-act="clear-video" data-id="${ex.id}">Quitar</button>` : ''}
          </div>
        </details>` : ''}
    </article>`;
}

function renderLibrary() {
  return `
    <section class="card">
      <h2>Guía de ejercicios</h2>
      <p class="muted"><b>Equipamiento:</b> pedaleador compacto, set de 5 bandas circulares cerradas, pesa rusa blanda de 6 kg, soga para saltar y colchoneta.</p>
      <p class="muted"><b>Adaptación biomecánica:</b> pies más separados (ancho de hombros o más) para que el abdomen no choque contra los muslos y respires cómodo. La soga va en bloques breves y controlados, o simulada sin impacto, para cuidar tobillos y rodillas.</p>
      <nav class="jump"><a href="#bandas" data-jump="1">Bandas</a>${[...EXERCISES, PEDAL, ROPE, ...STRETCHES].map(e => `<a href="#ex-${e.id}" data-jump="1">${esc(e.short || e.name)}</a>`).join('')}</nav>
    </section>
    <section class="card" id="bandas">
      <h3>Guía de resistencia de las bandas</h3>
      <table class="bands">
        <thead><tr><th>Banda</th><th>Resistencia</th><th>Uso en esta rutina</th></tr></thead>
        <tbody>${BANDS.map(b => `
          <tr><td><span class="dot" style="background:${b.color}"></span>${esc(b.name)}</td><td>${esc(b.range)}</td><td>${esc(b.use)}</td></tr>`).join('')}
        </tbody>
      </table>
    </section>
    <h2 class="section-title">Parte A · De pie</h2>
    ${EXERCISES.filter(e => e.block === 'A').map(e => cardHTML(e)).join('')}
    <h2 class="section-title">Parte B · Colchoneta</h2>
    ${EXERCISES.filter(e => e.block === 'B').map(e => cardHTML(e)).join('')}
    <h2 class="section-title">Cardio</h2>
    ${cardHTML(PEDAL)}
    ${cardHTML(ROPE)}
    <h2 class="section-title">Elongación</h2>
    ${STRETCHES.map(e => cardHTML(e)).join('')}`;
}

/* ---------- HISTORIAL ---------- */
function mondayOf(d) {
  const x = new Date(d); x.setHours(0, 0, 0, 0);
  x.setDate(x.getDate() - ((x.getDay() + 6) % 7));
  return x;
}
function sessionsThisWeek() {
  const k = localDay(mondayOf(new Date()));
  return state.history.filter(h => localDay(mondayOf(new Date(h.date))) === k).length;
}

function renderHistory() {
  const h = [...state.history].filter(s => s.date).sort((a, b) => b.date.localeCompare(a.date));
  const counts = {};
  h.forEach(s => { const k = localDay(mondayOf(new Date(s.date))); counts[k] = (counts[k] || 0) + 1; });
  const weeks = Array.from({ length: 8 }, (_, i) => {
    const m = mondayOf(new Date()); m.setDate(m.getDate() - 7 * (7 - i));
    return { k: localDay(m), label: m.toLocaleDateString('es-AR', { day: 'numeric', month: 'short' }), n: counts[localDay(m)] || 0 };
  });
  const avgRpe = h.length ? (h.reduce((a, s) => a + Number(s.rpe || 0), 0) / h.length).toFixed(1) : '–';

  return `
    <section class="card">
      <h2>Progreso</h2>
      <div class="stats">
        <div><b>${sessionsThisWeek()}</b><span>esta semana (meta ${WEEKLY_GOAL}–4)</span></div>
        <div><b>${h.length}</b><span>sesiones totales</span></div>
        <div><b>${avgRpe}</b><span>RPE promedio</span></div>
      </div>
      <div class="weeks" role="img" aria-label="Sesiones por semana en las últimas 8 semanas">
        ${weeks.map(w => `
          <div class="week ${w.n >= WEEKLY_GOAL ? 'goal' : ''}">
            <span class="week-n">${w.n}</span>
            <span class="week-bar" style="height:${Math.min(w.n, 4) / 4 * 100}%"></span>
            <span class="week-label">${w.label}</span>
          </div>`).join('')}
      </div>
    </section>

    <section class="card">
      <div class="row between"><h3>Sesiones</h3>
        <div class="row gap">
          <button class="btn ghost sm" data-act="export">Exportar</button>
          <label class="btn ghost sm">Importar<input type="file" accept="application/json" id="import" hidden></label>
        </div>
      </div>
      ${h.length ? h.map(s => {
        const loads = Object.entries(HIST_LOADS).map(([id, label]) => {
          const rows = s.a.flat().filter(x => x.id === id && x.done);
          return rows.length ? `${label} ${esc(rows[rows.length - 1].load)}` : null;
        }).filter(Boolean).join(' · ');
        // Solo las sesiones de la rutina actual (con `alt`) tienen alternativas para corregir.
        const editing = state.editing === s.id && !!s.alt;
        return `
          <article class="hist">
            <div class="row between">
              <div>
                <b>${new Date(s.date).toLocaleDateString('es-AR', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}</b>
                <span class="chip">${esc(TYPES[s.type]?.label || s.type)}</span>
              </div>
              <div class="row gap">
                ${s.alt ? `<button class="icon-btn" data-act="hist-edit" data-id="${esc(s.id)}" aria-label="Corregir ejercicios" aria-pressed="${editing}">✎</button>` : ''}
                <button class="icon-btn" data-act="delete" data-id="${esc(s.id)}" aria-label="Borrar sesión">✕</button>
              </div>
            </div>
            <div class="bar thin"><span style="width:${s.pct}%"></span></div>
            <p class="small muted">${s.pct}% completado · RPE ${esc(s.rpe)}/10${loads ? ' · ' + loads : ''}</p>
            ${s.notes ? `<p class="small">${esc(s.notes)}</p>` : ''}
            ${editing ? `<div class="hist-edit">${Object.keys(ALTS).map(slot => altPickerHTML(s, slot, 'hist-alt')).join('')}</div>` : ''}
          </article>`;
      }).join('') : '<p class="muted">Todavía no hay sesiones guardadas.</p>'}
    </section>`;
}

/* =========================================================
   TEMPORIZADOR (basado en timestamps: no deriva si el navegador frena el setInterval)
   ========================================================= */
const timer = { phases: [], i: 0, endAt: 0, left: 0, running: false, h: null, onDone: null, lastSec: null, lock: null };
let audio;

function beep(times = 1, freq = 880, dur = 0.15) {
  try {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    for (let n = 0; n < times; n++) {
      const o = audio.createOscillator(), g = audio.createGain();
      const t = audio.currentTime + n * (dur + 0.1);
      o.frequency.value = freq; o.connect(g); g.connect(audio.destination);
      g.gain.setValueAtTime(0.25, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
      o.start(t); o.stop(t + dur);
    }
  } catch { /* sin audio */ }
  if (navigator.vibrate) navigator.vibrate(times > 1 ? [200, 100, 200] : 150);
}

async function keepAwake(on) {
  try {
    if (on && 'wakeLock' in navigator) timer.lock = await navigator.wakeLock.request('screen');
    else if (!on && timer.lock) { await timer.lock.release(); timer.lock = null; }
  } catch { /* no soportado */ }
}

function startTimer(phases, onDone) {
  stopTimer();
  beep(1, 660, 0.05); // desbloquea el audio con el gesto del usuario
  Object.assign(timer, { phases, i: 0, onDone, left: phases[0].sec * 1000, lastSec: null });
  $('#timer').hidden = false;
  document.body.classList.add('has-timer');
  resumeTimer();
  keepAwake(true);
}
function resumeTimer() {
  timer.running = true;
  timer.endAt = Date.now() + timer.left;
  clearInterval(timer.h);
  timer.h = setInterval(tick, 250);
  tick();
}
function pauseTimer() {
  timer.running = false;
  timer.left = Math.max(0, timer.endAt - Date.now());
  clearInterval(timer.h);
  drawTimer();
}
function stopTimer() {
  clearInterval(timer.h);
  timer.running = false;
  $('#timer').hidden = true;
  document.body.classList.remove('has-timer');
  keepAwake(false);
}
function tick() {
  timer.left = timer.endAt - Date.now();
  const sec = Math.ceil(timer.left / 1000);
  if (timer.left <= 0) return nextPhase();
  if (sec <= 3 && sec !== timer.lastSec) beep(1, 520, 0.08);
  timer.lastSec = sec;
  drawTimer();
}
function nextPhase() {
  timer.i++;
  if (timer.i >= timer.phases.length) {
    beep(3, 990, 0.2);
    const cb = timer.onDone;
    stopTimer();
    if (cb) cb();
    return;
  }
  const ph = timer.phases[timer.i];
  beep(ph.kind === 'hard' ? 2 : 1, ph.kind === 'hard' ? 1100 : 880);
  timer.left = ph.sec * 1000;
  timer.endAt = Date.now() + timer.left;
  timer.lastSec = null;
  drawTimer();
}
function drawTimer() {
  const ph = timer.phases[timer.i];
  if (!ph) return;
  const next = timer.phases[timer.i + 1];
  $('#timer').dataset.kind = ph.kind || 'steady';
  $('#timer-step').textContent = timer.phases.length > 1 ? `Fase ${timer.i + 1} de ${timer.phases.length}` : '';
  $('#timer-label').textContent = ph.label;
  $('#timer-next').textContent = next ? `Sigue: ${next.label}` : 'Última fase';
  $('#timer-clock').textContent = mmss(timer.left);
  $('#timer-fill').style.width = `${100 - (timer.left / (ph.sec * 1000)) * 100}%`;
  $('#timer-toggle').textContent = timer.running ? 'Pausa' : 'Seguir';
}

$('#timer-toggle').addEventListener('click', () => (timer.running ? pauseTimer() : resumeTimer()));
$('#timer-skip').addEventListener('click', nextPhase);
$('#timer-stop').addEventListener('click', stopTimer);
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible' && timer.running) keepAwake(true);
});

function markDone(path) {
  if (!state.current) return;
  setPath(state.current, path, true);
  saveCurrent();
  if (state.view === 'hoy') render();
}

/* =========================================================
   EVENTOS (delegación)
   ========================================================= */
view.addEventListener('input', e => {
  const el = e.target;
  const path = el.dataset.path;
  if (!path || !state.current) return;
  let value = el.type === 'checkbox' ? el.checked : el.value;
  if (el.type === 'number' || el.type === 'range') value = Number(value);
  setPath(state.current, path, value);
  saveCurrent();

  if (el.dataset.rerender) return render();
  if (el.type === 'checkbox') el.closest('.ex-row, .check.big')?.classList.toggle('done', el.checked);
  if (path === 'rpe') $('#rpe-val').textContent = value;
  const pct = progress(state.current);
  $('#pct').textContent = `${pct}%`;
  $('#pct-bar').style.width = `${pct}%`;
});

view.addEventListener('change', e => {
  if (e.target.id !== 'import') return;
  const file = e.target.files[0];
  if (!file) return;
  file.text().then(txt => {
    const data = JSON.parse(txt);
    const ids = new Set(state.history.map(h => h.id));
    const incoming = (data.history || []).filter(h => h && h.id && !ids.has(h.id));
    state.history.push(...incoming);
    state.videos = { ...state.videos, ...(data.videos || {}) };
    store.set(K.history, state.history);
    store.set(K.videos, state.videos);
    if (data.videos) touchMeta('videosAt');
    alert(`Importadas ${incoming.length} sesiones nuevas.`);
    render();
    scheduleSync();
  }).catch(() => alert('El archivo no es un respaldo válido.'));
});

document.addEventListener('click', e => {
  const jump = e.target.closest('[data-jump]');
  if (jump) {
    e.preventDefault();
    $(jump.getAttribute('href'))?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    return;
  }
  const btn = e.target.closest('[data-act]');
  if (!btn) return;
  const act = btn.dataset.act;
  const s = state.current;

  switch (act) {
    case 'start':
      state.current = newSession(btn.dataset.type);
      saveCurrent(); render(); window.scrollTo(0, 0);
      break;
    case 'timer-warmup':
      startTimer(WARMUP_PHASES, () => markDone('warmup'));
      break;
    case 'alt': {
      const { slot, id } = btn.dataset;
      if (!s || altOf(s, slot) === id) return;
      applyAlt(s, slot, id);
      saveCurrent(); render();
      break;
    }
    case 'hist-edit':
      state.editing = state.editing === btn.dataset.id ? null : btn.dataset.id;
      render();
      break;
    case 'hist-alt': {
      // Corrige qué alternativa se hizo en una sesión ya guardada. `editedAt` hace que
      // esta versión le gane a las copias viejas de los otros dispositivos al sincronizar.
      const { sid, slot, id } = btn.dataset;
      const h = state.history.find(x => x.id === sid);
      if (!h || altOf(h, slot) === id) return;
      applyAlt(h, slot, id);
      h.editedAt = new Date().toISOString();
      store.set(K.history, state.history); render();
      scheduleSync();
      break;
    }
    case 'timer-main':
      startTimer(mainPhases(s.type), () => markDone('main'));
      break;
    case 'timer-stretch': {
      const i = Number(btn.dataset.i);
      startTimer(STRETCHES[i].phases.map(p => ({ ...p, kind: 'easy' })), () => markDone(`stretch.${i}`));
      break;
    }
    case 'rest':
      startTimer([{ label: 'Descanso (30–45 s: saltá cuando estés listo)', sec: 45, kind: 'easy' }]);
      break;
    case 'info':
      $('#info-body').innerHTML = cardHTML(EX[btn.dataset.id], { editable: false });
      $('#info').showModal();
      break;
    case 'finish': {
      const pct = progress(s);
      if (pct < 100 && !confirm(`La sesión está al ${pct}%. ¿Guardarla igual?`)) return;
      state.history.push({ ...s, pct, finishedAt: new Date().toISOString() });
      store.set(K.history, state.history);
      // Recordar la última banda usada por ejercicio para la próxima sesión
      const last = store.get(K.last, {});
      [...s.a.flat(), ...s.b.flat()].forEach(x => { if (x.done && x.load) last[x.id] = x.load; });
      store.set(K.last, last);
      touchMeta('lastAt');
      state.current = null; saveCurrent(); stopTimer();
      location.hash = '#historial';
      scheduleSync();
      break;
    }
    case 'continue-stale':
      if (!s) return;
      s.ackDay = localDay(new Date()); saveCurrent(); render();
      break;
    case 'discard':
      if (!confirm('¿Descartar la sesión en curso?')) return;
      state.current = null; saveCurrent(); stopTimer(); render();
      break;
    case 'save-video': {
      const id = btn.dataset.id;
      const url = $(`#vid-${id}`).value.trim();
      if (url && !mediaHTML(url)) return alert('No reconozco ese link. Usá un link de YouTube/Shorts o una URL https de GIF/MP4.');
      if (url) state.videos[id] = url; else delete state.videos[id];
      store.set(K.videos, state.videos); touchMeta('videosAt'); render();
      $(`#ex-${id}`)?.scrollIntoView({ block: 'start' });
      scheduleSync();
      break;
    }
    case 'clear-video':
      delete state.videos[btn.dataset.id];
      store.set(K.videos, state.videos); touchMeta('videosAt'); render();
      scheduleSync();
      break;
    case 'delete':
      if (!confirm('¿Borrar esta sesión del historial?')) return;
      state.history = state.history.filter(h => h.id !== btn.dataset.id);
      state.deleted = [...new Set([...state.deleted, btn.dataset.id])];
      store.set(K.history, state.history); store.set(K.deleted, state.deleted); render();
      scheduleSync();
      break;
    case 'gh-connect': {
      const token = $('#gh-token').value.trim();
      if (!/^(github_pat_|ghp_)[A-Za-z0-9_]+$/.test(token)) return alert('Eso no parece un token de GitHub. Debería empezar con github_pat_ (o ghp_ si es clásico).');
      connectGitHub(token);
      break;
    }
    case 'gh-sync':
      sync();
      break;
    case 'gh-disconnect':
      if (confirm('¿Desconectar este dispositivo? Tus datos locales y el Gist no se borran.')) disconnectGitHub();
      break;
    case 'export': {
      const blob = new Blob([JSON.stringify({ version: 1, history: state.history, videos: state.videos }, null, 2)], { type: 'application/json' });
      const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: `rutina-respaldo-${localDay(new Date())}.json` });
      a.click(); URL.revokeObjectURL(a.href);
      break;
    }
  }
});

/* =========================================================
   SINCRONIZACIÓN CON GITHUB GIST
   - "Login" = token personal (fine-grained) con permiso Gists R/W.
   - Los datos viven en un Gist SECRETO con un archivo JSON.
   - Merge: historial por id (con tombstones para borrados);
            videos y bandas: gana el cambio más reciente.
   ========================================================= */
const GH_FILE = 'rutina-casa-data.json';
const GH_TOKEN_URL = 'https://github.com/settings/personal-access-tokens/new';
const gh = {
  cfg: store.get(K.gh, null), // { token, user, avatar, gistId, lastSync }
  status: 'off',              // off | syncing | ok | error | offline
  msg: '',
  busy: false,
  again: false,
  debounce: null
};

async function ghApi(path, opts = {}) {
  const res = await fetch(`https://api.github.com${path}`, {
    ...opts,
    cache: 'no-store',
    headers: {
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      Authorization: `Bearer ${gh.cfg.token}`,
      ...(opts.body ? { 'Content-Type': 'application/json' } : {})
    }
  });
  if (!res.ok) {
    const err = new Error(`GitHub respondió ${res.status}`);
    err.status = res.status;
    try { err.detail = (await res.json()).message; } catch { /* sin cuerpo */ }
    throw err;
  }
  return res.status === 204 ? null : res.json();
}

function setGh(status, msg = '') {
  gh.status = status;
  gh.msg = msg;
  drawSync();
  if (state.view === 'cuenta') render();
}

function drawSync() {
  const pill = $('#sync-pill');
  if (!pill) return;
  const labels = { off: 'Sin conectar', syncing: 'Sincronizando…', ok: 'Sincronizado', error: 'Error de sync', offline: 'Sin conexión' };
  const st = gh.cfg ? gh.status : 'off';
  pill.dataset.status = st;
  pill.textContent = gh.cfg && st === 'ok' ? `✓ @${gh.cfg.user}` : labels[st];
  pill.title = gh.msg || labels[st];
}

async function findOrCreateGist() {
  for (let page = 1; page <= 10; page++) {
    const list = await ghApi(`/gists?per_page=100&page=${page}`);
    const found = list.find(g => g.files && g.files[GH_FILE]);
    if (found) return found.id;
    if (list.length < 100) break;
  }
  const created = await ghApi('/gists', {
    method: 'POST',
    body: JSON.stringify({
      description: 'Rutina en Casa · datos de seguimiento (no borrar)',
      public: false,
      files: { [GH_FILE]: { content: '{}' } }
    })
  });
  return created.id;
}

function mergeData(remote) {
  const meta = store.get(K.meta, {});
  const rmeta = remote.meta || {};
  const deleted = [...new Set([...state.deleted, ...(remote.deleted || [])])];
  const del = new Set(deleted);
  const byId = new Map();
  // Si una sesión se corrigió, gana la versión editada más reciente (empate: la local).
  const ver = h => h.editedAt || '';
  [...(remote.history || []), ...state.history].forEach(h => {
    if (!h || !h.id || del.has(h.id)) return;
    const prev = byId.get(h.id);
    if (!prev || ver(h) >= ver(prev)) byId.set(h.id, h);
  });
  const newest = (key, localVal, remoteVal) =>
    remoteVal && (rmeta[key] || '') > (meta[key] || '') ? [remoteVal, rmeta[key]] : [localVal, meta[key] || rmeta[key]];
  const [videos, videosAt] = newest('videosAt', state.videos, remote.videos);
  const [lastLoad, lastAt] = newest('lastAt', store.get(K.last, {}), remote.lastLoad);
  const history = [...byId.values()].sort((a, b) => String(a.date || '').localeCompare(String(b.date || '')));

  // Sesión en curso: gana el cambio más reciente (incluido "se cerró" = null).
  const localAt = store.get(K.currentAt, '') || '';
  const remoteAt = remote.currentAt || '';
  let [current, currentAt] = remoteAt > localAt ? [remote.current ?? null, remoteAt] : [state.current, localAt];
  // Si ya se guardó o borró en algún dispositivo, no debe seguir abierta.
  if (current && (byId.has(current.id) || del.has(current.id))) current = null;

  return {
    history,
    deleted,
    videos,
    lastLoad,
    current,
    currentAt,
    meta: { videosAt, lastAt }
  };
}

const fingerprint = d => JSON.stringify([
  (d.history || []).map(h => `${h.id}@${h.editedAt || ''}`).sort(), [...(d.deleted || [])].sort(), d.videos || {}, d.lastLoad || {},
  d.currentAt || '', d.current?.id || null
]);

/** Aplica el merge en este dispositivo. Devuelve qué cambió para decidir si re-renderizar. */
function applyLocal(m) {
  const before = fingerprint({ history: state.history, deleted: state.deleted, videos: state.videos, lastLoad: store.get(K.last, {}) });
  const currentChanged = JSON.stringify(state.current) !== JSON.stringify(m.current);
  state.history = m.history;
  state.deleted = m.deleted;
  state.videos = m.videos;
  state.current = m.current;
  store.set(K.history, m.history);
  store.set(K.deleted, m.deleted);
  store.set(K.videos, m.videos);
  store.set(K.last, m.lastLoad);
  store.set(K.meta, m.meta);
  store.set(K.current, m.current);
  if (m.currentAt) store.set(K.currentAt, m.currentAt);
  const after = fingerprint({ ...m, currentAt: '', current: null });
  return { data: before !== after, current: currentChanged };
}

/**
 * Re-renderiza sin robarle el foco al usuario: si está escribiendo en un input
 * de la sesión, espera a que salga del campo.
 */
function safeRender() {
  const active = document.activeElement;
  if (active && view.contains(active) && /^(INPUT|TEXTAREA|SELECT)$/.test(active.tagName)) {
    active.addEventListener('blur', () => setTimeout(safeRender, 0), { once: true });
    return;
  }
  const y = window.scrollY;
  render();
  window.scrollTo(0, y);
}

async function sync() {
  if (!gh.cfg?.token) return;
  if (gh.busy) { gh.again = true; return; }
  if (!navigator.onLine) return setGh('offline', 'Sin conexión: se sincroniza cuando vuelva.');
  gh.busy = true;
  setGh('syncing', 'Sincronizando…');
  let changed = { data: false, current: false };
  try {
    if (!gh.cfg.gistId) { gh.cfg.gistId = await findOrCreateGist(); store.set(K.gh, gh.cfg); }
    const gist = await ghApi(`/gists/${gh.cfg.gistId}`);
    const file = gist.files?.[GH_FILE];
    let remote = {};
    if (file) {
      const txt = file.truncated ? await (await fetch(file.raw_url, { cache: 'no-store' })).text() : file.content;
      try { remote = JSON.parse(txt || '{}'); } catch { remote = {}; }
    }
    const merged = mergeData(remote);
    changed = applyLocal(merged);
    if (!file || fingerprint(remote) !== fingerprint(merged)) {
      const content = JSON.stringify({ version: 2, app: 'rutina-casa', updatedAt: new Date().toISOString(), ...merged }, null, 1);
      await ghApi(`/gists/${gh.cfg.gistId}`, { method: 'PATCH', body: JSON.stringify({ files: { [GH_FILE]: { content } } }) });
    }
    gh.cfg.lastSync = new Date().toISOString();
    store.set(K.gh, gh.cfg);
    setGh('ok', `Última sincronización: ${new Date(gh.cfg.lastSync).toLocaleString('es-AR')}`);
  } catch (err) {
    if (err.status === 401) setGh('error', 'El token no es válido o venció. Desconectá y volvé a conectar con uno nuevo.');
    else if (err.status === 403) setGh('error', 'El token no tiene permiso de Gists (lectura y escritura) o se alcanzó el límite de la API.');
    else if (err.status === 404) {
      gh.cfg.gistId = null; store.set(K.gh, gh.cfg); // el gist fue borrado: se recrea en el próximo intento
      setGh('error', 'No encontré el Gist de datos; se va a crear de nuevo en la próxima sincronización.');
    } else setGh('error', `No se pudo sincronizar (${err.detail || err.message}).`);
  } finally {
    gh.busy = false;
    if (gh.again) { gh.again = false; sync(); }
  }
  // La sesión se cerró en otro dispositivo: cortar el temporizador de esta.
  if (changed.current && !state.current) stopTimer();
  if (changed.current || changed.data) safeRender();
}

function scheduleSync() {
  if (!gh.cfg) return;
  clearTimeout(gh.debounce);
  gh.debounce = setTimeout(sync, 1500);
}

async function connectGitHub(token) {
  gh.cfg = { token };
  setGh('syncing', 'Verificando token…');
  try {
    const user = await ghApi('/user');
    gh.cfg = { token, user: user.login, avatar: user.avatar_url, gistId: null, lastSync: null };
    store.set(K.gh, gh.cfg);
    await sync();
  } catch (err) {
    gh.cfg = null;
    setGh('off', err.status === 401 ? 'Token inválido. Revisá que lo copiaste completo.' : `No se pudo conectar (${err.detail || err.message}).`);
    render();
  }
}

function disconnectGitHub() {
  gh.cfg = null;
  try { localStorage.removeItem(K.gh); } catch { /* nada */ }
  setGh('off', '');
  render();
}

window.addEventListener('online', scheduleSync);
document.addEventListener('visibilitychange', () => {
  if (!gh.cfg) return;
  // Al salir de la app (cambiar de pestaña, bloquear la pantalla) subir ya lo pendiente,
  // así la sesión está en el Gist cuando la abras en el otro dispositivo.
  if (document.visibilityState === 'hidden') {
    if (gh.debounce) { clearTimeout(gh.debounce); gh.debounce = null; sync(); }
    return;
  }
  const age = Date.now() - new Date(gh.cfg.lastSync || 0).getTime();
  if (age > 60_000) sync();
});

/* ---------- CUENTA ---------- */
function renderAccount() {
  if (!gh.cfg) {
    return `
      <section class="card">
        <h2>Conectar con GitHub</h2>
        <p class="muted">Tus sesiones se guardan en un <b>Gist secreto</b> de tu cuenta, y así ves lo mismo en el celular y en la compu.</p>
        <ol class="steps">
          <li>Iniciá sesión en github.com con la cuenta que vas a usar.</li>
          <li><a href="${GH_TOKEN_URL}" target="_blank" rel="noopener">Creá un token fine-grained</a>:
            <ul>
              <li><b>Token name:</b> rutina-casa</li>
              <li><b>Expiration:</b> la que prefieras (cuando venza, la app te avisa).</li>
              <li><b>Repository access:</b> Public repositories (no necesita repos).</li>
              <li><b>Permissions → Account → Gists:</b> <b>Read and write</b>. Nada más.</li>
            </ul>
          </li>
          <li>Copiá el token (empieza con <code>github_pat_</code>) y pegalo acá:</li>
        </ol>
        <div class="row gap">
          <input type="password" id="gh-token" placeholder="github_pat_..." autocomplete="off" spellcheck="false">
          <button class="btn" data-act="gh-connect">Conectar</button>
        </div>
        ${gh.msg ? `<p class="alert">${esc(gh.msg)}</p>` : ''}
      </section>
      <section class="card">
        <h3>Seguridad</h3>
        <ul class="small muted">
          <li>El token se guarda solo en este navegador (localStorage) y se envía únicamente a <code>api.github.com</code>.</li>
          <li>Con el permiso mínimo, el token solo puede leer y escribir gists: no toca tus repos ni tu cuenta.</li>
          <li>Si perdés el dispositivo, revocá el token en GitHub → Settings → Developer settings.</li>
        </ul>
      </section>`;
  }
  const c = gh.cfg;
  return `
    <section class="card">
      <div class="row gap">
        ${c.avatar ? `<img class="avatar" src="${esc(c.avatar)}" alt="">` : ''}
        <div>
          <h2>@${esc(c.user)}</h2>
          <p class="muted small">Conectado en este dispositivo</p>
        </div>
      </div>
      <p class="sync-state" data-status="${gh.status}">${esc(gh.msg || 'Listo para sincronizar.')}</p>
      ${c.gistId ? `<p class="small"><a href="https://gist.github.com/${esc(c.gistId)}" target="_blank" rel="noopener">Ver el Gist de datos ↗</a></p>` : ''}
      <div class="row gap">
        <button class="btn" data-act="gh-sync" ${gh.busy ? 'disabled' : ''}>⟳ Sincronizar ahora</button>
        <button class="btn ghost danger" data-act="gh-disconnect">Desconectar este dispositivo</button>
      </div>
    </section>
    <section class="card">
      <h3>Cómo funciona</h3>
      <ul class="small muted">
        <li>Se sincroniza al abrir la app, al volver a la pestaña, al recuperar conexión y cada vez que guardás o borrás una sesión o cambiás un video.</li>
        <li>Las sesiones se <b>unen</b> entre dispositivos (no se pisan). Lo que borrás en uno se borra en todos.</li>
        <li>La sesión en curso también se sincroniza: podés empezarla en la compu y seguirla en el celular. Si la tocás en los dos a la vez, gana el último cambio.</li>
        <li>Desconectar no borra tus datos locales ni el Gist.</li>
      </ul>
    </section>`;
}

/* =========================================================
   RUTEO POR HASH (funciona en GitHub Pages sin config)
   ========================================================= */
function route() {
  const v = location.hash.replace('#', '');
  state.view = ['hoy', 'ejercicios', 'historial', 'cuenta'].includes(v) ? v : 'hoy';
  render();
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', route);
route();
if (gh.cfg) sync();
