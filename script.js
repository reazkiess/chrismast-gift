// Cerita berbasis objek. Tahap: door -> greet -> offer -> tree -> gift -> reveal -> letter -> hug -> end
const scenes = [...document.querySelectorAll(".scene")];
const room = document.getElementById("scene-room");
const say = document.getElementById("say");
const thought = document.getElementById("thought");
const santa = document.querySelector(".santa");
const santaImg = santa.querySelector("img");
const doorway = document.getElementById("doorway");
const present = document.getElementById("present");
const envelope = document.getElementById("show-letter");
const later = (ms, fn) => setTimeout(fn, ms);
let stage = "door";

/* ---------- Salju ---------- */
(() => {
  const layer = document.querySelector(".snow");
  for (let i = 0; i < (innerWidth < 700 ? 34 : 58); i++) {
    const flake = document.createElement("span");
    flake.className = "snowflake";
    flake.textContent = Math.random() > .7 ? "✦" : "•";
    flake.style.cssText = `left:${Math.random() * 100}%;font-size:${Math.random() * 7 + 4}px;animation-duration:${Math.random() * 9 + 8}s;animation-delay:-${Math.random() * 18}s`;
    layer.appendChild(flake);
  }
})();

/* ---------- Sistem dialog (Santa & Wadaa) ---------- */
function speak(box, text, done) {
  const out = box.querySelector("p");
  clearInterval(box.timer);
  clearTimeout(box.hider);
  const chars = Array.from(text);
  let n = 0;
  const draw = () => {
    const shown = document.createElement("span"), rest = document.createElement("span");
    shown.textContent = chars.slice(0, n).join("");
    rest.textContent = chars.slice(n).join("");
    rest.style.visibility = "hidden"; // ukuran bubble tetap selama mengetik
    out.replaceChildren(shown, rest);
  };
  box.finish = () => {
    if (box.classList.contains("done")) return;
    clearInterval(box.timer);
    n = chars.length; draw();
    box.classList.add("done");
    if (done) done();
  };
  box.classList.remove("done", "pop");
  box.hidden = false;
  draw();
  void box.offsetWidth;
  box.classList.add("pop");
  box.timer = setInterval(() => { n++; draw(); if (n >= chars.length) box.finish(); }, 34);
}
const talk = (text, done) => speak(say, text, done);
function hush() {
  [say, thought].forEach(box => { clearInterval(box.timer); box.hidden = true; });
}
[say, thought].forEach(box => box.addEventListener("click", () => box.finish && box.finish()));

function follow() {
  if (!say.hidden) {
    const s = santaImg.getBoundingClientRect(), half = say.offsetWidth / 2, center = s.left + s.width / 2;
    const x = Math.min(Math.max(center, half + 8), innerWidth - half - 8);
    say.style.left = x - half + "px";
    say.style.top = Math.max(8, s.top - say.offsetHeight - 16) + "px";
    say.style.setProperty("--tail", Math.min(Math.max(center - x + half, 24), half * 2 - 24) + "px");
  }
  requestAnimationFrame(follow);
}
requestAnimationFrame(follow);

/* ---------- Bunyi ---------- */
function tones(list, freqSlide) {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    list.forEach(([freq, at, vol]) => {
      const osc = ctx.createOscillator(), gain = ctx.createGain(), t = ctx.currentTime + at;
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(vol, t);
      gain.gain.exponentialRampToValueAtTime(.001, t + .25);
      osc.connect(gain).connect(ctx.destination);
      osc.start(t); osc.stop(t + .3);
    });
    later(1500, () => ctx.close());
  } catch (e) { /* tanpa suara pun cerita tetap jalan */ }
}
const knock = () => tones([[110, 0, .5], [110, .35, .5], [110, .7, .5]]);
const chime = () => tones([[784, 0, .08], [1175, .1, .06]]);

/* ---------- Posisi pintu ---------- */
function atDoor() {
  const height = santa.offsetHeight;
  room.style.setProperty("--dx", doorway.offsetLeft + doorway.offsetWidth / 2 + "px");
  room.style.setProperty("--ds", Math.min(doorway.offsetWidth * .98 / (santaImg.offsetWidth || height * .75), doorway.offsetHeight * .8 / height));
}
atDoor();
santaImg.addEventListener("load", atDoor);
addEventListener("resize", atDoor);

/* ---------- Objek interaktif ---------- */
function ready(node, next, label) {
  stage = next;
  node.classList.add("ready");
  node.tabIndex = 0;
  node.setAttribute("role", "button");
  node.setAttribute("aria-label", label);
}
function used(node) {
  node.classList.remove("ready");
  node.tabIndex = -1;
  chime();
}

function greet() {
  stage = "busy";
  talk("HO HO HOOO! Surpriseee! it's meee KIKIIMMM", () => ready(santa, "greet", "Ajak Santa bicara"));
}

const santaActions = {
  greet() {
    talk("Your Favorite Person akhirnya sampeee yaaa WKWKWK. eitsss, tapi aku ga dateng dengan tangan kosong! aku bawain sesuatu yang spesial buat kamu.", () => {
      room.classList.add("offering");
      ready(santa, "offer", "Terima bawaan Santa");
    });
  },
  offer() {
    hush();
    room.classList.remove("offering", "idle");
    room.dataset.step = "tree";
    later(2000, () => room.classList.add("idle", "planted"));
    [1, 2, 3].forEach(n => later(2000 + n * 600, () => room.classList.add("lit" + n)));
    later(4200, () => talk("Ini pohon Natalnya, Tapi liat deehh itu isinya apa heheheh.", () => ready(santa, "tree", "Lanjut bicara dengan Santa")));
  },
  tree() {
    room.classList.add("gifted");
    talk("Yang ini khusus buat kamu, Sayang.", () => ready(present, "gift", "Buka kotak hadiah"));
  },
  hug() {
    talk("I love you, Sayang. Semoga kamu suka yaaa ♡", () => later(3500, enterFree));
    for (let i = 0; i < 22; i++) later(i * 100, () => {
      const heart = document.createElement("span");
      heart.className = "heart";
      heart.textContent = "♥";
      heart.style.left = Math.random() * 92 + "%";
      document.body.append(heart);
      later(3300, () => heart.remove());
    });
    stage = "end";
  }
};
function touchSanta() {
  if (stage === "free") return chatter();
  if (!santa.classList.contains("ready") || !santaActions[stage]) return;
  const action = santaActions[stage];
  used(santa);
  action();
}
function readyHug() {
  // peluk baru aktif setelah semua bagian surat tampil
  if (stage === "note-open" && !document.querySelector(".letter-inner .later")) ready(santa, "hug", "Peluk Santa");
}

envelope.addEventListener("click", () => {
  if (stage !== "note-available") return;
  stage = "note-open";
  used(envelope);
  document.getElementById("reveal").hidden = true;
  room.classList.remove("idle");
  room.dataset.step = "read";
  document.getElementById("scene-letter").classList.add("active");
  document.getElementById("open-letter").click(); // masih dalam sentuhan pengguna, jadi audio boleh diputar
  later(30000, readyHug);
});
document.getElementById("open-letter").addEventListener("click", event => {
  document.getElementById("letter").classList.add("open");
  event.currentTarget.hidden = true;
});

santa.addEventListener("click", touchSanta);
santa.addEventListener("keydown", e => {
  if (e.key === "Enter" || e.key === " ") { e.preventDefault(); touchSanta(); }
});
