// quiz-intro → (Santa mendekat) → question-1..3 → quiz-complete → gift-focus → gift-reveal → note-available → note-open
// Ubah pertanyaan, jawaban benar (indeks 0 = A), dan reaksi Santa di sini.
const QUIZ = [
  { ask: "Pertama-tama, aku mau tanya sesuatu nih!", q: "Siapa pasangan kamu?",
    options: ["Kikim", "Steve", "Conrad", "Pa Alun"], answer: 0,
    right: "HOHOHO! yaa jelas pasangan kamu itu akuuuu",
    wrong: "Yahhh, masa gitu aja salah. coba pilih lagi deh, depan mata kamu loohh" },
  { ask: "Kalo begitu, aku mau nanya lagi...", q: "Menurut kamu, apa yang paling aku suka dari kamu?",
    options: ["Senyuman kamu", "Cara kamu bercerita", "Semua hal kecil tentang kamu", "Benar Semua"], answer: 3,
    right: "HOHOHO! AKU SUKA SEMUANYA HOHOHO",
    wrong: "Yakin nih? masa salah satunya doang huummm" },
  { ask: "Pertanyaan terakhir! Ini penting bangeett!", q: "Kalo suatu hari kita punya waktu seharian bersama, kamu paling ingin melakukan apa?",
    options: ["Jalan-jalan berdua", "Makan makanan kesukaan bersama", "Menghabiskan waktu sambil bercerita", "Apa aja yang penting sama Kikim"], answer: 3,
    right: "HEHEHE! Jawaban yang sangat aku sukai! Ternyata kita punya pemikiran yang sama!",
    wrong: "Hmm, menarik juga pilihan kamu. Tapi coba pikirkan lagi, yaa!" }
];
const choices = document.getElementById("choices");
const cam = document.querySelector(".cam");
const reveal = document.getElementById("reveal");
const revealSay = document.getElementById("reveal-say");
let number = 0;

santaActions.tree = () => {
  stage = "quiz-intro";
  room.classList.add("gifted", "quizzing");
  talk("eitsss, sebelum hadiahnya dibuka, jawab tiga pertanyaan dari aku dulu, yaa!", () => later(1400, approachPlayer));
};

// Santa berjalan mendekati kamera, lalu pertanyaan pertama dimulai.
function approachPlayer() {
  stage = "busy";
  hush();
  santa.classList.add("walking");
  room.classList.add("approach");
  later(2700, () => {
    santa.classList.remove("walking");
    askQuestion(0);
  });
}

function react(mood) {
  santa.classList.remove("cheer", "puzzled");
  void santa.offsetWidth; // ulangi animasi dari awal
  santa.classList.add(mood);
  later(1000, () => santa.classList.remove(mood));
}
santaActions.next = () => askQuestion(number + 1);

function askQuestion(i) {
  number = i;
  stage = "busy";
  talk(QUIZ[i].ask, () => showChoices(i));
}
function showChoices(i) {
  stage = "question-" + (i + 1);
  document.getElementById("q").textContent = QUIZ[i].q;
  document.getElementById("opts").replaceChildren(...QUIZ[i].options.map((text, n) => {
    const option = document.createElement("button");
    option.type = "button";
    option.textContent = `${"ABCD"[n]}. ${text}`;
    option.onclick = () => answer(i, n);
    return option;
  }));
  choices.hidden = false;
}
function answer(i, n) {
  if (stage !== "question-" + (i + 1)) return; // cegah klik ganda
  stage = "busy";
  chime();
  choices.hidden = true;
  react(n === QUIZ[i].answer ? "cheer" : "puzzled");
  if (n !== QUIZ[i].answer) return talk(QUIZ[i].wrong, () => later(900, () => showChoices(i)));
  talk(QUIZ[i].right, () => ready(santa, i < QUIZ.length - 1 ? "next" : "finish", "Lanjut bicara dengan Santa"));
}
santaActions.finish = () => {
  stage = "busy";
  room.classList.remove("quizzing", "approach");
  santa.classList.add("walking"); // jalan kembali ke posisi semula
  later(2700, () => santa.classList.remove("walking"));
  talk("HOHOHO! Selamat! Kamu berhasil menjawab semuanya! Baiklah, sekarang sepertinya kamu sudah pantas mendapatkan hadiah berikutnya!",
    () => ready(present, "quiz-complete", "Dekati kotak hadiah"));
};

// Zoom: titik tengah kotak hadiah dibawa ke tengah layar.
function zoomToGift() {
  const s = innerWidth < 700 ? 1.35 : 1.55;
  const x = present.offsetLeft + present.offsetWidth / 2, y = present.offsetTop + present.offsetHeight / 2;
  santa.style.left = present.offsetLeft - santaImg.offsetWidth * .4 + "px";
  cam.style.transformOrigin = "0 0";
  const W = room.clientWidth, H = room.clientHeight;
  const fit = (value, size) => Math.min(0, Math.max(size * (1 - s), value)); // tepi layar tidak boleh kosong
  cam.style.transform = `translate(${fit(W * .58 - x * s, W)}px, ${fit(H * .62 - y * s, H)}px) scale(${s})`;
}
present.addEventListener("click", () => {
  if (!present.classList.contains("ready")) return;
  if (stage === "quiz-complete") {
    used(present);
    stage = "busy";
    hush();
    room.classList.add("focus");
    zoomToGift();
    later(2000, () => talk("Nahhh, sekarang coba lihat hadiah ini baik-baik! kayanya ada sesuatu yang spesial di dalemnya, deh...",
      () => ready(present, "gift-focus", "Buka kotak hadiah")));
  } else if (stage === "gift-focus") {
    used(present);
    stage = "gift-reveal";
    hush();
    present.classList.add("shake");
    later(900, () => present.classList.add("opened"));
    later(2800, showGift);
  }
});

function showGift() {
  reveal.hidden = false;
  cam.style.transform = cam.style.transformOrigin = santa.style.left = "";
  room.classList.remove("focus");
  for (let i = 0; i < 22; i++) {
    const spark = document.createElement("span");
    spark.className = "spark";
    spark.textContent = ["✨", "🌸", "✦"][i % 3];
    spark.style.cssText = `left:${Math.random() * 94}%;top:${Math.random() * 70}%;animation-delay:${Math.random() * 1.5}s`;
    reveal.append(spark);
    later(4200, () => spark.remove());
  }
  const lines = ["HEHEHE! KETEMU AKU LAGI!", "Katanya All i want for christmast is you.",
    "Jadi aku memutuskan buat ngasih diri aku sendiri buat kamu, semuanya aku kasih.", "Oh iya, masih ada satu amplop kecil buat kamu. 💌"];
  const tell = i => speak(revealSay, lines[i], () => {
    if (i < lines.length - 1) later(1300, () => tell(i + 1));
    else ready(envelope, "note-available", "Buka amplop");
  });
  later(1400, () => tell(0));
}
revealSay.addEventListener("click", () => revealSay.finish && revealSay.finish());

// Surat muncul per bagian; ketuk surat untuk melanjutkan.
const letterBody = document.querySelector(".letter-inner");
const parts = [...letterBody.children];
parts.slice(2).forEach(p => p.classList.add("later"));
letterBody.addEventListener("click", () => {
  const next = letterBody.querySelector(".later");
  if (!next) return;
  next.classList.remove("later");
  next.scrollIntoView({ behavior: "smooth", block: "nearest" });
});
