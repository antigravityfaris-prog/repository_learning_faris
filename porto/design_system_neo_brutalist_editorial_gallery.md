# DESIGN SYSTEM: Neo-Brutalist Editorial Gallery

## 1. Filosofi Desain & Konsep Ruang (Spatial Concept)
Desain ini mengadopsi pendekatan **Neo-Brutalism** yang dipadukan dengan tata letak **Swiss Grid Editorial**. Ibarat sebuah ruang galeri seni kontemporer, antarmuka ini mengandalkan:
* **Kontras Tinggi (High Contrast):** Dominasi permukaan putih bersih sebagai ruang bernapas (*negative space*), dipotong secara tegas oleh blok hitam solid dan aksen merah menyala sebagai titik fokus visual (*focal point*).
* **Geometri Tegas (Sharp Geometry):** Penggunaan sudut tajam (`0px` border-radius) pada seluruh kontainer, kartu, dan tombol untuk menciptakan kesan arsitektural yang kokoh, jujur, dan maskulin.
* **Layering & Kolase (Collage Depth):** Menggabungkan fotografi monokrom (hitam-putih kontras tinggi) dengan bentuk geometris merah (lingkaran, persegi panjang) dan coretan garis tangan (*hand-drawn scribbles*) untuk memecah kekakuan grid.

---

## 2. Palet Warna (Color Tokens)

Gunakan sistem warna monokromatik dengan satu warna aksen dominan. Hindari penggunaan gradasi (*gradients*) dan bayangan lembut (*soft drop-shadows*).

```css
:root {
  /* Surface & Canvas (Dinding & Lantai) */
  --bg-canvas: #F8F8F8;          /* Putih tulang/galeri untuk latar utama */
  --bg-surface: #FFFFFF;         /* Putih murni untuk permukaan kartu */
  --bg-inverse: #0B0B0B;         /* Hitam pekat untuk tombol utama & blok kontras */

  /* Typography (Teks) */
  --text-primary: #0B0B0B;       /* Hitam pekat untuk judul dan teks utama */
  --text-secondary: #4A4A4A;     /* Abu-abu gelap untuk deskripsi & sub-teks */
  --text-muted: #767676;         /* Abu-abu sedang untuk label kecil & nomor urut */
  --text-inverse: #FFFFFF;       /* Putih murni di atas latar hitam/merah */

  /* Accent & Focal Point (Instalasi Utama) */
  --accent-red: #F60C0C;         /* Merah menyala (Vibrant Crimson) untuk CTA & elemen grafis */
  --accent-red-hover: #D10000;   /* Merah lebih gelap untuk state hover */

  /* Borders & Dividers (Struktur Grid) */
  --border-strong: #0B0B0B;      /* Garis pembatas tegas (1px - 2px solid) */
  --border-subtle: #E0E0E0;      /* Garis grid tipis antar kartu */
}
```

---

## 3. Tipografi (Typography System)

Tipografi berfungsi sebagai elemen arsitektural utama. Kombinasikan font *Sans-Serif* ekstra tebal yang rapat untuk judul raksasa dengan font *Sans-Serif* geometris yang bersih untuk teks bacaan, serta sedikit sentuhan *Handwritten/Marker* untuk catatan pinggir.

### Rekomendasi Font Family (Google Fonts)
* **Display / Headings:** `'Archivo Black'`, `'Syne'`, atau `'Anton'` (Sangat tebal, lebar, dan berdampak besar).
* **Body / UI / Navigation:** `'Space Grotesk'`, `'Plus Jakarta Sans'`, atau `'Inter'`.
* **Handwritten Accent (Opsional):** `'Caveat'` atau `'Permanent Marker'` (Miring, untuk catatan editorial kecil).

