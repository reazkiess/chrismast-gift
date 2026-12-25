// Mode eksplorasi bebas (setelah surat): obrolan Santa, close-up pohon, dan polaroid.
const CHATTER = [
  "Mau ngobrol sama aku bukan?",
  "Jangan lupa liat pohonnya yaaa",
  "Aku betah banget di rumah kamu WKWKWK.",
  "Eh, kamu laper ga sii??",
  "HOHOHO! kamu kangen aku ga?",
  "Kalau kedinginan, sini deket deket sama aku.",
  "Aku masih punya banyak cerita buat kamu.",
  "WADAAAAAA aku kangen sama kamuu",
  "Kok aku diklik terus? WKWKWK.",
  "Sayang terus sama aku yaaa.",
];
let lastLine = -1;
// dipakai di dalam rumah dan di halaman: tidak pernah sama dua kali berturut-turut
function pickLine() {
  let n = Math.floor(Math.random() * (CHATTER.length - (lastLine < 0 ? 0 : 1)));
  if (lastLine >= 0 && n >= lastLine) n++; // tidak pernah sama dua kali berturut-turut
  lastLine = n;
  return CHATTER[n];
}
function chatter() {
  const line = pickLine();
  say.classList.remove("out");
  react("cheer");
  chime();
  talk(line, () => {
    say.hider = later(3500, () => {
      say.classList.add("out");
      say.hider = later(350, () => { say.hidden = true; say.classList.remove("out"); });
    });
  });
}

