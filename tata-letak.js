// Tata letak saja: pilihan jawaban sofa mengikuti posisi Santa di layar (termasuk saat kamera zoom).
(() => {
  const list = document.getElementById("choices");
  function place() {
    if (!room.classList.contains("chatting")) cameraLayer.style.translate = "";
    if (room.classList.contains("chatting") && !list.hidden) {
      const s = santaImg.getBoundingClientRect(), W = room.clientWidth, H = room.clientHeight;
      const edge = 10, gap = Math.min(28, Math.max(12, W * .02));
      const bottom = s.top + s.height * .77; // bagian bawah sprite tersembunyi di balik sofa
      const room_right = W - s.right - gap - edge;
      const beside = W > 700 && room_right >= 300;
      list.classList.toggle("below", !beside);
      const width = beside ? Math.min(440, room_right) : Math.min(440, W - edge * 2);
      list.style.setProperty("--cw", width + "px");
      const height = list.offsetHeight;
      const bubble = say.hidden ? 0 : say.getBoundingClientRect().bottom;
      const x = beside ? s.right + gap : Math.min(Math.max(edge, s.left + s.width / 2 - width / 2), W - width - edge);
      const want = beside ? Math.max(bubble + gap, s.top + s.height * .18) : Math.max(bubble, bottom) + 12;
      const y = Math.max(edge, Math.min(want, H - height - edge));
      // layar sempit: angkat kamera sedikit supaya kotak pilihan tidak menutupi Santa
      const cur = -parseFloat(getComputedStyle(cameraLayer).translate.split(" ")[1] || 0);
      const need = beside ? 0 : bottom + cur + 12 - (H - height - edge);
      const top = say.hidden ? Infinity : say.getBoundingClientRect().top + cur;
      cameraLayer.style.translate = `0 ${-Math.round(Math.max(0, Math.min(need, top - 64)))}px`;
      list.style.setProperty("--cx", x + "px");
      list.style.setProperty("--cy", y + "px");
      list.style.setProperty("--ch", H - y - edge + "px");
    } else list.classList.remove("below");
    requestAnimationFrame(place);
  }
  requestAnimationFrame(place);
})();