### Hierarki Ukuran & Gaya
| Peran | Font Family | Ukuran (Desktop) | Weight | Line Height | Letter Spacing | Transform |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Display (H1)** | Display | `64px` – `88px` | `900` (Black) | `0.95` (Sangat rapat) | `-0.03em` | `UPPERCASE` |
| **Section Title (H2)** | UI / Sans | `12px` – `14px` | `700` (Bold) | `1.2` | `0.15em` | `UPPERCASE` |
| **Card Title (H3)** | Display | `28px` – `36px` | `800` (ExtraBold) | `1.05` | `-0.02em` | `UPPERCASE` |
| **Stats / Angka Besar** | UI / Sans | `40px` – `48px` | `800` (ExtraBold) | `1.0` | `-0.02em` | `UPPERCASE` |
| **Body Copy** | UI / Sans | `15px` – `16px` | `400` (Regular) | `1.5` | `0.00em` | Normal |
| **Nav & Buttons** | UI / Sans | `11px` – `12px` | `600` (SemiBold) | `1.0` | `0.10em` | `UPPERCASE` |
| **Editorial Note** | Handwritten | `14px` – `16px` | `600` (SemiBold) | `1.2` | `0.02em` | `UPPERCASE` (Rotate `-6deg`) |

---

## 4. Tata Letak & Grid (Spatial Layout)

1. **Container & Margin:**
   * Lebar maksimal kontainer: `1440px` dengan padding sisi kiri-kanan `40px` (Desktop) dan `20px` (Mobile).
   * Gunakan garis horizontal (`1px solid #0B0B0B` atau `#E0E0E0`) untuk memisahkan antar *section* secara tegas.

2. **Navbar (Header):**
   * Tinggi: `80px`, tata letak *Flexbox* (`justify-content: space-between`, `align-items: center`).
   * **Kiri:** Logo teks tebal diikuti titik merah (`STUDIO●`).
   * **Tengah:** Menu navigasi horizontal dengan jarak antar item `32px`. Item aktif memiliki titik merah kecil (`4px` diameter) tepat di bawah teks.
   * **Kanan:** Ikon pencarian (*search*) minimalis + Tombol CTA blok hitam pekat full-height atau ber-padding besar (`START A PROJECT →`).

3. **Hero Section (Asymmetric 3-Column Collage):**
   * **Kolom Kiri (40%):** Eyebrow text kecil di atas (`CREATIVE STUDIO FOR BOLD BRANDS`), diikuti Headline raksasa 3 baris bertumpuk (`IDEAS MOVE PEOPLE`), paragraf singkat di bawahnya, dan dua tombol berdampingan (Tombol Merah Solid + Tombol Play Lingkaran Outlined).
   * **Kolom Tengah (35%):** Titik fokus visual. Foto potret manusia hitam-putih (grayscale kontras tinggi) yang dipotong rapi (*cutout*), ditumpuk di depan bentuk lingkaran merah besar di belakang kepala, dan blok persegi panjang merah dengan aksen coretan garis hitam (*zig-zag scribble*) di bagian bawah.
   * **Kolom Kanan (25%):** Terbagi menjadi dua zona vertikal:
     * *Atas:* Foto arsitektur brutalist hitam-putih vertikal yang ditimpa kotak merah transparan/solid di sisi kanannya, disertai daftar layanan vertikal (`STRATEGY`, `BRANDING`, `WEB DESIGN`, `CONTENT`) dan ikon asterisk merah (`*`).
     * *Bawah (Stats Bar):* 3 kolom metrik berdampingan yang dipisahkan garis vertikal tipis (`1px solid #0B0B0B`): `50+`, `120+`, `8+` dengan label uppercase kecil di bawah masing-masing angka.

4. **Featured Work Section (4-Column Grid):**
   * **Header Bar:** Garis pembatas atas, diikuti label kiri `// FEATURED WORK` dan tautan kanan `VIEW ALL PROJECTS →`.
   * **Grid Kartu:** 4 kolom sejajar (`grid-template-columns: repeat(4, 1fr)`), gap `16px` atau `0px` dengan border pembatas yang jelas.

---

## 5. Spesifikasi Komponen UI (Component Specs)

