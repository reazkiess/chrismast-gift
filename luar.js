// Halaman rumah: keluar-masuk lewat pintu dan objek point-and-click.
const yard = document.getElementById("scene-yard");
const yardSay = document.getElementById("yard-say");
const yardView = yard.querySelector(".yard-view");
const yardStage = yard.querySelector(".yard-stage");
const YARD_LINES = {
  bench: ["Bangkunya dingin! Nanti duduk berdua aja biar anget heheheh.", "Duduk di luar dingin banget yaa."],
  snowman: ["Liat deh, ada manusia salju, di kadudampit ada ga? WKWKWK", "Do you wanna build a snowmann.", "Olaf???."],
  tree: ["Bagusan pohon yang di dalem yaaa", "Kadonya banyak banget. Tapi kado dari aku udah dibuka tadi kan heheh"],
  mail: ["Kotak suratnya kosong... soalnya suratnya udah sampe ke kamu ♡", "Ting! Ada kiriman hug buat Wadaa."]
};
const EFFECTS = { bench: "❄", snowman: "♥", tree: "✦", mail: "💌" };
const turn = {};

// salju terpisah dari gambar latar
for (let i = 0; i < 45; i++) {
  const flake = document.createElement("i");
  flake.style.cssText = `left:${Math.random() * 100}%;scale:${Math.random() > .7 ? 1.5 : 1};animation-duration:${9 + Math.random() * 9}s;animation-delay:-${Math.random() * 18}s`;
  yard.querySelector(".yard-snow").append(flake);
}

function yardTalk(text, done) {
  clearTimeout(yardSay.hider);
  speak(yardSay, text, done || (() => { yardSay.hider = later(3500, () => yardSay.hidden = true); }));
}
yardSay.addEventListener("click", () => yardSay.finish && yardSay.finish());

function fadePixel() {
  const fade = document.querySelector(".pxfade");
  fade.classList.remove("go"); void fade.offsetWidth; fade.classList.add("go");
}
function aimAtDoor() {
  document.querySelector(".cam").style.transformOrigin =
    `${doorway.offsetLeft + doorway.offsetWidth / 2}px ${doorway.offsetTop + doorway.offsetHeight / 2}px`;
}

function goOutside() {
  stage = "busy";
  stand();
  room.classList.add("to-door");
  clearTimeout(say.hider);
  hush();
  chime();
  aimAtDoor();
  room.classList.add("door-open");
  later(900, () => room.classList.add("leaving"));
  later(2300, () => {
    fadePixel();
    room.classList.replace("active", "away");
    yard.classList.add("active");
    walkYard("door", true);
    later(400, () => walkYard("path"));
    // layar tegak: geser supaya pintu ada di tengah (bisa digeser untuk melihat sekeliling)
    yardView.scrollLeft = yardStage.offsetWidth * .34 - yardView.clientWidth / 2;
    yardView.scrollTop = yardView.scrollHeight;
    stage = "yard";
    if (yardView.scrollWidth > yardView.clientWidth + 4) yardTalk("Geser ke samping buat lihat sekeliling, yaa!");
  });
}

function goInside() {
  stage = "busy";
  walkYard("door");
  chime();
  yardStage.classList.add("entering");
  later(900, () => {
    fadePixel();
    clearTimeout(yardSay.hider);
    clearInterval(yardSay.timer);
    yardSay.hidden = true;
    yard.classList.remove("active");
    yardStage.classList.remove("entering");
    room.classList.replace("away", "active");
    aimAtDoor();
    later(100, () => room.classList.remove("leaving", "to-door"));
    later(1600, () => { room.classList.remove("door-open"); stage = "free"; });
  });
}

yardStage.addEventListener("click", event => {
  const spot = event.target.closest("button");
  if (!spot || stage !== "yard") return;
  const name = spot.dataset.spot;
  if (name === "santa") { chime(); return yardTalk(pickLine()); }
  walkYard(name);
  if (name === "door") {
    stage = "busy";
    return yardTalk("Masuk lagi yu, di dalem lebih anget", () => later(1200, goInside));
  }
  turn[name] = (turn[name] ?? -1) + 1;
  yardTalk(YARD_LINES[name][turn[name] % YARD_LINES[name].length]);
  chime();
  for (let i = 0; i < 5; i++) {
    const bit = document.createElement("span");
    bit.className = "yard-bit";
    bit.textContent = EFFECTS[name];
    bit.style.cssText = `left:${spot.offsetLeft + Math.random() * spot.offsetWidth * .8}px;top:${spot.offsetTop + Math.random() * spot.offsetHeight * .5}px;animation-delay:${i * .12}s;opacity:0`;
    yardStage.append(bit);
    later(2000, () => bit.remove());
  }
});
