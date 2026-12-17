# 🏰 Zafira Wonderland — Royal Fairytale Theme Park

Website landing page bergaya *luxury editorial* untuk konsep taman hiburan tematik **Zafira Wonderland**. Dibangun dengan arsitektur web statis modern menggunakan HTML5, Tailwind CSS, custom CSS design system, dan Vanilla JavaScript (ES6).

## ✨ Fitur Utama
- **3-State Atmosphere Switcher:** Transisi suasana halaman antara *Morning*, *Golden Dusk*, dan *Royal Twilight* lengkap dengan efek partikel kanvas.
- **5 Kerajaan Tematik (Expanding Showcase):** Panel akordeon interaktif untuk menjelajahi *Royal Castle Courtyard*, *Enchanted Blossom Garden*, *Whispering Forest*, *Cloudspire Thrill Valley*, dan *Frostlight Snow Village*.
- **Peta Kerajaan Interaktif (SVG):** Pin zona yang dapat diklik untuk menampilkan preview foto, tingkat keramaian, wahana unggulan, dan fasilitas terdekat.
- **Katalog Wahana & Filter:** 12 wahana dengan filter kategori (*Semua*, *Ramah Anak*, *Keluarga*, *Ekstrem*, *Spot Foto*), modal detail, indikator antrean, dan fitur simpan favorit (`localStorage`).
- **Jadwal Parade & Pertunjukan Harian:** Timeline otomatis yang mendeteksi jam berjalan dan menandai pertunjukan yang sedang berlangsung atau selesai.
- **Kalkulator Tiket & Paket Rombongan:** Perhitungan harga *weekday/weekend*, pilihan *add-on*, dan integrasi *checkout* langsung ke WhatsApp Concierge.
- **Galeri Siang & Malam (Lightbox):** Tata letak *editorial bento grid* dengan filter mode siang/malam dan tampilan lightbox layar penuh.
- **Kuliner Kerajaan & FAQ:** Kartu *Palace Banquet Menu* dan akordeon panduan pengunjung.

## 🗂️ Struktur Proyek
```text
zafira-wonderland/
├── css/
│   ├── tokens.css
│   ├── themes.css
│   ├── animations.css
│   ├── responsive.css
│   └── luxury-overhaul.css
├── images/               # 26 aset foto lokal (.jpeg)
├── js/
│   ├── data.js           # Database konten utama
│   ├── particles.js      # Efek partikel atmosfer
│   ├── atmosphere.js     # Switcher tema & preloader
│   ├── interactions.js   # Render dinamis, peta, modal & filter
│   └── booking-engine.js # Logika kalkulator tiket & WA checkout
├── index.html
└── README.md