### A. Tombol (Buttons)
Semua tombol persegi **wajib memiliki `border-radius: 0px`**.
* **Primary Button (Black):**
  * Background: `#0B0B0B`, Text: `#FFFFFF`, Padding: `18px 28px`.
  * Konten: Teks uppercase + ikon panah tipis (`→`) di sebelah kanan.
* **Accent Button (Red):**
  * Background: `#F60C0C`, Text: `#FFFFFF`, Padding: `16px 24px`.
  * Konten: Teks uppercase (`VIEW OUR WORK`) + panah kanan (`→`).
* **Media/Play Button:**
  * Lingkaran sempurna (`48px x 48px`), Border: `1px solid #0B0B0B`, Background: `transparent`.
  * Ikon segitiga play hitam di tengah, disandingkan dengan label teks `WATCH SHOWREEL` di sebelahnya.

### B. Kartu Portofolio (Project Cards)
Setiap kartu memiliki struktur internal terbelah (*Split Card*):
* **Struktur:** Kontainer ber-border `1px solid #E0E0E0` dengan latar `#FFFFFF`.
* **Sisi Kiri Kartu (35% lebar):**
  * Pojok kiri atas: Nomor urut kecil (`01`, `02`, `03`, `04`) warna `#767676`.
  * Tengah: Judul proyek tebal uppercase (`NOVA`, `FØCUS`, `AURA`, `VOLT`) dan kategori kecil di bawahnya (`Brand Identity`, `Website Design`).
  * Bawah: Ikon panah kanan minimalis (`→`).
* **Sisi Kanan Kartu (65% lebar):**
  * Gambar thumbnail proyek dalam gaya **Duotone Merah-Hitam-Putih** (foto hitam-putih kontras tinggi yang dipadukan dengan blok geometris warna `#F60C0C`).
* **Interaksi Hover:**
  * Border kartu berubah menjadi `#0B0B0B`, ikon panah bergeser ke kanan (`transform: translateX(4px)`), dan gambar sedikit membesar (`scale(1.03)`).

### C. Elemen Dekoratif Khas (Signature Accents)
Untuk menjaga identitas visual tetap autentik, tambahkan detail mikro berikut:
* **Prefix Garis Miring:** Gunakan `//` sebelum judul section atau penomoran halaman (contoh: `// 01`, `// FEATURED WORK`).
* **Ikon Asterisk Merah:** Simbol bintang 8-sudut tebal berwarna `#F60C0C` sebagai penanda daftar layanan.
* **Barcode / Garis Vertikal Ritmis:** Tumpukan garis horizontal hitam tipis dengan ketebalan bervariasi sebagai pemisah dekoratif di sebelah blok statistik.

---

## 6. Instruksi Implementasi untuk AI Agent

Jika Anda adalah AI Agent yang bertugas membangun kode (HTML/CSS/Tailwind/React) berdasarkan dokumen ini, ikuti aturan ketat berikut:
1. **DILARANG** menggunakan sudut membulat (`rounded-md`, `rounded-lg`, `border-radius > 0`) kecuali pada tombol Play melingkar dan titik indikator menu aktif.
2. **DILARANG** menggunakan `box-shadow` atau efek *glassmorphism* / *blur*. Kedalaman visual hanya diciptakan melalui tumpukan lapisan warna solid (*flat layering*) dan garis batas tegas.
3. **WAJIB** menerapkan filter `grayscale(100%) contrast(120%)` pada semua aset foto/gambar proyek agar menyatu dengan estetika monokrom, lalu timpa dengan elemen geometris berwarna `#F60C0C`.
4. **Pastikan** tipografi judul utama memiliki `line-height` yang sangat rapat (`0.9` hingga `1.0`) dan menggunakan huruf kapital semua (*all-caps*).
5. **Responsivitas Mobile:** Pada layar kecil (`< 768px`), ubah Hero 3-kolom menjadi tumpukan vertikal (Teks Utama -> Visual Kolase -> Statistik 3-kolom), dan ubah grid portofolio dari 4 kolom menjadi 1 atau 2 kolom.