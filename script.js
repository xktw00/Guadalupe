/* =========================
   Configura aquí tus mensajes
   ========================= */
const mensajes = [
  "En este año y pico que nos conocemos, quiero agradecerte por estar ahí para mí y por ser mi amiga.",
  "Eres una gran persona: auténtica, noble y divertida. 🌟",
  "Me haces reír cuando lo necesito y me escuchas cuando más importa. Gracias.",
  "Cada recuerdo contigo vale oro. Que tus 13 vengan llenos de cosas bonitas. ✨",
  ,
  "Te quiero mucho, ¡Feliz cumpleaños! 🎂🎉"
];

// Nombre visible (por si quieres cambiarlo fácil)
const NOMBRE = "Guadalupe";

/* =========================
   Lógica de UI
   ========================= */
const tw = document.getElementById("typewriter");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const confettiBtn = document.getElementById("confettiBtn");
const dots = document.getElementById("dots");

// Pon el nombre en el título (por si editas NOMBRE)
document.querySelectorAll(".name").forEach(el => el.textContent = NOMBRE);

// Puntos indicadores
mensajes.forEach((_, i) => {
  const dot = document.createElement("span");
  if (i === 0) dot.classList.add("active");
  dots.appendChild(dot);
});

let index = 0;
let typingTimeout;
let isTyping = false;

function setActiveDot(i){
  [...dots.children].forEach((d, k) => {
    d.classList.toggle("active", k === i);
  });
}

function typeWriter(text, i = 0){
  isTyping = true;
  tw.innerHTML = ""; // limpiar si venimos de otro mensaje
  clearTimeout(typingTimeout);
  const speed = 28; // ms por carácter
  function step(){
    tw.textContent = text.slice(0, i);
    if (i < text.length){
      i++;
      typingTimeout = setTimeout(step, speed);
    } else {
      isTyping = false;
    }
  }
  step();
}

function showMessage(i){
  index = (i + mensajes.length) % mensajes.length;
  setActiveDot(index);
  typeWriter(mensajes[index]);
}

prevBtn.addEventListener("click", () => {
  if (isTyping) return;
  showMessage(index - 1);
});

nextBtn.addEventListener("click", () => {
  if (isTyping) return;
  showMessage(index + 1);
});

// Auto-avanzo suave luego de escribir
let auto = setInterval(() => {
  if (!isTyping){
    showMessage(index + 1);
  }
}, 7000);

// Iniciar
showMessage(0);

/* =========================
   Confeti en Canvas (sin librerías)
   ========================= */
const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");
let W, H;

function resize(){
  W = canvas.width = window.innerWidth;
  H = canvas.height = window.innerHeight;
}
resize();
window.addEventListener("resize", resize);

const COLORS = ["#8b5cf6", "#f97316", "#10b981", "#3b82f6", "#f43f5e", "#f59e0b"];
let pieces = [];
let isBursting = false;

function spawnConfetti(count = 160){
  for (let i=0; i<count; i++){
    pieces.push({
      x: Math.random()*W,
      y: -20,
      w: 6 + Math.random()*6,
      h: 10 + Math.random()*10,
      vx: -2 + Math.random()*4,
      vy: 2 + Math.random()*3,
      rot: Math.random()*Math.PI,
      vr: (-0.2 + Math.random()*0.4),
      color: COLORS[(Math.random()*COLORS.length)|0],
      opacity: .9
    });
  }
}

function tick(){
  ctx.clearRect(0,0,W,H);
  for (let p of pieces){
    p.x += p.vx;
    p.y += p.vy;
    p.rot += p.vr;
    p.vy += 0.03; // gravedad
    p.opacity -= 0.004;
    if (p.opacity <= 0) continue;

    ctx.save();
    ctx.globalAlpha = Math.max(0, p.opacity);
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.w/2, -p.h/2, p.w, p.h);
    ctx.restore();
  }
  // limpiar los que se fueron
  pieces = pieces.filter(p => p.opacity > 0 && p.y < H + 40);
  requestAnimationFrame(tick);
}
tick();

confettiBtn.addEventListener("click", () => {
  spawnConfetti(220);
  // pequeño “estallido” doble
  setTimeout(() => spawnConfetti(120), 180);
  if (!isBursting){
    isBursting = true;
    setTimeout(() => isBursting = false, 800);
  }
});

/* =========================
   Accesibilidad / teclado
   ========================= */
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") nextBtn.click();
  if (e.key === "ArrowLeft") prevBtn.click();
  if (e.key.toLowerCase() === "c") confettiBtn.click();
});
