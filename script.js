/* ===================================================
   PREGUNTAS: edita aquí cualquier texto.
   p = pregunta, o = opciones
=================================================== */
const PREGUNTAS = [
  { p: "Sobreviviste a los finales del instituto. ¿Cuántas horas dormiste en promedio esta última semana?",
    o: ["¿Qué es dormir?", "3 horas y pura fe", "Lo justo para no desmayarme", "Prefiero no responder"] },
  { p: "Cuando el programa de diseño se cierra sin guardar a las 11 p.m., tu reacción es:",
    o: ["Llorar en silencio", "Mirar el techo replanteándome la vida", "Llamar a mi soporte técnico personal", "Todas las anteriores"] },
  { p: "¿Cuál fue tu combustible oficial para aguantar estas semanas de entregas?",
    o: ["Café / gaseosa a la vena", "Snacks a escondidas", "Puras ganas de que acabe el ciclo", "Música de EXO de fondo"] },
  { p: "Ahora que ya pasó lo peor, ¿qué es lo primero que merece tu cerebro?",
    o: ["Dormir 15 horas seguidas", "Comer algo riquísimo sin culpa", "Desconectarme del mundo"] },
  { p: "Hablando de nosotros, ¿quién te hace reír más cuando estás a punto de colapsar?",
    o: ["Tú, obvio", "Los memes de gatitos", "El chico que programó esta página", "A y C son la misma persona"] },
  { p: "Si tuvieras que calificar mi trabajo como \u201cnovio en semana de finales\u201d, ¿qué nota me pones?",
    o: ["20/20, excelente servicio", "19/20, faltó más comida", "Aprobado con honores", "Te salvaste por hacer este test"] },
  { p: "¿Cuál es nuestro plan infalible para recargar energías juntos?",
    o: ["Maratón de pelis o series", "Salir a comer algo rico", "No hacer absolutamente nada juntos", "Cualquier plan contigo"] },
  { p: "Seamos honestos: ¿quién se demora más en elegir qué ver o qué comer cuando salimos?",
    o: ["Toshita (el buen gusto toma tiempo)", "Yosh", "Empate técnico de 40 minutos", "Al final siempre ganamos los dos"] },
  { p: "Del 1 al 10, ¿qué tanto te mereces descansar y relajarte por todo el esfuerzo de este ciclo?",
    o: ["Un 10 rotundo", "Un 1000", "Con dormir soy feliz", "¡Me merezco el mundo!"] },
  { p: "Última pregunta (sin nota, cero presión): ¿Cuál sería la MEJOR terapia anti-estrés del universo ahora mismo?",
    o: ["Dormir una semana entera", "Ir al concierto de SUHO en Lima a gritar hasta quedarme sin voz", "Borrar todos los archivos Final_Final_v3_AHORASI", "Un viaje sin internet"] }
];

/* Líneas de la terminal (editables) */
const LINEAS = [
  "> ANALIZANDO RESULTADOS DE TAMARA...",
  "> ESTRÉS DETECTADO: 999% (SOBREVIVIENTE DE FINALES)",
  "> DIAGNÓSTICO: NECESITA TERAPIA URGENTE.",
  "> EJECUTANDO REGALO REAL..."
];

const $ = (id) => document.getElementById(id);
const esperar = (ms) => new Promise((r) => setTimeout(r, ms));
let actual = 0;
let bloqueado = false;

function mostrar(id) {
  document.querySelectorAll(".pantalla").forEach((s) => s.classList.toggle("activa", s.id === id));
  window.scrollTo(0, 0);
}

/* ===== Quiz ===== */
function progreso(respondidas) {
  $("contador").textContent = `${actual + 1}/${PREGUNTAS.length}`;
  $("desestres").textContent = `Desestrés ${respondidas * 10}%`;
  $("relleno").style.width = `${respondidas * 10}%`;
}

function pintar() {
  const { p, o } = PREGUNTAS[actual];
  $("pregunta").textContent = p;
  $("opciones").replaceChildren(...o.map((texto) => {
    const b = document.createElement("button");
    b.className = "opcion";
    b.textContent = texto;
    b.onclick = () => elegir(b);
    return b;
  }));
  progreso(actual);
}

async function elegir(boton) {
  if (bloqueado) return;
  document.querySelectorAll(".opcion").forEach((b) => b.classList.toggle("elegida", b === boton));
  progreso(actual + 1);

  // En la última pregunta aparece el botón final
  if (actual === PREGUNTAS.length - 1) {
    $("btnAnalizar").hidden = false;
    $("btnAnalizar").scrollIntoView({ behavior: "smooth", block: "nearest" });
    return;
  }
  bloqueado = true;
  await esperar(350);
  $("tarjetaPregunta").classList.add("saliendo");
  await esperar(250);
  actual++;
  pintar();
  $("tarjetaPregunta").classList.remove("saliendo");
  $("pregunta").focus({ preventScroll: true });
  bloqueado = false;
}

