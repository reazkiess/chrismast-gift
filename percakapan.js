// ===== DIALOG SOFA: edit atau tambah percakapan di sini, tanpa menyentuh sofa.js =====
// santa: kalimat Santa. pilihan: [ "teks Wadaa", [balasan, lanjutan...], (opsional) percakapan lanjutan ]
// Percakapan lanjutan bentuknya sama: { santa: "...", pilihan: [...] }
// pertama: muncul paling awal. min: baru muncul setelah sekian percakapan selesai. sekali: tidak diulang.
const PERCAKAPAN = [
  { id: "duduk", kategori: "santai", pertama: true,
    santa: "Hehehe, akhirnya duduk juga. Gimana mau ngobrol apa sama aku?.",
    pilihan: [
      ["Sofanya nyaman yaa, tapi kayaknya lebih nyaman kalo ada kamu.", ["LAHHH, WKWKWK. Baru duduk udah mulai ngegombal.", "Tapi karna begitu, yauda aku temenin lebih lama."]],
      ["Ko kamu bisa tiba tiba dateng kesini?", ["Yaaa gapapa sii, aku kangen sama kamu jadi dateng dan bawa hadiah deh.", "Emangnya kamu ga kangen sama aku?"]],
      ["Aku cuma pengen duduk bentar.", ["Boleh banget. Istirahat dulu, aku temenin.", "Di sini anget, apalagi ada api tuuu.", "API TIKTOK JANGAN LUPAAA!!!"]],
      ["Kamu emangnya ga ada kegiatan sama temen?", ["Ga ada, aku pengennya ketemu sama kamu.", "Sayangnya aku heheh"]]
    ] },
  { id: "cerita", kategori: "perhatian",
    santa: "Eh ngomong-ngomong, hari ini kamu punya cerita apa? Aku mau denger.",
    pilihan: [
      ["Hari ini seru sii soalnya ada kamu disini heheh", ["Ternyata kamu seneng ya kalo ada aku, yauda aku temenin"]],
      ["Hari ini aga cape si, tugas banyak banget.", ["eemmm istirahat dulu deh kamunya, tiduran duduk ngobrol sama aku heheh.", "Jangan lupa kamu harus istirahat yang cukup sayang."]],
      ["Ga ada cerita si eemmm.", ["Yauda kalo gitu diem disini sama aku ga perlu ngobrol."]],
      ["Aku punya cerita, tapi rahasia.", ["APA TUU? Ih gitu yaa rahasia rahasiaan sama aku."]]
    ] },
  { id: "kangen", kategori: "jahil",
    santa: "Eh, aku mau nanya sesuatu. Kamu kangen aku ya?",
    pilihan: [
      ["Iyaaaaa kangennnn bangetttt!!!", ["WADUHHH, WKWKWK. jadi salting deehh.", "Sama ko aku juga kangen sama kamuuuu."]],
      ["Geer banget sii kamu.", ["Aku cuma nanya, tapi aku tau kamu gengsi.", "Pasti kangen aku kan?"]],
      ["ngga wleee.", ["Padahal aku udah effort kesini tapi kamu malah ga kangen aku?"]],
      ["Menurut kamu?", ["Hmm... keliatannya si iyaaa, tapi nanti kamu bilang aku geer lagi."]]
    ] },
  { id: "seharian", kategori: "romantis", min: 2,
    santa: "Aku boleh nginep disini ga?",
    pilihan: [
      ["Boleh, tapi kamu tidur di sofa yaa.", ["Gapapa, yang penting aku nginep heheh."]],
      ["Boleh, kamu tidur di luar ya WKWKWK.", ["Abis dikasih hadiah ini balesan kamu?? hmmm."]],
      ["Gaboleh, kamu pulang ya jam 10.", ["Padahal di luar dingin, masa kamu tega biarin aku kedinginan."]],
      ["Emmm boleh ga yaaa?.", ["plis yaa, aku kedinginan di luar jadi nginep semalem aja yaa."]]
    ] },
  { id: "disayang", kategori: "personal", min: 2,
    santa: "Eh, boleh aku tanya sesuatu? Menurutmu, hal kecil apa yang sebenarnya bisa bikin seseorang merasa disayang?",
    pilihan: [
      ["Diperhatiin tanpa harus minta.", ["Iya juga yaa kadang perhatian kecil malah lebih kerasa."]],
      ["Dapet Kata kata sayang dari kamu.", ["Hehehe, berarti aku jangan pelit bilang sayang ya?", "Kamu juga jangan bosen denger aku manggil sayang"]],
      ["Ditemanin meskipun ga ngapa ngapain.", ["Berarti sekarang meskipun kita diem aja, selama ada aku kamu seneng ya?."]],
      ["Inget Hal Hal kecil.", ["Ih iyalagi bener banget", "Kamu tau ga makanan kesukaan aku? WKWKWK."]]
    ] },
  { id: "pamit", kategori: "spesial", min: 4, sekali: true,
    santa: "Eh, sebelum kamu pergi, aku mau bilang sesuatu.",
    pilihan: [
      ["Apa Kim? mau ngomong apa?", ["Heheh, ngga aku cuma kepikiran aja.", "Makasih udah mau nerima aku."]],
      ["Mau kasih hadiah lagi?", ["Baru aja dikasih tadi, masa aku udah kasih lagi. nanti yaa, ulang tahun kamu."]],
      ["Aku masih mau di sini.", ["Ya udah kita ngobrol lagi aja yu."]],
      ["Aku juga mau bilang sesuatu.", ["Bilang apa tuu, kamu sayang sama aku? AWWW."]]
    ] }
];
const PENUTUP = [
  "Oke, Aku duduk dulu disini yaaa.",
  "Sana keliling dulu. Sofanya aku jagain, hehehe.",
  "Makasih sudah nemenin. Nanti ngobrol lagi yaaa."
];
