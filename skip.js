// HIDDEN SKIP (pintasan pengembangan). Dimuat sebelum script lain agar timer cerita bisa dibatalkan.
(() => {
  const nativeTimeout = window.setTimeout.bind(window), pending = new Set();
  window.setTimeout = (fn, ms, ...args) => {
    const id = nativeTimeout(() => { pending.delete(id); fn(...args); }, ms);
    pending.add(id);
    return id;
  };

  const button = document.createElement("button");
  button.id = "skip-story";
  button.type = "button";
  button.textContent = "⏭\uFE0E";
  button.title = "Lewati cerita";
  button.setAttribute("aria-label", "Lewati cerita");
  document.body.append(button);

  button.addEventListener("click", () => {
    // 1. batalkan semua lanjutan cerita yang masih menunggu
    pending.forEach(clearTimeout);
    pending.clear();
    session++;
    [say, thought, revealSay, yardSay].forEach(box => { clearInterval(box.timer); box.hidden = true; box.classList.remove("out"); });
    clearInterval(yardWalk);
    ["knock-audio", "voice"].forEach(id => document.getElementById(id).pause()); // musik latar tidak disentuh
    document.querySelectorAll(".heart,.spark,.yard-bit,.silhouette").forEach(node => node.remove());

    // 2. bersihkan sisa adegan
    room.classList.add("skipping");
    choices.hidden = reveal.hidden = true;
    opts.classList.remove("locked");
    document.getElementById("q").hidden = false;
    document.getElementById("sound-hint").hidden = true;
    yard.classList.remove("active");
    yardStage.classList.remove("entering");
    room.classList.remove("away", "offering", "quizzing", "approach", "focus", "speaking", "knocking", "door-open", "to-door", "leaving", "sitting", "seated", "chatting");
    delete room.dataset.zoom;
    cameraLayer.style.transform = cameraLayer.style.transformOrigin = santa.style.left = "";
    santa.classList.remove("walking", "cheer", "puzzled", "ready");
    santa.dispatchEvent(new TransitionEvent("transitionend", { propertyName: "left" })); // hentikan sprite jalan
    present.classList.remove("ready", "shake");
    present.tabIndex = -1;
    envelope.classList.remove("ready");

    // 3. keadaan akhir cerita, lalu masuk free-roam lewat fungsi yang sudah ada
    room.classList.add("active", "idle", "planted", "lit1", "lit2", "lit3", "gifted");
    present.classList.add("opened");
    room.dataset.phase = "santa-inside";
    stage = "end";
    enterFree();
    requestAnimationFrame(() => requestAnimationFrame(() => room.classList.remove("skipping")));
  });
})();