$("btnEmpezar").onclick = () => { pintar(); mostrar("quiz"); };

/* ===== Música: MP3 local con fade-in ===== */
function reproducirMusica() {
  const audio = $("musica");
  if (!audio) return;

  audio.volume = 0;
  const promesa = audio.play();

  if (promesa !== undefined) {
    promesa.then(() => {
      // Sube el volumen poco a poco (fade-in)
      const subir = setInterval(() => {
        if (audio.volume < 0.95) {
          audio.volume = Math.min(1, audio.volume + 0.05);
        } else {
          audio.volume = 1;
          clearInterval(subir);
        }
      }, 120);
    }).catch((err) => {
      console.warn("No se pudo reproducir el audio:", err);
    });
  }
}

/* ===== Falso análisis + glitch ===== */
$("btnAnalizar").onclick = async () => {
  $("btnAnalizar").disabled = true;
  reproducirMusica();
  mostrar("analisis");
  await esperar(1500);

  document.body.classList.add("glitch");
  navigator.vibrate?.([120, 60, 120, 60, 250]);
  await esperar(900);
  document.body.classList.remove("glitch");
  document.body.classList.add("oscuro");
  $("cargando").hidden = true;

  for (const linea of LINEAS) {
    for (const letra of linea) {
      $("terminal").textContent += letra;
      await esperar(15);
    }
    $("terminal").textContent += "\n";
    await esperar(250);
  }
  await esperar(900);
  mostrar("revelacion");
  iniciarFuegos();
};

/* ===== Imagen faltante ===== */
function sinImagen() {
  $("imgTicket").hidden = true;
  $("ticket").classList.add("sin-imagen");
  $("ticket").insertAdjacentText("afterbegin", "🎫 SUHO en Lima");
}
const img = $("imgTicket");
if (img.complete && !img.naturalWidth) sinImagen();
else img.onerror = sinImagen;

/* ===== Efecto 3D (mouse y dedo) ===== */
const ticket = $("ticket");
function inclinar(e) {
  const r = ticket.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5;
  const y = (e.clientY - r.top) / r.height - 0.5;
  ticket.style.setProperty("--ry", `${x * 22}deg`);
  ticket.style.setProperty("--rx", `${-y * 22}deg`);
}
function enderezar() {
  ticket.style.setProperty("--rx", "0deg");
  ticket.style.setProperty("--ry", "0deg");
}
ticket.addEventListener("pointermove", inclinar);
ticket.addEventListener("pointerdown", inclinar);
["pointerleave", "pointerup", "pointercancel"].forEach((ev) => ticket.addEventListener(ev, enderezar));

/* ===== Fuegos artificiales ===== */
function iniciarFuegos() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const canvas = $("fuegos");
  const ctx = canvas.getContext("2d");
  const COLORES = ["#e8ecf5", "#6fb7ff", "#4f7dff", "#ffd36e", "#fff1b8"];
  const MAX = innerWidth < 600 ? 260 : 600; // límite para no dar lag
  let chispas = [];
  let ultimo = 0;

  function ajustar() {
    const dpr = Math.min(devicePixelRatio || 1, 1.5);
    canvas.width = innerWidth * dpr;
    canvas.height = innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function explotar() {
    const x = innerWidth * (0.1 + Math.random() * 0.8);
    const y = innerHeight * (0.08 + Math.random() * 0.5);
    const color = COLORES[Math.floor(Math.random() * COLORES.length)];
    for (let i = 0; i < 46 && chispas.length < MAX; i++) {
      const ang = Math.random() * Math.PI * 2;
      const vel = 1 + Math.random() * 3.5;
      chispas.push({ x, y, vx: Math.cos(ang) * vel, vy: Math.sin(ang) * vel, vida: 1, color });
    }
  }

  function animar(t) {
    if (t - ultimo > 550) { explotar(); ultimo = t; }
    // Desvanece el cuadro anterior para dejar estela
    ctx.globalCompositeOperation = "destination-out";
    ctx.globalAlpha = 1;
    ctx.fillStyle = "rgba(0,0,0,.22)";
    ctx.fillRect(0, 0, innerWidth, innerHeight);
    ctx.globalCompositeOperation = "lighter";
    chispas = chispas.filter((c) => c.vida > 0);
    for (const c of chispas) {
      c.x += c.vx;
      c.y += c.vy;
      c.vx *= 0.98;
      c.vy = c.vy * 0.98 + 0.035; // gravedad
      c.vida -= 0.014;
      ctx.globalAlpha = Math.max(c.vida, 0);
      ctx.fillStyle = c.color;
      ctx.fillRect(c.x, c.y, 2.6, 2.6);
    }
    requestAnimationFrame(animar);
  }

  ajustar();
  addEventListener("resize", ajustar);
  requestAnimationFrame(animar);
}

/* ===== Modal ===== */
$("btnReclamar").onclick = () => $("modal").showModal();
$("btnCerrar").onclick = () => $("modal").close();
