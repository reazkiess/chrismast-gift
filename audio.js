
// ==================================================
// AUDIO SYSTEM - CHRISTMAS PIXEL RPG
// Background Music + Santa Voice Recording
// ==================================================

// Dibungkus fungsi agar tidak bentrok dengan variabel di script.js (mis. `room`).
(() => {
const el = (id) => document.getElementById(id);

const voice = el("voice");
const bgMusic = el("bg-music");
const musicToggle = el("music-toggle");
const knockAudio = el("knock-audio");

// --------------------------------------------------
// 1. BACKGROUND MUSIC
// --------------------------------------------------

const UNLOCK = ["pointerdown", "pointerup", "touchend", "click", "keydown"];

function showMusicState() {
  const on = !bgMusic.paused && !bgMusic.muted;
  musicToggle.textContent = on ? "🔊" : "🔇";
  musicToggle.setAttribute("aria-label", on ? "Matikan musik" : "Nyalakan musik");
}

// Gagal berarti browser masih memblokir; dicoba lagi pada interaksi berikutnya.
function startMusic() {
  bgMusic.play()
    .then(() => UNLOCK.forEach((type) => removeEventListener(type, unlock, true)))
    .catch(() => {});
}

function unlock(event) {
  if (musicToggle.contains(event.target)) return; // tombol speaker diurus sendiri
  if (bgMusic.paused) startMusic();
}

// Musik dipelankan saat ada ketukan pintu atau suara Santa.
function duck() {
  const busy = [voice, knockAudio].some((a) => a && !a.paused && !a.ended);
  bgMusic.volume = busy ? 0.1 : 0.28;
}

bgMusic.volume = 0.28;
["play", "pause", "volumechange"].forEach((type) => bgMusic.addEventListener(type, showMusicState));
[voice, knockAudio].forEach((a) => ["play", "pause", "ended"].forEach((type) => a.addEventListener(type, duck)));
UNLOCK.forEach((type) => addEventListener(type, unlock, true));

// Mute/unmute: lagu tetap berjalan, posisinya tidak diulang.
musicToggle.addEventListener("click", (event) => {
  event.stopPropagation();
  if (bgMusic.paused) {
    bgMusic.muted = false;
    startMusic();
  } else {
    bgMusic.muted = !bgMusic.muted;
  }
});

startMusic();

// --------------------------------------------------
// 2. SANTA VOICE RECORDING
// --------------------------------------------------

const clock = (seconds) => {
  return Number.isFinite(seconds)
    ? `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`
    : "--:--";
};

const status = el("status");
const player = el("player");
const playButton = el("play");
const openLetter = el("open-letter");
const room = el("scene-room");
const seek = el("seek");

function updateStatus(message) {
  if (status) status.textContent = message;
}

function missing() {
  if (typeof readyHug === "function") readyHug();

  updateStatus("Rekaman belum bisa diputar. Periksa assets/audio/surat-santa.mp3");

  if (room) room.classList.remove("speaking");
}

function playVoice() {
  if (!voice) return;

  if (voice.error) voice.load();

  voice.play().catch((error) => {
    if (error.name === "NotAllowedError") {
      if (player) player.classList.add("need-tap");
      updateStatus("Ketuk ▶ untuk mendengar suara Santa");
    } else if (error.name !== "AbortError") {
      missing();
    }
  });
}

// Membuka pemutar ketika surat dibuka
if (openLetter && player) {
  openLetter.addEventListener("click", () => {
    player.hidden = false;
    playVoice();
  });
}

// Tombol play/pause rekaman
if (playButton && voice) {
  playButton.addEventListener("click", () => {
    if (voice.paused) {
      playVoice();
    } else {
      voice.pause();
    }
  });
}

// Event rekaman
if (voice) {
  voice.addEventListener("error", missing);

  voice.addEventListener("loadedmetadata", () => {
    const duration = el("dur");
    if (duration) duration.textContent = clock(voice.duration);
  });

  voice.addEventListener("play", () => {
    if (player) player.classList.remove("need-tap");
    if (typeof hush === "function") hush();
    if (room) room.classList.add("speaking");

    if (playButton) {
      playButton.textContent = "❚❚";
      playButton.setAttribute("aria-label", "Jeda rekaman");
    }

    updateStatus("Santa sedang membaca...");
  });

  voice.addEventListener("pause", () => {
    if (room) room.classList.remove("speaking");

    if (playButton) {
      playButton.textContent = "▶";
      playButton.setAttribute("aria-label", "Putar rekaman");
    }

    updateStatus("Dijeda");
  });

  voice.addEventListener("timeupdate", () => {
    const now = el("now");

    if (now) now.textContent = clock(voice.currentTime);

    if (seek) {
      seek.value = voice.duration
        ? (voice.currentTime / voice.duration) * 1000
        : 0;
    }
  });

  if (seek) {
    seek.addEventListener("input", () => {
      if (voice.duration) {
        voice.currentTime = (seek.value / 1000) * voice.duration;
      }
    });
  }

  voice.addEventListener("ended", () => {
    updateStatus("Selesai ♡ Tekan ▶ untuk dengar lagi");

    if (typeof talk === "function") {
      talk("Sudah selesai kubacain... ♡");
    }

    if (typeof readyHug === "function") readyHug();

    // Animasi hati
    for (let i = 0; i < 16; i++) {
      setTimeout(() => {
        const heart = document.createElement("span");

        heart.className = "heart";
        heart.textContent = "♥";
        heart.style.left = Math.random() * 92 + "%";

        document.body.append(heart);

        setTimeout(() => heart.remove(), 3200);
      }, i * 120);
    }
  });
}
})();
