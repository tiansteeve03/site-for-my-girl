// ---------- Navigation entre écrans ----------
function showScreen(id) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
  window.scrollTo({ top: 0 });
}

document.querySelectorAll("[data-next]").forEach(btn => {
  btn.addEventListener("click", () => showScreen(btn.dataset.next));
});

// ---------- Cœurs qui flottent en fond ----------
const heartsLayer = document.getElementById("hearts");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function spawnHeart() {
  const h = document.createElement("span");
  h.className = "heart";
  h.textContent = "♥";
  h.style.left = Math.random() * 100 + "vw";
  h.style.fontSize = 14 + Math.random() * 26 + "px";
  h.style.animationDuration = 7 + Math.random() * 6 + "s";
  heartsLayer.appendChild(h);
  setTimeout(() => h.remove(), 14000);
}

if (!reduceMotion) setInterval(spawnHeart, 700);

// ---------- Le bouton "Non" qui s'échappe ----------
const btnNo = document.getElementById("btn-no");
const btnYes = document.getElementById("btn-yes");
let yesScale = 1;

function dodge() {
  const dx = (Math.random() - 0.5) * Math.min(window.innerWidth - 120, 300);
  const dy = (Math.random() - 0.5) * 160;
  btnNo.style.transform = `translate(${dx}px, ${dy}px)`;
  yesScale = Math.min(yesScale + 0.12, 1.7);
  btnYes.style.transform = `scale(${yesScale})`;
}

btnNo.addEventListener("pointerenter", dodge);
btnNo.addEventListener("click", e => { e.preventDefault(); dodge(); });

// ---------- "Oui" : explosion de cœurs puis les films ----------
function burstHearts(x, y) {
  for (let i = 0; i < 28; i++) {
    const b = document.createElement("span");
    b.className = "burst";
    b.textContent = "♥";
    b.style.left = x + "px";
    b.style.top = y + "px";
    b.style.color = i % 2 ? "#ff7a9c" : "#ffe0b0";
    b.style.fontSize = 16 + Math.random() * 20 + "px";
    const angle = Math.random() * Math.PI * 2;
    const dist = 90 + Math.random() * 160;
    b.style.setProperty("--dx", Math.cos(angle) * dist + "px");
    b.style.setProperty("--dy", Math.sin(angle) * dist + "px");
    document.body.appendChild(b);
    setTimeout(() => b.remove(), 1300);
  }
}

btnYes.addEventListener("click", e => {
  burstHearts(e.clientX, e.clientY);
  setTimeout(() => showScreen("screen-choice"), 900);
});

// ---------- Choix des 3 vidéos ----------
const cards = document.querySelectorAll(".card");
const player = document.getElementById("player");
const playerTitle = document.getElementById("player-title");
const finalVideo = document.getElementById("final-video");
const btnFinal = document.getElementById("btn-final");
let current = null;

cards.forEach(card => {
  card.addEventListener("click", () => {
    current = card;
    playerTitle.textContent = card.dataset.title;
    player.src = card.dataset.video;
    showScreen("screen-player");
    player.play().catch(() => {});
  });
});

// Une vidéo compte comme "vue" dès qu'elle est lancée
player.addEventListener("play", () => {
  if (current) { current.classList.add("seen"); }
});

document.getElementById("btn-back").addEventListener("click", () => {
  player.pause();
  showScreen("screen-choice");
});

// ---------- Vidéo finale ----------
btnFinal.addEventListener("click", () => showScreen("screen-final"));

document.getElementById("btn-back-final").addEventListener("click", () => {
  finalVideo.pause();
  showScreen("screen-choice");
});