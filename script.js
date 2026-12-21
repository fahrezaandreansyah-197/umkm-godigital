// Ganti dengan nomor WhatsApp UMKM GoDigital, format internasional tanpa + dan spasi (contoh: 6281234567890).
const WA_NUMBER = "6281200000000";

const form = document.getElementById("form-wa");
const err = document.getElementById("err");
const wa = (text) => "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(text);

document.getElementById("wa-float").href = wa("Halo UMKM GoDigital, saya mau konsultasi pembuatan website.");

document.querySelectorAll("[data-paket]").forEach((a) => {
  a.addEventListener("click", () => { form.elements.paket.value = a.dataset.paket; });
});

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
