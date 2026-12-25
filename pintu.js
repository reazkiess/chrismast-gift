// Adegan pembuka (POV Wadaa): ketukan, monolog, zoom kamera, dan buka pintu.
// Fase: waiting -> door-opening -> santa-entering -> santa-inside
(() => {
  const audio = document.getElementById("knock-audio");
  const thought = document.getElementById("thought");
  const hint = document.getElementById("sound-hint");
  const cam = document.querySelector(".cam");
  const thoughts = [
    "Eh, siapa itu?",
    "Siapa yaa malem malem gini?",
    "Duh takut itu begal...",
    "Harus aku buka banget nih?"
  ];
  let timer = 0, count = 0, touched = false;
  audio.volume = .45; // catatan: iPhone mengabaikan pengaturan volume ini
  const waiting = () => room.dataset.phase === "waiting";

  function focusDoor() {
    cam.style.transformOrigin = `${doorway.offsetLeft + doorway.offsetWidth / 2}px ${doorway.offsetTop + doorway.offsetHeight / 2}px`;
  }
  focusDoor();
  addEventListener("resize", focusDoor);

  const think = text => speak(thought, text);

  function sound() {
    if (audio.error) { if (touched) knock(); return; } // file belum ada: ketukan sintetis
    audio.currentTime = 0;
    audio.play()
      .then(() => { hint.hidden = true; if (!waiting()) audio.pause(); })
      .catch(error => { if (error.name === "NotAllowedError" && waiting()) hint.hidden = false; });
  }

  function beat() {
    if (!waiting()) return;
    sound();
    // animasi diulang dari awal tiap ketukan agar sinkron dengan suara
    room.classList.remove("knocking");
    void room.offsetWidth;
    room.classList.add("knocking");
    room.dataset.zoom = count === 0 ? "1" : "2";
    if (count < thoughts.length) think(thoughts[count]);
    count++;
    clearTimeout(timer);
    timer = setTimeout(beat, 2000 + Math.random() * 1000);
  }

  // Sentuhan pertama di mana saja hanya membuka izin suara, tidak membuka pintu.
  function unlock(event) {
    if (!waiting() || doorway.contains(event.target)) return;
    touched = true;
    hint.hidden = true;
    removeEventListener("click", unlock);
    beat();
  }
  addEventListener("click", unlock);

  function open() {
    if (stage === "free") return goOutside(); // setelah cerita: pintu jadi akses keluar
    if (!waiting()) return; // cegah klik ganda
    room.dataset.phase = "door-opening";
    clearTimeout(timer);
    audio.pause();
    audio.currentTime = 0;
    removeEventListener("click", unlock);
    removeEventListener("resize", focusDoor);
    hint.hidden = true;
    hush();
    room.classList.remove("knocking");
    delete room.dataset.zoom;
    doorway.removeAttribute("role");
    doorway.removeAttribute("tabindex");
    atDoor();
    room.classList.add("door-open");

    later(500, () => document.querySelectorAll(".silhouette").forEach(node => node.remove()));
    later(1600, () => { room.dataset.phase = "santa-entering"; room.dataset.step = "outside"; });
    later(3000, () => room.dataset.step = "arrive");
    later(6600, () => {
      room.dataset.phase = "santa-inside";
      room.classList.remove("door-open");
      room.classList.add("idle");
      greet();
    });
  }
  doorway.addEventListener("click", open);
  doorway.addEventListener("keydown", e => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); }
  });

  timer = setTimeout(beat, 2600);
})();
