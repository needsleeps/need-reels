<div align="center">

<img src="../src-tauri/icons/128x128.png" width="96" height="96" alt="Pictograma Need Reels">

# Need Reels

**O aplicație ușoară de desktop pentru TikTok, YouTube Shorts, Facebook Reels, Instagram Reels și Douyin.**

Urmărește videoclipuri scurte într-o fereastră mică, separată, cu gesturi de glisare, mereu deasupra,
clic prin fereastră și 30 de limbi de interfață. Gratuită și open source, pentru Windows, macOS și Linux.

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
**Română** ·
[Magyar](README.hu.md) ·
[Ελληνικά](README.el.md) ·
[Türkçe](README.tr.md) ·
[العربية](README.ar.md) ·
[فارسی](README.fa.md) ·
[עברית](README.he.md)
<!-- LANGS:END -->

### [⬇ Descarcă cea mai nouă versiune](https://github.com/needsleeps/need-reels/releases/latest)

</div>

| Feed în format portret, cu butoane de comandă rapidă | Setări |
| --- | --- |
| ![Need Reels afișând un feed de videoclipuri scurte într-o fereastră portret](images/main.jpg) | ![Fereastra de setări Need Reels](images/settings.jpg) |

## Cuprins

- [De ce Need Reels](#de-ce-need-reels)
- [Descărcare](#descărcare)
- [Pornire rapidă](#pornire-rapidă)
- [Gesturi](#gesturi)
- [Funcții](#funcții)
- [Site-uri acceptate](#site-uri-acceptate)
- [Personalizare](#personalizare)
- [Întrebări frecvente](#întrebări-frecvente)
- [Compilare din sursă și contribuții](#compilare-din-sursă-și-contribuții)

## De ce Need Reels

- **O singură fereastră mică pentru cinci site-uri.** TikTok, YouTube Shorts, Facebook Reels, Instagram
  Reels și Douyin. Le schimbi cu un clic și au aceleași setări.
- **Făcută să stea lângă lucru sau lângă joc.** Aspect portret (telefon), mereu deasupra,
  opacitate reglabilă și clic prin fereastră, astfel încât mouse-ul trece prin ea.
- **Doar videoclipul.** Meniurile, barele laterale și barele de derulare ale site-ului sunt ascunse.
  Clipul și comentariile umplu fereastra de la o margine la alta.
- **Mică și ușoară.** Descarci doar câțiva megabytes. Folosește componenta WebView care există
  deja în sistem, în loc să includă un browser întreg.
- **O schimbi cum vrei.** CSS și JavaScript proprii, comenzi rapide de la tastatură configurabile, licență MIT.

## Descărcare

Ia fișierul pentru sistemul tău din
[cea mai nouă versiune](https://github.com/needsleeps/need-reels/releases/latest):

| Sistem | Fișier |
| --- | --- |
| Windows 10/11 (64 de biți) | `Need.Reels_x.y.z_x64-setup.exe` (sau `.msi`) |
| macOS, Apple Silicon | `Need.Reels_x.y.z_aarch64.dmg` |
| macOS, Intel | `Need.Reels_x.y.z_x64.dmg` |
| Linux (64 de biți) | `.AppImage`, `.deb` sau `.rpm` |

- **Windows** este sistemul pe care aplicația este dezvoltată și testată. Are nevoie de
  WebView2, care există deja în Windows 11. Dacă lipsește, programul de instalare îl descarcă.
- Pachetele pentru **macOS și Linux** sunt generate automat, dar autorul nu le-a rulat
  încă. Te rugăm să [raportezi](https://github.com/needsleeps/need-reels/issues) ce
  merge și ce nu.
- **Linux** are nevoie de codecurile GStreamer pentru H.264/AAC ca să redea clipurile (de exemplu
  `gstreamer1.0-libav` și `gstreamer1.0-plugins-good` pe Debian/Ubuntu).
- Pachetele nu sunt semnate digital. Windows SmartScreen poate cere confirmare. Pe
  macOS, rulează o dată `xattr -cr "/Applications/Need Reels.app"` dacă sistemul spune că
  aplicația este deteriorată.
- Actualizările se descarcă din aplicație și sunt verificate cu cheia de semnare a proiectului.
- Versiunea 0.1.0 nu putea reda clipuri de pe TikTok sau Douyin. Folosește 0.1.1 sau una mai nouă.

## Pornire rapidă

1. Instalează și deschide Need Reels.
2. Conectează-te pe site-ul pe care vrei să-l urmărești. Douyin și YouTube Shorts merg și fără
   cont. Aplicația are propriul profil de browser, separat de browserul tău.
3. Dă clic pe butonul rotund plutitor ca să deschizi comenzile. Trage-l ca să-l muți.
4. Deschide **Setări** (pictograma cu glisoare) ca să schimbi site-ul sau limba, să activezi ori să
   dezactivezi funcții și să alegi până la 8 **butoane de comandă rapidă** care rămân lângă butonul plutitor.
5. Trage în sus sau în jos pe un clip pentru următorul sau precedentul. Dublu clic pentru a aprecia.

## Gesturi

Folosește mouse-ul (clic și tragere) sau atingerea.

| Gest | Acțiune |
| --- | --- |
| Tragere în sus / în jos | Clipul următor / precedent |
| Centru → stânga | Ascunde meniurile site-ului |
| Marginea stângă → centru | Afișează meniurile site-ului |
| Centru → dreapta | Deschide profilul creatorului într-o fereastră suprapusă |
| Marginea dreaptă → centru | Deschide comentariile |
| Glisare spre stânga în fereastra suprapusă a profilului | O închide |
| Dublu clic pe un clip | Apreciere (nu retrage niciodată aprecierea) |

## Funcții

**Vizionare**

- Cinci site-uri într-o singură aplicație. Le schimbi din comenzi, din fereastra de setări sau din bara de sistem.
- Aspect peisaj sau portret (telefon). Fiecare își ține minte propria dimensiune a ferestrei.
- Playerul și comentariile umplu fereastra. În ferestrele înguste, comentariile se deschid ca un
  panou de jos, peste clip, în loc să înghesuie playerul.
- Fundal estompat luat din clipul redat, în locul benzilor gri.
- Redarea automată a clipului următor.
- Omiterea clipurilor sponsorizate de pe TikTok (activată implicit; poate fi dezactivată din Setări).
- Profilurile se deschid într-o fereastră suprapusă, așa că feedul rămâne exact unde era.
- Clipurile se pun pe pauză când fereastra este ascunsă în bara de sistem.

**Fereastră**

- Mereu deasupra, bară de titlu ascunsă, opacitate reglabilă (Windows) și clic prin fereastră.
- Mutarea unei ferestre fără bară de titlu: trage de banda de sus, de 22 px, de mânerul din
  comenzile plutitoare sau ține apăsat `Alt` și trage de oriunde.
- Comenzi rapide globale: `Ctrl+Alt+Shift+X` clic prin fereastră, `Ctrl+Alt+Shift+H` afișează/ascunde
  (ambele pot fi schimbate).
- Meniu în bara de sistem cu toate comutatoarele, navigarea și verificarea actualizărilor.

**Interfață**

- Comenzi rotunde plutitoare care pot fi puse oriunde. Poziția este ținută minte.
- Până la 8 butoane de comandă rapidă lângă butonul plutitor, pe o coloană sau pe un rând.
- Fereastră de setări în **30 de limbi**, după limba sistemului sau după alegerea ta, cu
  aspect de la dreapta la stânga pentru arabă, persană și ebraică.
- Bare de derulare ascunse. Paginile se derulează în continuare normal.
- Facebook „nu deranja”: oprește sunetele notificărilor și ascunde filele de chat și ferestrele pop-up,
  dar păstrează sunetul clipului.

**Deschisă și sigură**

- Actualizări automate semnate, din GitHub Releases.
- Site-urile video pot apela exact o singură comandă validată din aplicație. Nu pot ajunge la
  fișierele tale, la sistemul de actualizare sau la altceva.
- Fără cont la acest proiect, fără analiză de date, fără reclame adăugate de aplicație.

<details>
<summary><b>Limbi de interfață (30)</b></summary>

English, ไทย, 日本語, 简体中文, 繁體中文, 한국어, Tiếng Việt, Bahasa Indonesia, Bahasa Melayu,
Filipino, हिन्दी, বাংলা, Español, Português, Français, Italiano, Deutsch, Nederlands,
Svenska, Русский, Українська, Polski, Čeština, Română, Magyar, Ελληνικά, Türkçe, العربية,
فارسی, עברית.

Majoritatea traducerilor au fost făcute cu ajutorul traducerii automate și nu au fost verificate de
vorbitori nativi. Corecturile sunt binevenite: fișierele sunt în `src-tauri/inject/locales/`.

</details>

## Site-uri acceptate

| Site | Cont necesar pentru vizionare | Stare |
| --- | --- | --- |
| TikTok | Recomandat | Testat pe Windows |
| YouTube Shorts | Nu | Testat pe Windows |
| Douyin (抖音) | Nu | Testat pe Windows, fără conectare |
| Facebook Reels | Da | Acceptat; netestat din nou pe versiunea curentă |
| Instagram Reels | Da | Experimental; încă neverificat cu un cont |

Ca să apreciezi, să comentezi și să urmărești pe cineva, trebuie să fii mereu conectat pe site-ul respectiv.

## Personalizare

Bara de sistem → *Open settings folder* deschide folderul de configurare:

| Fișier | Rol |
| --- | --- |
| `settings.json` | Toate opțiunile, inclusiv comenzile rapide, dimensiunile, `ambient_fps`, pagina de pornire pentru fiecare site (`start_urls`) și opțiuni WebView2 suplimentare pe Windows (`webview_args`) |
| `user.css` | CSS-ul tău, aplicat pe fiecare site acceptat |
| `user.js` | JavaScript-ul tău, rulat pe fiecare site acceptat |

Repornește aplicația după ce modifici aceste fișiere. Exemplu de `user.css`:

```css
:root { --nr-sheet-height: 75vh; }                         /* height of the comment bottom sheet */
#nr-bar button { background: rgba(254, 44, 85, .85); }     /* recolour the floating controls */
```

## Întrebări frecvente

**Este o aplicație oficială?**
Nu. Need Reels este un proiect open source independent. Nu este afiliat, aprobat
sau sponsorizat de TikTok/Douyin/ByteDance, Google/YouTube sau Meta/Facebook/Instagram.
Aplicația doar afișează aceste site-uri și adaugă comenzi locale peste ele. Folosirea fiecărui
site rămâne supusă termenilor acelui site.

**Descarcă videoclipuri sau elimină reclamele?**
Nu descarcă videoclipuri. Pe TikTok poate sări peste clipurile sponsorizate: opțiunea este activată
implicit și poate fi dezactivată din Setări. Tot restul de pe site-uri este afișat așa cum este.

**Parola mea este în siguranță?**
Te conectezi pe site-ul real, în interiorul aplicației. Need Reels nu îți citește și nu îți
stochează parola. Sesiunea rămâne în profilul de browser al aplicației, pe calculatorul tău.

**Conectarea cu Google sau Facebook este refuzată. Ce pot face?**
Unele site-uri blochează aceste butoane în browserele încorporate. Conectează-te cu un cod QR sau
cu telefonul / e-mailul.

**De ce apare „Microsoft Edge WebView2” în mixerul de volum din Windows?**
Aplicația redă video prin componenta WebView a sistemului, iar Windows numește sunetul după ea.
Numele nu poate fi schimbat din aplicație.

**Clipurile nu se redau pe Linux.**
Instalează codecurile GStreamer pentru H.264/AAC (vezi [Descărcare](#descărcare)).

**Un gest sau fundalul nu mai funcționează.**
Fiecare site este acceptat pe baza structurii actuale a paginilor lui. Când un site este
reproiectat, o funcție se poate strica până la actualizarea aplicației. Te rugăm să
[deschizi un tichet](https://github.com/needsleeps/need-reels/issues).

## Compilare din sursă și contribuții

Instrucțiunile de compilare, structura codului și procesul de lansare sunt în
[README-ul în engleză](../README.md#build-from-source).

- Ai găsit o problemă? [Deschide un tichet](https://github.com/needsleeps/need-reels/issues) și
  spune ce site, ce sistem și ce versiune a aplicației folosești.
- Corectezi o traducere? Editează fișierul limbii tale din `src-tauri/inject/locales/`.
- Dacă Need Reels îți este util, o ⭐ pe GitHub îi ajută și pe alții să-l găsească.

## Licență

[MIT](../LICENSE)
