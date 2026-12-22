# UMKM GoDigital

Website perusahaan **UMKM GoDigital**: jasa pembuatan website profil usaha dan katalog produk online untuk UMKM. Dibuat untuk proyek Technopreneurship (UMKM GoDigital, Teknik Informatika UMS).

- **Website:** https://umkm-godigital.vercel.app/
- **Contoh hasil kerja:** [Warung Ayem](https://warung-ayem.vercel.app/) · [kode sumbernya](https://github.com/fahrezaandreansyah-197/warung_ayem)

## Tampilan

| Beranda | Paket | Beranda (HP) |
|---|---|---|
| ![Beranda](docs/beranda.png) | ![Paket](docs/paket.png) | <img src="docs/beranda-hp.png" width="220"> |

## Halaman

| Halaman | Isi |
|---|---|
| `index.html` | Beranda: ringkasan layanan dan ajakan memesan |
| `paket.html` | Paket Starter, Growth, Professional dan harganya |
| `portofolio.html` | Contoh hasil kerja (Warung Ayem) |
| `tentang.html` | Visi, misi, dan peran tim |
| `kontak.html` | Formulir yang membuka WhatsApp dengan pesan terisi otomatis |

## Teknologi

HTML, CSS, dan JavaScript biasa. Tanpa framework, tanpa database, tanpa langkah build. Dipublikasikan lewat Vercel (Framework Preset: *Other*).

## Menjalankan di komputer sendiri

Buka `index.html` di browser, atau jalankan server sederhana:

```bash
python -m http.server 8000
```

Lalu buka http://localhost:8000.

## Mengubah isi

- Nomor WhatsApp: ubah konstanta `WA_NUMBER` di `script.js` (format `62812...`, tanpa `+`).
- Harga dan isi paket: edit `paket.html`.
- Warna dan gaya: variabel di bagian atas `style.css`.

## Catatan

- Angka keuangan di proposal bisnis adalah simulasi, bukan transaksi nyata.
- Nama anggota tim tidak dicantumkan di website, hanya perannya.
