// Dunia pixel art 16-bit. Digambar di canvas beresolusi rendah mengikuti posisi elemen lama,
// sehingga tata letak dan interaksi tidak berubah. Satu piksel dunia = SIZE piksel layar.
(() => {
  const cam = document.querySelector(".cam");
  const world = document.createElement("canvas");
  world.className = "world";
  cam.prepend(world);
  const ctx = world.getContext("2d");
  const q = s => document.querySelector(s);
  let SIZE = 4, W = 0, H = 0, bg, heat, frame = 0;

  const R = (c, x, y, w, h, col) => { c.fillStyle = col; c.fillRect(x | 0, y | 0, Math.ceil(w), Math.ceil(h)); };
  const B = (c, x, y, w, h, col, edge = "#2a1418") => { R(c, x - 1, y - 1, w + 2, h + 2, edge); R(c, x, y, w, h, col); };
  const rect = s => { const e = q(s); return { x: Math.round(e.offsetLeft / SIZE), y: Math.round(e.offsetTop / SIZE), w: Math.round(e.offsetWidth / SIZE), h: Math.round(e.offsetHeight / SIZE) }; };
  const make = (w, h, draw) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d")); return c; };
  const url = (w, h, draw) => `url(${make(w, h, draw).toDataURL()})`;

  let win, fire, door, lamp, table;
  function build() {
    SIZE = Math.max(3, Math.round(innerHeight / 200));
    W = world.width = Math.ceil(cam.offsetWidth / SIZE);
    H = world.height = Math.ceil(cam.offsetHeight / SIZE);
    win = rect(".win"); door = rect(".doorway"); lamp = rect(".lamp"); table = rect(".table");
    const hearth = rect(".hearth"), couch = rect(".couch"), rug = rect(".rug"), floor = Math.round(H * .7);
    bg = make(W, H, c => {
      // dinding bergaris dan panel bawah
      R(c, 0, 0, W, floor, "#1f3d2e");
      for (let x = 0; x < W; x += 10) { R(c, x, 0, 4, floor, "#264a37"); R(c, x + 6, 0, 1, floor, "#193226"); }
      R(c, 0, floor - 5, W, 1, "#a8713f"); R(c, 0, floor - 4, W, 4, "#5a3421");
      // lantai papan kayu
      for (let y = floor, row = 0; y < H; y += 6, row++) {
        R(c, 0, y, W, 6, row % 2 ? "#6e3f27" : "#7b482c"); R(c, 0, y, W, 1, "#4a2818");
        for (let x = (row * 17) % 34; x < W; x += 34) { R(c, x, y, 1, 6, "#4a2818"); R(c, x + 8, y + 3, 7, 1, "#8d5735"); }
      }
      // karpet bermotif
      B(c, rug.x, rug.y, rug.w, rug.h, "#8a2430"); R(c, rug.x + 3, rug.y + 3, rug.w - 6, rug.h - 6, "#c9944f"); R(c, rug.x + 4, rug.y + 4, rug.w - 8, rug.h - 8, "#7d1f2c");
      for (let x = rug.x + 8; x < rug.x + rug.w - 8; x += 8) for (const y of [rug.y + 6, rug.y + rug.h - 8]) { R(c, x, y, 2, 2, "#e8c27a"); }
      // bingkai jendela dan tirai
      B(c, win.x - 1, win.y - 1, win.w + 2, win.h + 2, "#a8713f");
      // lukisan dan rak buku (layar lebar)
      if (W > H) {
        const sx = hearth.x + hearth.w + 6, sw = door.x - sx - 6;
        if (sw > 16) {
          B(c, sx, floor - 48, sw, 43, "#6b3f26");
          for (let s = 0; s < 3; s++) { const y = floor - 46 + s * 14; R(c, sx + 2, y, sw - 4, 11, "#2a1710");
            for (let x = sx + 3, i = s; x < sx + sw - 5; x += 4, i++) R(c, x, y + 2 + i % 3, 3, 9 - i % 3, ["#8a2430", "#2f6b47", "#c9944f", "#3f5f96"][i % 4]); }
        }
      }
      // perapian batu bata, kaus kaki, lilin, karangan daun
      const h = hearth, mid = h.x + (h.w >> 1);
      B(c, h.x, h.y, h.w, h.h, "#8b4a34");
      for (let y = h.y + 4; y < h.y + h.h; y += 5) { R(c, h.x, y, h.w, 1, "#5f2f22"); for (let x = h.x + (y % 10); x < h.x + h.w; x += 10) R(c, x, y - 4, 1, 4, "#5f2f22"); }
      B(c, h.x - 3, h.y - 1, h.w + 6, 4, "#b77c46");
      for (const x of [h.x + 3, h.x + h.w - 8]) { R(c, x, h.y + 4, 6, 3, "#f6ecdc"); R(c, x + 1, y7(h), 4, 8, "#c9262f"); R(c, x - 1, y7(h) + 7, 6, 4, "#c9262f"); }
      for (const [dx, t] of [[2, 6], [6, 9], [h.w - 9, 8], [h.w - 5, 5]]) { R(c, h.x + dx, h.y - 1 - t, 3, t, "#f6ecdc"); R(c, h.x + dx + 1, h.y - 3 - t, 1, 2, "#ffd25a"); }
      for (let a = 0; a < 24; a++) { const x = mid + Math.cos(a / 3.82) * 9, y = h.y - 14 + Math.sin(a / 3.82) * 9; R(c, x - 2, y - 2, 5, 5, a % 2 ? "#2f6b47" : "#1d4a30"); if (a % 6 === 0) R(c, x, y, 2, 2, "#c9262f"); }
      R(c, mid - 3, h.y - 7, 7, 3, "#c9262f");
      // lampu berdiri
      R(c, lamp.x, lamp.y, 2, lamp.h, "#c9944f"); R(c, lamp.x - 4, lamp.y + lamp.h - 2, 10, 3, "#7a5230");
      for (let i = 0; i < 9; i++) R(c, lamp.x - 4 - i / 2, lamp.y - 9 + i, 10 + i, 1, i > 6 ? "#e8b45a" : "#ffe2a0");
      // sofa, bantal, selimut
      const s = couch;
      B(c, s.x, s.y, s.w, s.h, "#8f2630"); R(c, s.x + 1, s.y + 1, s.w - 2, 3, "#b8404a");
      B(c, s.x + 5, s.y + (s.h >> 1), s.w - 10, s.h >> 1, "#a93541"); R(c, s.x + (s.w >> 1), s.y + (s.h >> 1), 1, s.h >> 1, "#6d1c26");
      for (const x of [s.x, s.x + s.w - 8]) B(c, x, s.y + (s.h >> 2), 8, s.h - (s.h >> 2) + 3, "#7d1f2c");
      B(c, s.x + s.w - 22, s.y + (s.h >> 2), 12, 10, "#2f6b47"); R(c, s.x + s.w - 17, s.y + (s.h >> 2) + 3, 3, 3, "#f2c14e");
      for (let i = 0; i < 12; i++) R(c, s.x + 11 + (i % 2), s.y + i, 14, 1, i % 4 === 3 ? "#c9262f" : "#f0ddc0");
      // meja, cangkir, lilin
      const t = table;
      B(c, t.x, t.y, t.w, 4, "#a8713f"); R(c, t.x + 4, t.y + 5, 3, 8, "#5a3421"); R(c, t.x + t.w - 7, t.y + 5, 3, 8, "#5a3421");
      B(c, t.x + t.w - 16, t.y - 9, 7, 8, "#f6ecdc"); R(c, t.x + t.w - 9, t.y - 7, 3, 4, "#f6ecdc"); R(c, t.x + t.w - 14, t.y - 6, 3, 3, "#2f6b47");
      B(c, t.x + 9, t.y - 8, 3, 7, "#f6ecdc");
      // garland dengan pita
      for (let x = 0; x < W; x += 3) { const y = 3 + Math.sin(x / 9) * 3; R(c, x, y - 2, 4, 7, "#1d4a30"); R(c, x + 1, y + (x % 2), 2, 3, "#3d8155"); }
      for (let x = 14; x < W; x += 52) { B(c, x, 6, 4, 4, "#c9262f"); R(c, x - 5, 4, 5, 6, "#c9262f"); R(c, x + 4, 4, 5, 6, "#c9262f"); R(c, x - 2, 10, 3, 7, "#8f1823"); R(c, x + 3, 10, 3, 7, "#8f1823"); }
    });
    const hole = { x: hearth.x + Math.round(hearth.w * .18), w: Math.round(hearth.w * .64), h: Math.round(hearth.h * .68) };
    hole.y = hearth.y + hearth.h - hole.h;
    fire = hole;
    heat = new Array(hole.w * hole.h).fill(0);
    skin();
  }
  function y7(h) { return h.y + 7; }

  // Tekstur pixel untuk objek yang tetap berupa elemen (pintu, hadiah, amplop, bawaan Santa).
  function skin() {
    const css = document.documentElement.style;
    css.setProperty("--leaf", url(30, 60, c => { R(c, 0, 0, 30, 60, "#3d2115"); for (let x = 1; x < 29; x += 7) { R(c, x, 1, 6, 58, "#70422a"); R(c, x + 2, 3, 1, 52, "#83502f"); } R(c, 4, 35, 22, 1, "#3d2115"); R(c, 5, 40, 20, 15, "#5a3421"); }));
    css.setProperty("--night", url(30, 60, c => { R(c, 0, 0, 30, 45, "#132448"); R(c, 0, 25, 30, 20, "#27406e"); for (let i = 0; i < 6; i++) { R(c, 7 - i, 30 + i * 3, 2 + i * 2, 3, "#0d2430"); } R(c, 0, 48, 30, 12, "#cfe0ff"); R(c, 0, 45, 30, 3, "#8fa9d6"); }));
    css.setProperty("--shadow", url(20, 30, c => { const k = "#0b1020"; R(c, 6, 4, 8, 3, k); R(c, 5, 7, 11, 2, k); R(c, 15, 8, 3, 4, k); R(c, 5, 9, 9, 8, k); R(c, 3, 17, 13, 13, k); R(c, 16, 12, 3, 9, k); }));
    css.setProperty("--gift", url(24, 20, c => { B(c, 1, 1, 22, 18, "#a92c3c"); R(c, 17, 1, 6, 18, "#8a1c2b"); R(c, 10, 1, 4, 18, "#f2c14e"); }));
    css.setProperty("--lid", url(28, 16, c => { B(c, 1, 9, 26, 6, "#c23a49"); R(c, 12, 9, 4, 6, "#f2c14e"); B(c, 6, 3, 6, 5, "#f2c14e"); B(c, 16, 3, 6, 5, "#f2c14e"); R(c, 12, 5, 4, 4, "#c9944f"); }));
    css.setProperty("--sapling", url(16, 20, c => { for (let i = 0; i < 12; i++) R(c, 8 - (i % 4) - i / 3, 3 + i, 1 + ((i % 4) + i / 3) * 2, 1, i % 4 === 3 ? "#1d4a30" : "#3d8155"); R(c, 7, 0, 3, 3, "#f2c14e"); B(c, 4, 15, 8, 4, "#c9262f"); }));
    css.setProperty("--mail", url(20, 14, c => { B(c, 1, 1, 18, 12, "#f3dcc0"); for (let i = 0; i < 8; i++) { R(c, 2 + i, 1 + i * .8, 2, 1, "#a8713f"); R(c, 16 - i, 1 + i * .8, 2, 1, "#a8713f"); } R(c, 8, 6, 4, 3, "#c9262f"); }));
  }

  const colors = [null, "#5a130f", "#8f1d12", "#c93a14", "#f06a17", "#ffa024", "#ffd25a", "#fff2b0"];
  function draw() {
    frame++;
    ctx.drawImage(bg, 0, 0);
    // jendela: langit, bulan, bintang, pohon, salju
    const w = win;
    R(ctx, w.x, w.y, w.w, w.h, "#132448"); R(ctx, w.x, w.y + w.h * .55, w.w, w.h * .45, "#22386a");
    B(ctx, w.x + w.w * .72, w.y + 5, 6, 6, "#fff3c4", "#8c95a8");
    for (let i = 0; i < 9; i++) if ((frame + i * 7) % 23 > 5) R(ctx, w.x + (i * 37) % w.w, w.y + (i * 13) % (w.h >> 1), 1, 1, "#fff");
    for (const p of [.2, .78]) for (let i = 0; i < 16; i++) R(ctx, w.x + w.w * p - i / 2, w.y + w.h - 18 + i, i + 1, 1, i % 5 < 2 ? "#cfe0ff" : "#0d2a2c");
    for (let i = 0; i < 34; i++) R(ctx, w.x + (i * 29 + Math.sin((frame + i) / 9) * 2 + w.w) % w.w, w.y + (i * 17 + frame * (i % 3 + 1) / 2) % (w.h - 3), i % 3 ? 1 : 2, i % 3 ? 1 : 2, "#eef4ff");
    R(ctx, w.x, w.y + w.h - 3, w.w, 3, "#eef4ff");
    R(ctx, w.x + (w.w >> 1), w.y, 2, w.h, "#a8713f"); R(ctx, w.x, w.y + w.h * .5, w.w, 2, "#a8713f");
    for (const [x, dir] of [[w.x - 6, 1], [w.x + w.w - 4, -1]]) for (let y = 0; y < w.h + 8; y++) { const wide = y < w.h * .6 ? 11 - y / w.h * 9 : 5 + (y - w.h * .6) / 5; const left = dir > 0 ? x : x + 10 - wide; R(ctx, left, w.y - 4 + y, wide, 1, y % 6 < 2 ? "#c9944f" : "#8f2630"); }
    R(ctx, w.x - 9, w.y - 7, w.w + 18, 3, "#5a3421");
    // api beberapa lapis (automaton), kayu, percikan
    const f = fire;
    B(ctx, f.x, f.y, f.w, f.h, "#1a0d0a");
    for (let x = 0; x < f.w; x++) heat[(f.h - 1) * f.w + x] = Math.abs(x - f.w / 2) < f.w * .36 ? 5 + Math.random() * 3 : 0;
    for (let y = 0; y < f.h - 1; y++) for (let x = 0; x < f.w; x++) {
      const from = (y + 1) * f.w + Math.min(f.w - 1, Math.max(0, x + (Math.random() * 3 | 0) - 1));
      heat[y * f.w + x] = Math.max(0, heat[from] - Math.random() * (13 / f.h) * (1 + Math.abs(x - f.w / 2) / f.w * 3));
    }
    heat.forEach((v, i) => { const col = colors[Math.min(7, v | 0)]; if (col) R(ctx, f.x + i % f.w, f.y + (i / f.w | 0), 1, 1, col); });
    B(ctx, f.x + 3, f.y + f.h - 3, f.w - 6, 3, "#4a2413");
    for (let x = 6; x < f.w - 6; x += 6) R(ctx, f.x + x, f.y + f.h - 2, 3, 1, frame % 4 ? "#f06a17" : "#ffd25a");
    for (let i = 0; i < 4; i++) { const t = (frame * (1 + i % 2) + i * 11) % f.h; if ((frame / 9 + i | 0) % 2) R(ctx, f.x + f.w / 2 + Math.sin(t / 3 + i) * f.w * .3, f.y + f.h - 4 - t, 1, 1, "#ffd25a"); }
    // pantulan cahaya bertingkat
    ctx.globalCompositeOperation = "lighter";
    const glow = (x, y, r, a) => { for (let s = 3; s > 0; s--) { ctx.fillStyle = `rgba(255,140,50,${a})`; const rr = r * s / 3; for (let dy = -rr; dy < rr; dy += 2) { const half = Math.round(Math.sqrt(rr * rr - dy * dy) / 2) * 2; ctx.fillRect(Math.round(x - half), Math.round(y + dy * .75), half * 2, 2); } } };
    glow(f.x + f.w / 2, f.y + f.h, f.w * 1.7, .035 + Math.sin(frame / 4) * .006 + Math.random() * .008);
    glow(lamp.x + 1, lamp.y - 3, 28, .035);
    glow(table.x + 10, table.y - 10, 9, .05);
    ctx.globalCompositeOperation = "source-over";
    R(ctx, table.x + 10, table.y - 11 - (frame % 3 === 0), 1, 3, "#ffd25a");
    // lampu garland dengan pola berbeda, partikel debu hangat
    for (let x = 6, i = 0; x < W; x += 9, i++) { const on = (frame / 6 + i * (i % 3 + 1) | 0) % 3; const y = 9 + Math.sin(x / 9) * 3; R(ctx, x, y, 2, 3, on ? ["#ffd25a", "#ff6a5a", "#ffe9a8"][i % 3] : "#7a5a2a"); if (on) R(ctx, x - 1, y + 1, 4, 1, "rgba(255,210,90,.45)"); }
    for (let i = 0; i < 18; i++) if ((frame + i * 9) % 40 < 26) R(ctx, (i * 53 + Math.sin((frame + i * 9) / 14) * 6 + W) % W, (i * 31 - frame / 5 % H + H) % H, 1, 1, "rgba(255,226,160,.55)");
  }

  build();
  draw();
  addEventListener("resize", () => { build(); draw(); });
  setInterval(draw, 90);

  // Sprite Santa: dua frame berjalan selama posisinya berpindah.
  const sprite = q(".santa img"), santaBox = q(".santa");
  new Image().src = "images/santa-pixel1.png";
  let walking = 0, step = 0;
  santaBox.addEventListener("transitionrun", e => { if (e.target === santaBox && e.propertyName === "left" && !walking) walking = setInterval(() => sprite.src = `images/santa-pixel${++step % 2}.png`, 230); });
  santaBox.addEventListener("transitionend", e => { if (e.target === santaBox && e.propertyName === "left") { clearInterval(walking); walking = 0; sprite.src = "images/santa-pixel0.png"; } });

  // Transisi fade bertingkat saat masuk ke isi hadiah dan surat.
  const fade = document.createElement("div");
  fade.className = "pxfade";
  document.body.append(fade);
  const flash = () => { fade.classList.remove("go"); void fade.offsetWidth; fade.classList.add("go"); };
  new MutationObserver(flash).observe(q("#reveal"), { attributeFilter: ["hidden"] });
  new MutationObserver(flash).observe(q("#scene-letter"), { attributeFilter: ["class"] });

  // Parallax ringan: hiasan latar depan bergeser sedikit mengikuti sentuhan atau mouse.
  const front = document.createElement("div");
  front.className = "front";
  front.style.backgroundImage = url(20, 24, c => { for (const [x, y] of [[9, 2], [4, 7], [13, 6], [7, 11], [2, 13], [14, 12]]) { R(c, x, y, 4, 8, "#1d4a30"); R(c, x - 2, y + 3, 8, 3, "#2f6b47"); } B(c, 6, 18, 9, 6, "#8a2430"); });
  q("#scene-room").append(front);
  addEventListener("pointermove", e => front.style.translate = `${Math.round((.5 - e.clientX / innerWidth) * 4) * 4}px 0`);
})();
