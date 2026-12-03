<div align="center">

<img src="../src-tauri/icons/128x128.png" width="96" height="96" alt="Ikon Need Reels">

# Need Reels

**Aplikasi desktop yang ringan untuk TikTok, YouTube Shorts, Facebook Reels, Instagram Reels dan Douyin.**

Tonton video pendek dalam tetingkap kecil tersendiri, dengan gerak isyarat leret, sentiasa di atas,
klik tembus dan 30 bahasa antara muka. Percuma dan sumber terbuka, untuk Windows, macOS dan Linux.

[![Latest release](https://img.shields.io/github/v/release/needsleeps/need-reels?label=release&color=00b8d4)](https://github.com/needsleeps/need-reels/releases/latest)
[![Downloads](https://img.shields.io/github/downloads/needsleeps/need-reels/total?color=00b8d4)](https://github.com/needsleeps/need-reels/releases)
[![Build](https://img.shields.io/github/actions/workflow/status/needsleeps/need-reels/release.yml?label=build)](https://github.com/needsleeps/need-reels/actions/workflows/release.yml)
[![License: MIT](https://img.shields.io/github/license/needsleeps/need-reels?color=2a2d34)](../LICENSE)
![Platforms](https://img.shields.io/badge/platform-Windows%20%7C%20macOS%20%7C%20Linux-2a2d34)

<!-- LANGS:START -->
[English](../README.md) ·
[ไทย](README.th.md) ·
[日本語](README.ja.md) ·
[简体中文](README.zh-CN.md) ·
[繁體中文](README.zh-TW.md) ·
[한국어](README.ko.md) ·
[Tiếng Việt](README.vi.md) ·
[Bahasa Indonesia](README.id.md) ·
**Bahasa Melayu** ·
[Filipino](README.fil.md) ·
[हिन्दी](README.hi.md) ·
[বাংলা](README.bn.md) ·
[Español](README.es.md) ·
[Português](README.pt.md) ·
[Français](README.fr.md) ·
[Italiano](README.it.md) ·
[Deutsch](README.de.md) ·
[Nederlands](README.nl.md) ·
[Svenska](README.sv.md) ·
[Русский](README.ru.md) ·
[Українська](README.uk.md) ·
[Polski](README.pl.md) ·
[Čeština](README.cs.md) ·
[Română](README.ro.md) ·
[Magyar](README.hu.md) ·
[Ελληνικά](README.el.md) ·
[Türkçe](README.tr.md) ·
[العربية](README.ar.md) ·
[فارسی](README.fa.md) ·
[עברית](README.he.md)
<!-- LANGS:END -->

### [⬇ Muat turun versi terkini](https://github.com/needsleeps/need-reels/releases/latest)

</div>

| Suapan potret dengan butang pintasan yang dipinkan | Tetapan |
| --- | --- |
| ![Need Reels memaparkan suapan video pendek dalam tetingkap potret](images/main.jpg) | ![Dialog tetapan Need Reels](images/settings.jpg) |

## Kandungan

- [Mengapa Need Reels](#mengapa-need-reels)
- [Muat turun](#muat-turun)
- [Mula pantas](#mula-pantas)
- [Gerak isyarat](#gerak-isyarat)
- [Ciri-ciri](#ciri-ciri)
- [Laman yang disokong](#laman-yang-disokong)
- [Penyesuaian](#penyesuaian)
- [Soalan lazim](#soalan-lazim)
- [Bina daripada kod sumber dan sumbangan](#bina-daripada-kod-sumber-dan-sumbangan)

## Mengapa Need Reels

- **Satu tetingkap kecil untuk lima laman.** TikTok, YouTube Shorts, Facebook Reels, Instagram
  Reels dan Douyin. Tukar laman dengan satu klik, dan semuanya berkongsi tetapan yang sama.
- **Dibina untuk berada di sebelah kerja atau permainan anda.** Susun atur potret (telefon),
  sentiasa di atas, kelegapan boleh laras dan klik tembus supaya klik tetikus menembusi tetingkap.
- **Hanya video.** Menu, bar sisi dan bar tatal laman disembunyikan. Klip dan komennya
  memenuhi tetingkap dari tepi ke tepi.
- **Kecil dan ringan.** Muat turun hanya beberapa megabait. Aplikasi ini menggunakan webview
  yang sudah ada dalam sistem anda, bukan membawa pelayar sendiri.
- **Bebas anda ubah.** CSS dan JavaScript anda sendiri, pintasan yang boleh ditetapkan, lesen MIT.

## Muat turun

Dapatkan fail untuk sistem anda daripada
[keluaran terkini](https://github.com/needsleeps/need-reels/releases/latest):

| Sistem | Fail |
| --- | --- |
| Windows 10/11 (64-bit) | `Need.Reels_x.y.z_x64-setup.exe` (atau `.msi`) |
| macOS, Apple Silicon | `Need.Reels_x.y.z_aarch64.dmg` |
| macOS, Intel | `Need.Reels_x.y.z_x64.dmg` |
| Linux (64-bit) | `.AppImage`, `.deb` atau `.rpm` |

- **Windows** ialah sistem tempat aplikasi ini dibangunkan dan diuji. Aplikasi memerlukan
  runtime WebView2, yang sudah ada dalam Windows 11. Jika tiada, pemasang akan memuat turunnya.
- Pakej **macOS dan Linux** dibina secara automatik tetapi belum pernah dijalankan oleh
  penyelenggara projek. Sila [laporkan](https://github.com/needsleeps/need-reels/issues) apa
  yang berfungsi dan apa yang tidak.
- **Linux** memerlukan codec GStreamer untuk H.264/AAC bagi memainkan klip (contohnya
  `gstreamer1.0-libav` dan `gstreamer1.0-plugins-good` pada Debian/Ubuntu).
- Pakej ini tidak ditandatangani kod. Windows SmartScreen mungkin meminta pengesahan. Pada
  macOS, jalankan `xattr -cr "/Applications/Need Reels.app"` sekali jika aplikasi dilaporkan
  rosak.
- Kemas kini dimuat turun dari dalam aplikasi dan disahkan dengan kunci tandatangan projek.
- Versi 0.1.0 tidak dapat memainkan klip TikTok atau Douyin. Gunakan versi 0.1.1 atau lebih baharu.

## Mula pantas

1. Pasang dan buka Need Reels.
2. Log masuk ke laman yang anda mahu tonton. Douyin dan YouTube Shorts juga boleh dimainkan
   tanpa akaun. Aplikasi ini menyimpan profil pelayar sendiri, berasingan daripada pelayar anda.
3. Klik butang bulat terapung untuk membuka kawalan. Seret butang itu untuk mengalihkannya.
4. Buka **Tetapan** (ikon gelangsar) untuk menukar laman, menukar bahasa, menghidupkan atau
   mematikan ciri dan memilih sehingga 8 **butang pintasan yang dipinkan** di sebelah butang terapung.
5. Seret ke atas atau ke bawah pada klip untuk klip seterusnya atau sebelumnya. Klik dua kali untuk menyukai.

## Gerak isyarat

Gunakan tetikus (klik dan seret) atau sentuhan.

| Gerak isyarat | Tindakan |
| --- | --- |
| Seret ke atas / ke bawah | Klip seterusnya / sebelumnya |
| Tengah → kiri | Sembunyikan menu laman |
| Tepi kiri → tengah | Tunjukkan menu laman |
| Tengah → kanan | Buka profil pencipta dalam tetingkap tindanan |
| Tepi kanan → tengah | Buka komen |
| Leret ke kiri di dalam tindanan profil | Tutup tindanan |
| Klik dua kali pada klip | Suka (tidak pernah membatalkan suka) |

## Ciri-ciri

**Menonton**

- Lima laman dalam satu aplikasi. Tukar laman dari kawalan, dialog tetapan atau dulang sistem.
- Susun atur landskap atau potret (telefon). Setiap satu mengingati saiz tetingkapnya sendiri.
- Pemain dan komen memenuhi tetingkap. Dalam tetingkap sempit, komen dibuka sebagai helaian
  bawah di atas klip, jadi pemain tidak terhimpit.
- Latar belakang kabur yang diambil daripada klip yang sedang dimainkan, bukan bar kelabu kosong.
- Main automatik klip seterusnya.
- Langkau klip tajaan di TikTok (dihidupkan secara lalai; boleh dimatikan dalam Tetapan).
- Profil dibuka dalam tetingkap tindanan, jadi kedudukan suapan tidak berubah.
- Klip dijeda apabila tetingkap disembunyikan ke dulang sistem.

**Tetingkap**

- Sentiasa di atas, bar tajuk tersembunyi, kelegapan boleh laras (Windows) dan klik tembus.
- Alihkan tetingkap tanpa bar tajuk: seret jalur 22 px di bahagian atas, pemegang pada kawalan
  terapung, atau tahan `Alt` dan seret di mana-mana.
- Pintasan global: `Ctrl+Alt+Shift+X` klik tembus, `Ctrl+Alt+Shift+H` tunjuk/sembunyi
  (kedua-duanya boleh ditukar).
- Menu dulang sistem dengan semua suis, navigasi dan semakan kemas kini.

**Antara muka**

- Kawalan bulat terapung yang boleh diletakkan di mana-mana. Kedudukannya diingati.
- Sehingga 8 butang pintasan yang dipinkan di sebelah butang terapung, dalam lajur atau baris.
- Dialog tetapan dalam **30 bahasa**, mengikut bahasa sistem atau pilihan anda, dengan
  susun atur kanan ke kiri untuk bahasa Arab, Parsi dan Ibrani.
- Bar tatal tersembunyi. Halaman masih boleh ditatal seperti biasa.
- "Jangan ganggu" untuk Facebook: meredam bunyi pemberitahuan serta menyembunyikan tab sembang
  dan pop timbul, sambil mengekalkan bunyi klip.

**Terbuka dan selamat**

- Kemas kini automatik yang ditandatangani daripada GitHub Releases.
- Laman video hanya boleh memanggil satu arahan yang disahkan dalam aplikasi. Laman itu tidak
  boleh mencapai fail anda, pengemas kini atau apa-apa yang lain.
- Tiada akaun dengan projek ini, tiada analitik, tiada iklan yang ditambah oleh aplikasi.

<details>
<summary><b>Bahasa antara muka (30)</b></summary>

English, ไทย, 日本語, 简体中文, 繁體中文, 한국어, Tiếng Việt, Bahasa Indonesia, Bahasa Melayu,
Filipino, हिन्दी, বাংলা, Español, Português, Français, Italiano, Deutsch, Nederlands,
Svenska, Русский, Українська, Polski, Čeština, Română, Magyar, Ελληνικά, Türkçe, العربية,
فارسی, עברית.

Kebanyakan terjemahan dibuat dengan bantuan mesin dan belum disemak oleh penutur asli.
Pembetulan amat dialu-alukan: failnya ada dalam `src-tauri/inject/locales/`.

</details>

## Laman yang disokong

| Laman | Perlu akaun untuk menonton | Status |
| --- | --- | --- |
| TikTok | Disyorkan | Diuji pada Windows |
| YouTube Shorts | Tidak | Diuji pada Windows |
| Douyin (抖音) | Tidak | Diuji pada Windows, tanpa log masuk |
| Facebook Reels | Ya | Disokong; belum diuji semula pada versi semasa |
| Instagram Reels | Ya | Percubaan; belum disahkan dengan akaun |

Untuk menyukai, mengulas dan mengikut, anda sentiasa perlu log masuk di laman tersebut.

## Penyesuaian

Dulang sistem → *Open settings folder* membuka direktori konfigurasi:

| Fail | Tujuan |
| --- | --- |
| `settings.json` | Semua pilihan, termasuk pintasan, saiz, `ambient_fps`, halaman mula bagi setiap laman (`start_urls`) dan suis WebView2 tambahan pada Windows (`webview_args`) |
| `user.css` | CSS anda sendiri, digunakan pada semua laman yang disokong |
| `user.js` | JavaScript anda sendiri, dijalankan pada semua laman yang disokong |

Mulakan semula aplikasi selepas mengedit fail ini. Contoh `user.css`:

```css
:root { --nr-sheet-height: 75vh; }                         /* ketinggian helaian bawah komen */
#nr-bar button { background: rgba(254, 44, 85, .85); }     /* tukar warna kawalan terapung */
```

## Soalan lazim

**Adakah ini aplikasi rasmi?**
Tidak. Need Reels ialah projek sumber terbuka yang bebas. Projek ini tidak bergabung dengan,
tidak disokong dan tidak ditaja oleh TikTok/Douyin/ByteDance, Google/YouTube atau
Meta/Facebook/Instagram. Aplikasi ini hanya memaparkan laman-laman tersebut dan menambah
kawalan setempat di atasnya. Penggunaan setiap laman masih tertakluk kepada terma laman itu.

**Adakah aplikasi ini memuat turun video atau membuang iklan?**
Aplikasi tidak memuat turun video. Di TikTok, aplikasi boleh melangkau klip tajaan: ciri ini dihidupkan
secara lalai dan boleh dimatikan dalam Tetapan. Selain itu, laman dipaparkan seadanya.

**Adakah kata laluan saya selamat?**
Anda log masuk di laman sebenar dalam aplikasi. Need Reels tidak membaca atau menyimpan kata
laluan anda. Sesi kekal dalam profil pelayar aplikasi itu sendiri pada komputer anda.

**Log masuk dengan Google atau Facebook ditolak. Apa yang boleh saya buat?**
Sesetengah laman menolak butang itu dalam pelayar terbenam. Log masuk dengan kod QR atau
dengan nombor telefon / e-mel.

**Mengapa pengadun kelantangan Windows menunjukkan "Microsoft Edge WebView2"?**
Aplikasi memainkan video melalui webview sistem, dan Windows menamakan bunyi itu mengikutnya.
Nama ini tidak boleh ditukar dari aplikasi.

**Klip tidak dapat dimainkan pada Linux.**
Pasang codec GStreamer H.264/AAC (lihat [Muat turun](#muat-turun)).

**Gerak isyarat atau latar belakang berhenti berfungsi.**
Setiap laman disokong berdasarkan struktur halamannya sekarang. Apabila sesebuah laman direka
semula, ciri boleh rosak sehingga aplikasi dikemas kini. Sila
[buka isu](https://github.com/needsleeps/need-reels/issues).

## Bina daripada kod sumber dan sumbangan

Arahan binaan, susunan kod dan proses keluaran ada dalam
[README bahasa Inggeris](../README.md#build-from-source).

- Jumpa masalah? [Buka isu](https://github.com/needsleeps/need-reels/issues) dan
  nyatakan laman, sistem dan versi aplikasi.
- Mahu membetulkan terjemahan? Edit fail bahasa anda dalam `src-tauri/inject/locales/`.
- Jika Need Reels berguna kepada anda, ⭐ di GitHub membantu orang lain menemuinya.

## Lesen

[MIT](../LICENSE)
