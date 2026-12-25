// Santa di halaman, sofa, dan bingkai foto dinding (hanya aktif di mode free-roam).

const cameraLayer = room.querySelector(".cam");

/* ---------- Santa di halaman (sprite yang sama) ---------- */
const santaYard = document.createElement("button");
santaYard.type = "button";
santaYard.className = "yard-santa";
santaYard.dataset.spot = "santa";
santaYard.setAttribute("aria-label", "Ngobrol dengan Santa");
santaYard.innerHTML = '<img src="images/santa-pixel0.png" alt="Santa"><span aria-hidden="true">👋</span>';
yardStage.append(santaYard);
// posisi kaki Santa (persen dari gambar), di samping objek supaya tidak menutupinya
const YARD_SPOTS = { door: [33, 31], path: [41.5, 18], bench: [41, 27], snowman: [32, 9], tree: [25, 21], mail: [55, 17] };
let yardWalk = 0;
function walkYard(name, instant) {
  const [x, y] = YARD_SPOTS[name], img = santaYard.firstElementChild;
  santaYard.style.transition = instant ? "none" : "";
  santaYard.style.left = x + "%"; santaYard.style.bottom = y + "%";
  void santaYard.offsetWidth;
  clearInterval(yardWalk);
  let step = 0;
  if (!instant) yardWalk = setInterval(() => {
    img.src = `images/santa-pixel${++step % 2}.png`;
    if (step >= 6) { clearInterval(yardWalk); img.src = "images/santa-pixel0.png"; }
  }, 230);
}

/* ---------- Foto dinding ---------- */
const wall = document.createElement("div");
wall.className = "wall-photos";
WALL_PHOTOS.forEach((path, i) => {
  const frame = document.createElement("button");
  frame.type = "button";
  frame.setAttribute("aria-label", "Lihat foto dinding " + (i + 1));
  const image = new Image();
  image.alt = "Foto " + (i + 1);
  image.onerror = () => { // placeholder sampai fotonya ditambahkan
    image.onerror = null;
    image.src = "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="600" height="800"><rect width="600" height="800" fill="#f3dcc0"/><g fill="#5b3820" font-family="monospace" text-anchor="middle"><text x="300" y="390" font-size="90">Foto ${i + 1}</text><text x="300" y="470" font-size="34">belum ditambahkan</text></g></svg>`);
  };
  image.src = path;
  frame.append(image);
  frame.addEventListener("click", () => {
    if (stage !== "free") return;
    const big = new Image();
    big.src = image.src; big.alt = image.alt;
    lightbox(big, frame);
  });
  wall.append(frame);
});
cameraLayer.append(wall);
