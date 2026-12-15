
## 🚀 Cara Pakai

1. Clone / download folder ini.
2. Buka `index.html` di browser (double-click).
3. Selesai — tidak perlu build step.

> ⚠️ Tailwind & Lucide dimuat via CDN. Butuh koneksi internet saat pertama kali buka.

## ✨ Fitur

- 🌙 Dark / Light mode toggle (persisted di localStorage)
- 🌐 Trilingual: English / Italiano / Русский (persisted)
- 📱 Responsive mobile menu
- 🗂️ Filter publikasi: All / Journals / Books / Conferences
- 📋 Copy email ke clipboard
- 📨 Contact form (fallback ke `mailto:`)
- 🎨 Tailwind CSS + Lucide icons
- 🔤 Font: Inter, Plus Jakarta Sans, Newsreader, JetBrains Mono

## 🛠️ Kustomisasi

### Ganti email
Cari `abdurrahmansy25@gmail.com` di `index.html` dan `js/main.js`.

### Tambah bahasa baru
1. Tambah key di `translations` & `experienceListTranslations` (`js/translations.js`).
2. Tambah tombol di header (`index.html`).
3. Tambah di `setLanguage()` toast messages (`js/main.js`).

### Ganti warna brand
Edit `tailwind.config` di `index.html` bagian `colors.brand`.

## 📝 Catatan Production

Untuk production, disarankan:
- Pindahkan Tailwind ke build step (Tailwind CLI / PostCSS) — kurangi ukuran CSS.
- Self-host Lucide icons (atau pakai SVG inline).
- Tambahkan `sitemap.xml` & `robots.txt`.
- Deploy ke Vercel / Netlify / GitHub Pages.

## 📄 Lisensi

© Abdurrahman. All rights reserved.