(() => {
  const tree = document.querySelector(".tree");
  // Area tiap polaroid pada pohon-natal.png (590 x 953), termasuk kepala yang menyembul.
  const POLAROIDS = [
    "232,104 284,108 284,60 312,44 344,60 344,112 393,112 387,255 230,248",
    "152,270 218,266 220,222 245,209 280,225 278,262 288,261 292,398 163,408",
    "297,284 345,287 345,265 375,256 405,268 402,293 437,296 423,429 283,414",
    "136,410 196,405 215,391 255,393 272,405 277,525 147,536",
    "248,429 295,427 296,390 315,377 335,388 335,425 362,423 368,538 256,556",
    "367,440 400,443 402,428 417,424 434,430 434,447 476,452 463,567 350,555",
    "73,558 130,550 145,536 185,538 200,548 222,546 228,690 88,705",
    "215,575 253,573 262,556 290,553 306,574 343,572 346,700 223,703",
    "345,565 385,567 395,548 425,546 440,566 490,568 482,729 340,725",
    "75,704 112,708 115,682 145,668 170,685 170,712 220,716 207,878 63,866",
    "205,746 252,742 253,698 278,682 307,698 307,738 349,734 361,893 223,902",
    "362,731 397,729 395,705 420,690 448,703 452,727 517,723 524,890 370,899"
  ].map(s => s.split(" ").map(p => p.split(",").map(Number)));

  const layer = (cls, label) => {
    const node = document.createElement("div");
    node.className = cls;
    node.hidden = true;
    node.setAttribute("role", "dialog");
    node.setAttribute("aria-label", label);
    document.body.append(node);
    return node;
  };
  const closeup = layer("closeup", "Pohon Natal");
  const photo = layer("photo", "Foto polaroid");
  closeup.innerHTML = '<div class="tc-tree" tabindex="-1"><img src="images/pohon-natal.png" alt="Pohon Natal dengan foto polaroid"></div><p class="tc-hint">Ketuk foto untuk memperbesar, ketuk di luar pohon untuk kembali</p>';
  const big = closeup.firstElementChild, source = big.querySelector("img");
  let busy = false, opener = null;

  POLAROIDS.forEach((points, i) => {
    const button = document.createElement("button");
    button.type = "button";
    button.setAttribute("aria-label", "Lihat foto " + (i + 1));
    button.style.clipPath = `polygon(${points.map(([x, y]) => `${x / 5.9}% ${y / 9.53}%`).join(",")})`;
    button.addEventListener("click", () => showPhoto(i, button));
    big.append(button);
  });

  // Foto diambil langsung dari gambar asli (halus, bukan pixel art).
  // Jika ada file images/polaroid/<nomor>.jpg, file itu yang dipakai.
  function crop(points) {
    const xs = points.map(p => p[0]), ys = points.map(p => p[1]);
    const x = Math.min(...xs), y = Math.min(...ys), w = Math.max(...xs) - x, h = Math.max(...ys) - y;
    const scale = Math.max(1, Math.min(innerWidth * .9 / w, innerHeight * .8 / h)) * Math.min(devicePixelRatio || 1, 2);
    const canvas = document.createElement("canvas");
    canvas.width = w * scale; canvas.height = h * scale;
    canvas.style.width = Math.min(innerWidth * .9, innerHeight * .8 * w / h) + "px";
    canvas.style.height = "auto";
    const c = canvas.getContext("2d");
    c.imageSmoothingQuality = "high";
    c.scale(scale, scale); c.translate(-x, -y);
    c.beginPath(); points.forEach(([px, py]) => c.lineTo(px, py)); c.clip();
    c.drawImage(source, 0, 0, 590, 953);
    return canvas;
  }
  function show(node) {
    photo.replaceChildren(node);
    photo.hidden = false;
    void photo.offsetWidth;
    photo.classList.add("show");
    photo.tabIndex = -1; photo.focus();
  }
  window.lightbox = (node, from) => { opener = from; show(node); };
  function showPhoto(i, button) {
    opener = button;
    const original = new Image();
    original.alt = "Foto polaroid " + (i + 1);
    original.onload = () => show(original);
    original.onerror = () => show(crop(POLAROIDS[i]));
    original.src = `images/polaroid/${i + 1}.jpg`;
  }
  function closePhoto() {
    photo.classList.remove("show");
    later(450, () => { if (!photo.classList.contains("show")) photo.hidden = true; });
    if (opener) opener.focus();
  }

  // Zoom kamera: dari posisi pohon di ruangan ke tengah layar, dan sebaliknya.
  function fromRoom() {
    const a = tree.querySelector("img").getBoundingClientRect(), b = big.getBoundingClientRect();
    return `translate(${a.left - b.left}px, ${a.top - b.top}px) scale(${a.width / b.width})`;
  }
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function openTree() {
    if (stage !== "free" || busy || !closeup.hidden) return;
    clearTimeout(say.hider);
    hush();
    closeup.hidden = false;
    big.animate([{ transform: fromRoom() }, { transform: "none" }], { duration: still ? 0 : 700, easing: "ease-in-out" });
    closeup.classList.add("show");
    big.focus();
  }
  function closeTree() {
    if (busy) return;
    busy = true;
    const move = big.animate([{ transform: "none" }, { transform: fromRoom() }], { duration: still ? 0 : 550, easing: "ease-in-out", fill: "forwards" });
    closeup.classList.remove("show");
    later(still ? 0 : 560, () => { closeup.hidden = true; move.cancel(); busy = false; tree.focus({ preventScroll: true }); });
  }

  tree.addEventListener("click", openTree);
  tree.addEventListener("keydown", e => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openTree(); }
  });
  closeup.addEventListener("click", e => { if (e.target === closeup) closeTree(); });
  photo.addEventListener("click", closePhoto);
  addEventListener("keydown", e => {
    if (e.key !== "Escape") return;
    if (!photo.hidden) closePhoto();
    else if (!closeup.hidden) closeTree();
  });

  window.enterFree = () => {
    if (stage !== "end") return;
    stage = "free";
    hush();
    document.getElementById("voice").pause();
    document.getElementById("scene-letter").classList.remove("active"); // memicu fade pixel
    room.dataset.step = "tree";
    room.classList.add("free", "idle");
    for (const [node, label] of [[doorway, "Keluar ke halaman"], [santa, "Ngobrol dengan Santa"], [tree, "Lihat pohon Natal dari dekat"]]) {
      node.tabIndex = 0;
      node.setAttribute("role", "button");
      node.setAttribute("aria-label", label);
    }
  };
})();
