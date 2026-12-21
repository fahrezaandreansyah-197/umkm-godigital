// Ganti dengan nomor WhatsApp UMKM GoDigital, format internasional tanpa + dan spasi (contoh: 6281234567890).
const WA_NUMBER = "6282135597915";

const wa = (text) => "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(text);

const float = document.getElementById("wa-float");
if (float) float.href = wa("Halo UMKM GoDigital, saya mau konsultasi pembuatan website.");

// Menu di HP
const menuBtn = document.getElementById("menu-btn");
const nav = document.getElementById("nav");
if (menuBtn && nav) {
  menuBtn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
  });
}

// Formulir konsultasi (halaman Kontak)
const form = document.getElementById("form-wa");
if (form) {
  const err = document.getElementById("err");
  const paket = new URLSearchParams(location.search).get("paket");
  if (paket) form.elements.paket.value = paket;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const f = form.elements;
    const nama = f.nama.value.trim();
    const usaha = f.usaha.value.trim();
    if (!nama || !usaha) { err.hidden = false; (nama ? f.usaha : f.nama).focus(); return; }
    err.hidden = true;
    let t = "Halo UMKM GoDigital, saya " + nama + ".\nUsaha saya: " + usaha + ".\nPaket yang diminati: " + f.paket.value + ".";
    if (f.catatan.value.trim()) t += "\nCatatan: " + f.catatan.value.trim();
    t += "\nTerima kasih.";
    window.open(wa(t), "_blank", "noopener");
  });
}
