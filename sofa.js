// Mesin percakapan sofa. Materi dialog ada di percakapan.js.
const sofa = document.createElement("button");
sofa.type = "button";
sofa.className = "sofa-hit";
sofa.setAttribute("aria-label", "Ajak Santa ngobrol di sofa");
cameraLayer.append(sofa);
const shade = document.createElement("div");
shade.className = "sofa-shade";
room.append(shade);

const SAVE = "sofaKikim";
let memo = { n: 0, last: "", done: [] };
try { Object.assign(memo, JSON.parse(localStorage.getItem(SAVE))); } catch (e) {}
const keep = () => { try { localStorage.setItem(SAVE, JSON.stringify(memo)); } catch (e) {} };
let session = 0; // timer dari sesi lama diabaikan
const wait = (ms, fn) => { const id = session; later(ms, () => id === session && fn()); };
const box = document.getElementById("choices");
const opts = document.getElementById("opts");
const talking = () => room.classList.contains("chatting");

function stand() { // dipakai saat Santa keluar rumah
  room.classList.remove("sitting", "seated");
}
function frame() { // posisi duduk di tengah sofa + arah kamera
  const couch = room.querySelector(".couch"), cam = cameraLayer;
  const W = cam.offsetWidth, H = cam.offsetHeight, small = innerWidth <= 700;
  const x = couch.offsetLeft + couch.offsetWidth / 2;
  const seat = H - couch.offsetTop - couch.offsetHeight * .6;
  const h = H * (small ? .23 : .36);
  room.style.setProperty("--sx", x + "px");
  room.style.setProperty("--sh", h + "px");
  room.style.setProperty("--sb", seat - h * .23 + "px");
  if (!talking()) return;
  const s = small ? 1.5 : 1.7, y = H - seat - h * .3;
  const tx = Math.min(0, Math.max(W * (1 - s), W / 2 - x * s));
  const ty = Math.min(0, Math.max(H * (1 - s), H * (small ? .4 : .48) - y * s));
  cam.style.transformOrigin = "0 0";
  cam.style.transform = `translate(${tx}px,${ty}px) scale(${s})`;
  shade.style.setProperty("--fx", x * s + tx + "px");
  shade.style.setProperty("--fy", y * s + ty + "px");
}
addEventListener("resize", () => { if (room.classList.contains("sitting")) frame(); });

function line(text, done) {
  say.classList.remove("out");
  talk(text, done);
}
function lines(list, done) {
  const [first, ...rest] = list;
  line(first, () => wait(1200 + first.length * 25, () => rest.length ? lines(rest, done) : done()));
}
function choose(items) { // items: [teks, aksi]
  document.getElementById("q").hidden = true;
  opts.replaceChildren(...items.map(([text, action], i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = items.length > 2 ? `${"ABCD"[i] || "•"}. ${text}` : text;
    b.onclick = () => {
      if (opts.classList.contains("locked")) return; // cegah klik ganda
      opts.classList.add("locked");
      b.classList.add("picked");
      chime();
      wait(350, () => { box.hidden = true; action(); });
    };
    return b;
  }));
  opts.classList.remove("locked");
  box.hidden = false;
}
function ask(node, finish) {
  line(node.santa, () => choose(node.pilihan.map(([text, reply, next]) => [text, () => {
    react("cheer");
    lines(reply, () => next ? ask(next, finish) : finish());
  }])));
}
function pick() {
  const open = PERCAKAPAN.filter(p => !(p.sekali && memo.done.includes(p.id)) && memo.n >= (p.min || 0));
  const first = open.find(p => p.pertama && !memo.n) || open.find(p => p.sekali);
  if (first) return first;
  const pool = open.filter(p => p.id !== memo.last);
  return pool[Math.random() * pool.length | 0] || open[0];
}
function converse() {
  const topic = pick();
  ask(topic, () => {
    memo.n++; memo.last = topic.id;
    if (topic.sekali) memo.done.push(topic.id);
    keep(); // tersimpan hanya kalau percakapannya selesai
    choose([["Ngobrol lagi yu", converse], ["Udah dulu ya, aku mau liat sekitar.", goodbye]]);
  });
}
function goodbye() {
  session++;
  box.hidden = true;
  line(PENUTUP[Math.random() * PENUTUP.length | 0], () => wait(2200, close));
}
function close() {
  say.classList.add("out");
  room.classList.remove("chatting");
  cameraLayer.style.transform = "";
  wait(1800, () => {
    say.hidden = true;
    say.classList.remove("out");
    document.getElementById("q").hidden = false;
    stage = "free";
    sofa.focus({ preventScroll: true });
  });
}
sofa.addEventListener("click", () => {
  if (stage !== "free") return;
  stage = "talk"; // kunci interaksi lain sampai percakapan selesai
  session++;
  clearTimeout(say.hider);
  hush();
  chime();
  const seated = room.classList.contains("seated");
  frame();
  room.classList.add("sitting");
  wait(seated ? 0 : 2800, () => { // jalan dulu, baru duduk
    room.classList.add("seated");
    wait(seated ? 0 : 500, () => {
      room.classList.add("chatting");
      frame();
      wait(1900, converse); // dialog muncul setelah kamera berhenti
    });
  });
});
shade.addEventListener("click", () => say.finish && say.finish());
addEventListener("keydown", e => { if (e.key === "Escape" && talking() && !say.hidden) goodbye(); });
