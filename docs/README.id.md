<div align="center">

<img src="../src-tauri/icons/128x128.png" width="96" height="96" alt="Ikon Need Reels">

# Need Reels

**Aplikasi desktop ringan untuk TikTok, YouTube Shorts, Facebook Reels, Instagram Reels, dan Douyin.**

Tonton video pendek di jendela kecil tersendiri, dengan gestur usap, selalu di atas,
klik tembus, dan 30 bahasa antarmuka. Gratis dan sumber terbuka, untuk Windows, macOS, dan Linux.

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
**Bahasa Indonesia** ·
[Bahasa Melayu](README.ms.md) ·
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

### [⬇ Unduh versi terbaru](https://github.com/needsleeps/need-reels/releases/latest)

</div>

| Feed potret dengan tombol pintas yang disematkan | Pengaturan |
| --- | --- |
| ![Need Reels menampilkan feed video pendek di jendela potret](images/main.jpg) | ![Dialog pengaturan Need Reels](images/settings.jpg) |

## Daftar isi

- [Mengapa Need Reels](#mengapa-need-reels)
- [Unduh](#unduh)
- [Mulai cepat](#mulai-cepat)
- [Gestur](#gestur)
- [Fitur](#fitur)
- [Situs yang didukung](#situs-yang-didukung)
- [Kustomisasi](#kustomisasi)
- [FAQ](#faq)
- [Build dari kode sumber dan kontribusi](#build-dari-kode-sumber-dan-kontribusi)

## Mengapa Need Reels

- **Satu jendela kecil untuk lima situs.** TikTok, YouTube Shorts, Facebook Reels, Instagram
  Reels, dan Douyin. Pindah situs dengan satu klik, dan semuanya memakai pengaturan yang sama.
- **Dibuat untuk menemani kerja atau game Anda.** Tata letak potret (ponsel), selalu di atas,
  opasitas yang bisa diatur, dan klik tembus agar klik mouse menembus jendela.
- **Hanya videonya.** Menu, bilah samping, dan bilah gulir situs disembunyikan. Klip dan
  komentarnya mengisi jendela dari tepi ke tepi.
- **Kecil dan ringan.** Unduhannya hanya beberapa megabyte. Aplikasi ini memakai webview yang
  sudah ada di sistem Anda, bukan membawa browser sendiri.
- **Bebas Anda ubah.** CSS dan JavaScript Anda sendiri, pintasan yang bisa diatur, lisensi MIT.

## Unduh

Ambil berkas untuk sistem Anda dari
[rilis terbaru](https://github.com/needsleeps/need-reels/releases/latest):

| Sistem | Berkas |
| --- | --- |
| Windows 10/11 (64-bit) | `Need.Reels_x.y.z_x64-setup.exe` (atau `.msi`) |
| macOS, Apple Silicon | `Need.Reels_x.y.z_aarch64.dmg` |
| macOS, Intel | `Need.Reels_x.y.z_x64.dmg` |
| Linux (64-bit) | `.AppImage`, `.deb`, atau `.rpm` |

- **Windows** adalah sistem tempat aplikasi ini dikembangkan dan diuji. Aplikasi memerlukan
  runtime WebView2, yang sudah ada di Windows 11. Jika belum ada, penginstal akan mengunduhnya.
- Paket **macOS dan Linux** dibuat secara otomatis, tetapi belum pernah dijalankan oleh
  pengelola proyek. Mohon [laporkan](https://github.com/needsleeps/need-reels/issues) apa yang
  berfungsi dan apa yang tidak.
- **Linux** memerlukan codec GStreamer untuk H.264/AAC agar klip bisa diputar (misalnya
  `gstreamer1.0-libav` dan `gstreamer1.0-plugins-good` di Debian/Ubuntu).
- Paket-paket ini tidak ditandatangani (code signing). Windows SmartScreen mungkin meminta
  konfirmasi. Di macOS, jalankan `xattr -cr "/Applications/Need Reels.app"` satu kali jika
  aplikasi dilaporkan rusak.
- Pembaruan diunduh dari dalam aplikasi dan diverifikasi dengan kunci tanda tangan proyek.
- Versi 0.1.0 tidak bisa memutar klip TikTok atau Douyin. Gunakan versi 0.1.1 atau yang lebih baru.

## Mulai cepat

1. Instal dan buka Need Reels.
2. Masuk ke situs yang ingin Anda tonton. Douyin dan YouTube Shorts juga bisa diputar tanpa
   akun. Aplikasi ini memakai profil browser sendiri, terpisah dari browser Anda.
3. Klik tombol bulat yang mengambang untuk membuka kontrol. Seret tombol itu untuk memindahkannya.
4. Buka **Pengaturan** (ikon penggeser) untuk berpindah situs, mengganti bahasa, menyalakan atau
   mematikan fitur, dan memilih hingga 8 **tombol pintas yang disematkan** di samping tombol mengambang.
5. Seret ke atas atau ke bawah pada klip untuk klip berikutnya atau sebelumnya. Klik dua kali untuk menyukai.

## Gestur

Gunakan mouse (klik lalu seret) atau sentuhan.

| Gestur | Tindakan |
| --- | --- |
| Seret ke atas / ke bawah | Klip berikutnya / sebelumnya |
| Tengah → kiri | Sembunyikan menu situs |
| Tepi kiri → tengah | Tampilkan menu situs |
| Tengah → kanan | Buka profil kreator di jendela overlay |
| Tepi kanan → tengah | Buka komentar |
| Usap ke kiri di dalam overlay profil | Tutup overlay |
| Klik dua kali pada klip | Suka (tidak pernah membatalkan suka) |

## Fitur

**Menonton**

- Lima situs dalam satu aplikasi. Pindah situs dari kontrol, dialog pengaturan, atau baki sistem.
- Tata letak lanskap atau potret (ponsel). Masing-masing mengingat ukuran jendelanya sendiri.
- Pemutar dan komentar mengisi jendela. Di jendela sempit, komentar terbuka sebagai lembar
  bawah di atas klip, sehingga pemutar tidak terhimpit.
- Latar belakang buram yang diambil dari klip yang sedang diputar, bukan bilah abu-abu polos.
- Putar otomatis klip berikutnya.
- Lewati klip bersponsor di TikTok (aktif secara default; bisa dimatikan di Pengaturan).
- Profil terbuka di jendela overlay, sehingga posisi feed tidak berubah.
- Klip dijeda saat jendela disembunyikan ke baki sistem.

**Jendela**

- Selalu di atas, bilah judul tersembunyi, opasitas yang bisa diatur (Windows), dan klik tembus.
- Memindahkan jendela tanpa bilah judul: seret strip 22 px di bagian atas, pegangan di kontrol
  mengambang, atau tahan `Alt` lalu seret di mana saja.
- Pintasan global: `Ctrl+Alt+Shift+X` klik tembus, `Ctrl+Alt+Shift+H` tampilkan/sembunyikan
  (keduanya bisa diubah).
- Menu baki sistem berisi semua sakelar, navigasi, dan pemeriksaan pembaruan.

**Antarmuka**

- Kontrol bulat mengambang yang bisa diletakkan di mana saja. Posisinya diingat.
- Hingga 8 tombol pintas yang disematkan di samping tombol mengambang, dalam kolom atau baris.
- Dialog pengaturan dalam **30 bahasa**, mengikuti bahasa sistem atau pilihan Anda, dengan
  tata letak kanan-ke-kiri untuk bahasa Arab, Persia, dan Ibrani.
- Bilah gulir tersembunyi. Halaman tetap bisa digulir seperti biasa.
- "Jangan ganggu" untuk Facebook: membisukan suara notifikasi serta menyembunyikan tab obrolan
  dan pop-up, sementara suara klip tetap terdengar.

**Terbuka dan aman**

- Pembaruan otomatis yang ditandatangani dari GitHub Releases.
- Situs video hanya bisa memanggil satu perintah yang divalidasi di dalam aplikasi. Situs tidak
  bisa menjangkau berkas Anda, pembaru aplikasi, atau hal lainnya.
- Tanpa akun untuk proyek ini, tanpa analitik, dan tanpa iklan tambahan dari aplikasi.

<details>
<summary><b>Bahasa antarmuka (30)</b></summary>

English, ไทย, 日本語, 简体中文, 繁體中文, 한국어, Tiếng Việt, Bahasa Indonesia, Bahasa Melayu,
Filipino, हिन्दी, বাংলা, Español, Português, Français, Italiano, Deutsch, Nederlands,
Svenska, Русский, Українська, Polski, Čeština, Română, Magyar, Ελληνικά, Türkçe, العربية,
فارسی, עברית.

Sebagian besar terjemahan dibuat dengan bantuan mesin dan belum diperiksa oleh penutur asli.
Koreksi sangat diterima: berkasnya ada di `src-tauri/inject/locales/`.

</details>

## Situs yang didukung

| Situs | Perlu akun untuk menonton | Status |
| --- | --- | --- |
| TikTok | Disarankan | Diuji di Windows |
| YouTube Shorts | Tidak | Diuji di Windows |
| Douyin (抖音) | Tidak | Diuji di Windows, tanpa masuk akun |
| Facebook Reels | Ya | Didukung; belum diuji ulang pada versi saat ini |
| Instagram Reels | Ya | Eksperimental; belum diverifikasi dengan akun |

Untuk menyukai, berkomentar, dan mengikuti, Anda selalu harus masuk ke akun di situs tersebut.

## Kustomisasi

Baki sistem → *Open settings folder* membuka direktori konfigurasi:

| Berkas | Kegunaan |
| --- | --- |
| `settings.json` | Semua opsi, termasuk pintasan, ukuran, `ambient_fps`, halaman awal per situs (`start_urls`), dan sakelar WebView2 tambahan di Windows (`webview_args`) |
| `user.css` | CSS Anda sendiri, diterapkan ke semua situs yang didukung |
| `user.js` | JavaScript Anda sendiri, dijalankan di semua situs yang didukung |

Mulai ulang aplikasi setelah mengubah berkas-berkas ini. Contoh `user.css`:

```css
:root { --nr-sheet-height: 75vh; }                         /* tinggi lembar bawah komentar */
#nr-bar button { background: rgba(254, 44, 85, .85); }     /* ganti warna kontrol mengambang */
```

## FAQ

**Apakah ini aplikasi resmi?**
Bukan. Need Reels adalah proyek sumber terbuka yang independen. Proyek ini tidak berafiliasi
dengan, tidak didukung, dan tidak disponsori oleh TikTok/Douyin/ByteDance, Google/YouTube, atau
Meta/Facebook/Instagram. Aplikasi ini hanya menampilkan situs-situs tersebut dan menambahkan
kontrol lokal di atasnya. Penggunaan setiap situs tetap tunduk pada ketentuan situs itu.

**Apakah aplikasi ini mengunduh video atau menghapus iklan?**
Aplikasi tidak mengunduh video. Di TikTok, aplikasi bisa melewati klip bersponsor: fitur ini aktif
secara default dan bisa dimatikan di Pengaturan. Selain itu, situs ditampilkan apa adanya.

**Apakah kata sandi saya aman?**
Anda masuk di situs asli di dalam aplikasi. Need Reels tidak membaca atau menyimpan kata sandi
Anda. Sesi tersimpan di profil browser milik aplikasi di komputer Anda.

**Masuk dengan Google atau Facebook ditolak. Apa yang bisa saya lakukan?**
Beberapa situs menolak tombol itu di dalam browser tertanam. Masuklah dengan kode QR atau
dengan nomor telepon / e-mail.

**Mengapa mixer volume Windows menampilkan "Microsoft Edge WebView2"?**
Aplikasi memutar video melalui webview sistem, dan Windows menamai suaranya dengan nama itu.
Nama ini tidak bisa diubah dari aplikasi.

**Klip tidak bisa diputar di Linux.**
Instal codec GStreamer H.264/AAC (lihat [Unduh](#unduh)).

**Gestur atau latar belakang berhenti berfungsi.**
Setiap situs didukung berdasarkan struktur halamannya saat ini. Jika sebuah situs didesain
ulang, fitur bisa rusak sampai aplikasi diperbarui. Mohon
[buat issue](https://github.com/needsleeps/need-reels/issues).

## Build dari kode sumber dan kontribusi

Petunjuk build, susunan kode, dan proses rilis ada di
[README bahasa Inggris](../README.md#build-from-source).

- Menemukan masalah? [Buat issue](https://github.com/needsleeps/need-reels/issues) dan
  sebutkan situs, sistem, dan versi aplikasinya.
- Ingin memperbaiki terjemahan? Ubah berkas bahasa Anda di `src-tauri/inject/locales/`.
- Jika Need Reels berguna bagi Anda, ⭐ di GitHub membantu orang lain menemukannya.

## Lisensi

[MIT](../LICENSE)
