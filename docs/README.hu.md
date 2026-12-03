<div align="center">

<img src="../src-tauri/icons/128x128.png" width="96" height="96" alt="A Need Reels ikonja">

# Need Reels

**Könnyű asztali alkalmazás a TikTok, a YouTube Shorts, a Facebook Reels, az Instagram Reels és a Douyin nézéséhez.**

Nézd a rövid videókat külön kis ablakban: húzásos kézmozdulatokkal, mindig felül maradó
ablakkal, kattintások átengedésével és 30 nyelvű felülettel. Ingyenes és nyílt forráskódú, Windowsra, macOS-re és Linuxra.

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
[Română](README.ro.md) ·
**Magyar** ·
[Ελληνικά](README.el.md) ·
[Türkçe](README.tr.md) ·
[العربية](README.ar.md) ·
[فارسی](README.fa.md) ·
[עברית](README.he.md)
<!-- LANGS:END -->

### [⬇ A legújabb verzió letöltése](https://github.com/needsleeps/need-reels/releases/latest)

</div>

| Álló hírfolyam rögzített gyorsgombokkal | Beállítások |
| --- | --- |
| ![A Need Reels rövid videók hírfolyamát mutatja álló ablakban](images/main.jpg) | ![A Need Reels beállítási ablaka](images/settings.jpg) |

## Tartalom

- [Miért a Need Reels](#miért-a-need-reels)
- [Letöltés](#letöltés)
- [Első lépések](#első-lépések)
- [Kézmozdulatok](#kézmozdulatok)
- [Funkciók](#funkciók)
- [Támogatott oldalak](#támogatott-oldalak)
- [Testreszabás](#testreszabás)
- [Gyakori kérdések](#gyakori-kérdések)
- [Fordítás forráskódból és közreműködés](#fordítás-forráskódból-és-közreműködés)

## Miért a Need Reels

- **Egy kis ablak öt oldalhoz.** TikTok, YouTube Shorts, Facebook Reels, Instagram
  Reels és Douyin: egy kattintással válthatsz köztük, és a beállításaik közösek.
- **Arra készült, hogy a munka vagy a játék mellett fusson.** Álló (telefonos) elrendezés,
  mindig felül, állítható átlátszatlanság és kattintások átengedése, hogy az egér
  átmenjen az ablakon.
- **Csak a videó.** Az oldal menüi, oldalsávjai és görgetősávjai el vannak rejtve; a klip
  és a hozzászólások széltől szélig kitöltik az ablakot.
- **Kicsi és könnyű.** A letöltés csak néhány megabájt. A rendszerben már meglévő
  webview-t használja, nem hoz magával egy teljes böngészőt.
- **Szabadon alakítható.** Saját CSS és JavaScript, beállítható billentyűparancsok, MIT licenc.

## Letöltés

Töltsd le a rendszerednek megfelelő fájlt a
[legújabb kiadásból](https://github.com/needsleeps/need-reels/releases/latest):

| Rendszer | Fájl |
| --- | --- |
| Windows 10/11 (64 bites) | `Need.Reels_x.y.z_x64-setup.exe` (vagy az `.msi`) |
| macOS, Apple Silicon | `Need.Reels_x.y.z_aarch64.dmg` |
| macOS, Intel | `Need.Reels_x.y.z_x64.dmg` |
| Linux (64 bites) | `.AppImage`, `.deb` vagy `.rpm` |

- Az alkalmazást **Windowson** fejlesztjük és teszteljük. Szükség van a WebView2
  futtatókörnyezetre. Ez a Windows 11-ben már benne van; ha hiányzik, a telepítő letölti.
- A **macOS-es és linuxos** csomagok automatikusan készülnek, de a karbantartó még nem
  próbálta ki őket. Kérjük, [jelezd](https://github.com/needsleeps/need-reels/issues),
  mi működik és mi nem.
- **Linuxon** a klipek lejátszásához kellenek a GStreamer H.264/AAC kodekjei (Debian/Ubuntu
  alatt például a `gstreamer1.0-libav` és a `gstreamer1.0-plugins-good`).
- A csomagok nincsenek kódaláírással ellátva. A Windows SmartScreen megerősítést kérhet.
  macOS-en futtasd le egyszer az `xattr -cr "/Applications/Need Reels.app"` parancsot, ha
  a rendszer sérültnek jelzi az alkalmazást.
- A frissítéseket az alkalmazás maga tölti le, és a projekt aláírókulcsával ellenőrzi.
- A 0.1.0-s verzió nem tudta lejátszani a TikTok és a Douyin klipjeit. Használd a 0.1.1-es
  vagy újabb verziót.

## Első lépések

1. Telepítsd és nyisd meg a Need Reelst.
2. Jelentkezz be azon az oldalon, amelyet nézni szeretnél. A Douyin és a YouTube Shorts
   fiók nélkül is működik. Az alkalmazásnak saját böngészőprofilja van, amely külön áll a
   böngésződtől.
3. Kattints a kerek lebegő gombra a vezérlők megnyitásához. Húzással áthelyezheted.
4. Nyisd meg a **Beállítások** ablakot (csúszkák ikon): itt válthatsz oldalt és nyelvet,
   kapcsolhatod be és ki a funkciókat, és választhatsz legfeljebb 8 **rögzített gyorsgombot**,
   amelyek a lebegő gomb mellett maradnak.
5. Húzd a klipet felfelé vagy lefelé a következőhöz vagy az előzőhöz. Dupla kattintással
   kedvelheted.

## Kézmozdulatok

Használhatod az egeret (kattintás és húzás) vagy az érintést.

| Kézmozdulat | Művelet |
| --- | --- |
| Húzás fel / le | Következő / előző klip |
| Középről → balra | Az oldal menüinek elrejtése |
| Bal szélről → középre | Az oldal menüinek megjelenítése |
| Középről → jobbra | Az alkotó profiljának megnyitása felugró ablakban |
| Jobb szélről → középre | Hozzászólások megnyitása |
| Húzás balra a profil felugró ablakában | Az ablak bezárása |
| Dupla kattintás a klipre | Kedvelés (a kedvelést soha nem vonja vissza) |

## Funkciók

**Videónézés**

- Öt oldal egy alkalmazásban; a vezérlőkből, a beállítási ablakból vagy a rendszertálcáról
  válthatsz köztük.
- Fekvő vagy álló (telefonos) elrendezés; mindkettő megjegyzi a saját ablakméretét.
- A lejátszó és a hozzászólások kitöltik az ablakot. Keskeny ablakban a hozzászólások alulról
  felcsúszó panelként nyílnak meg a klip fölött, és nem nyomják össze a lejátszót.
- Egyszínű szürke sávok helyett elmosott háttér, amely az éppen játszott klipből készül.
- A következő klip automatikus lejátszása.
- A szponzorált klipek átugrása a TikTokon (alapértelmezés szerint be van kapcsolva; a Beállítások ablakban kikapcsolható).
- A profilok felugró ablakban nyílnak meg, így a hírfolyam pontosan ott marad, ahol volt.
- A klipek megállnak, amikor az ablakot a rendszertálcára rejted.

**Ablak**

- Mindig felül, rejtett címsor, állítható átlátszatlanság (Windows) és kattintások átengedése.
- Címsor nélküli ablak mozgatása: húzd a felső 22 px-es sávot, a lebegő vezérlők
  fogantyúját, vagy tartsd lenyomva az `Alt` billentyűt, és húzd az ablakot bárhol.
- Globális billentyűparancsok: `Ctrl+Alt+Shift+X` kattintások átengedése, `Ctrl+Alt+Shift+H`
  megjelenítés/elrejtés (mindkettő átállítható).
- Tálcamenü minden kapcsolóval, a navigációval és a frissítések keresésével.

**Felület**

- Kerek lebegő vezérlők, amelyek bárhová tehetők; a helyüket az alkalmazás megjegyzi.
- Legfeljebb 8 rögzített gyorsgomb a lebegő gomb mellett, oszlopban vagy sorban.
- Beállítási ablak **30 nyelven**: a rendszer nyelvét követi, vagy azt, amit választasz.
  Arab, perzsa és héber nyelven jobbról balra írt elrendezéssel.
- Rejtett görgetősávok; az oldalak ugyanúgy görgethetők.
- Facebook „ne zavarjanak” mód: elnémítja az értesítési hangokat, elrejti a csevegőfüleket
  és a felugró ablakokat, a klip hangja viszont megmarad.

**Nyílt és biztonságos**

- Aláírt automatikus frissítések a GitHub Releases oldaláról.
- A videós oldalak pontosan egy, ellenőrzött parancsot hívhatnak meg az alkalmazásban. Nem
  férnek hozzá a fájljaidhoz, a frissítőhöz vagy bármi máshoz.
- A projekthez nem kell fiók, nincs analitika, és az alkalmazás nem tesz be hirdetéseket.

<details>
<summary><b>A felület nyelvei (30)</b></summary>

English, ไทย, 日本語, 简体中文, 繁體中文, 한국어, Tiếng Việt, Bahasa Indonesia, Bahasa Melayu,
Filipino, हिन्दी, বাংলা, Español, Português, Français, Italiano, Deutsch, Nederlands,
Svenska, Русский, Українська, Polski, Čeština, Română, Magyar, Ελληνικά, Türkçe, العربية,
فارسی, עברית.

A legtöbb fordítás gépi segítséggel készült, és anyanyelvi beszélő még nem nézte át.
A javításokat szívesen fogadjuk: a fájlok a `src-tauri/inject/locales/` mappában vannak.

</details>

## Támogatott oldalak

| Oldal | Kell-e fiók a nézéshez | Állapot |
| --- | --- | --- |
| TikTok | Ajánlott | Windowson tesztelve |
| YouTube Shorts | Nem | Windowson tesztelve |
| Douyin (抖音) | Nem | Windowson tesztelve, bejelentkezés nélkül |
| Facebook Reels | Igen | Támogatott; a jelenlegi verzióval nem teszteltük újra |
| Instagram Reels | Igen | Kísérleti; fiókkal még nem ellenőriztük |

A kedveléshez, a hozzászóláshoz és a követéshez mindig be kell jelentkezned az adott oldalon.

## Testreszabás

Rendszertálca → *Open settings folder*: megnyitja a konfigurációs mappát:

| Fájl | Mire való |
| --- | --- |
| `settings.json` | Minden beállítás, köztük a billentyűparancsok, a méretek, az `ambient_fps`, az egyes oldalak kezdőlapja (`start_urls`) és Windowson a további WebView2-kapcsolók (`webview_args`) |
| `user.css` | Saját CSS, amely minden támogatott oldalra érvényes |
| `user.js` | Saját JavaScript, amely minden támogatott oldalon lefut |

A fájlok szerkesztése után indítsd újra az alkalmazást. Példa `user.css`:

```css
:root { --nr-sheet-height: 75vh; }                         /* height of the comment bottom sheet */
#nr-bar button { background: rgba(254, 44, 85, .85); }     /* recolour the floating controls */
```

## Gyakori kérdések

**Ez hivatalos alkalmazás?**
Nem. A Need Reels független, nyílt forráskódú projekt. Nem áll kapcsolatban a
TikTok/Douyin/ByteDance, a Google/YouTube vagy a Meta/Facebook/Instagram cégekkel, és azok
nem támogatják, nem szponzorálják. Csak megjeleníti ezeket a weboldalakat, és helyi
vezérlőket tesz rájuk. Az egyes oldalak használatára továbbra is az adott oldal
feltételei érvényesek.

**Letölt videókat vagy eltávolítja a hirdetéseket?**
Videókat nem tölt le. A TikTokon át tudja ugrani a szponzorált klipeket: ez alapértelmezés szerint be van
kapcsolva, és a Beállítások ablakban kikapcsolható. Minden mást úgy mutat a weboldalakon, ahogy van.

**Biztonságban van a jelszavam?**
Az alkalmazáson belül a valódi weboldalon jelentkezel be. A Need Reels nem olvassa ki és
nem tárolja a jelszavadat; a munkamenet az alkalmazás saját böngészőprofiljában marad a gépeden.

**A Google- vagy Facebook-fiókos bejelentkezést elutasítja az oldal. Mit tehetek?**
Néhány oldal beágyazott böngészőben nem engedi ezeket a gombokat. Jelentkezz be inkább
QR-kóddal, illetve telefonszámmal vagy e-mail-címmel.

**Miért „Microsoft Edge WebView2” néven jelenik meg a Windows hangerőkeverőjében?**
Az alkalmazás a rendszer webview-ján keresztül játssza le a videót, és a Windows erről
nevezi el a hangot. Az alkalmazásból ezt nem lehet átnevezni.

**Linuxon nem indulnak el a klipek.**
Telepítsd a GStreamer H.264/AAC kodekjeit (lásd: [Letöltés](#letöltés)).

**Egy kézmozdulat vagy a háttér nem működik többé.**
Minden oldal támogatása az oldal jelenlegi felépítésére épül. Ha egy oldalt átalakítanak,
valamelyik funkció elromolhat, amíg az alkalmazás nem frissül. Kérjük,
[nyiss egy hibajegyet](https://github.com/needsleeps/need-reels/issues).

## Fordítás forráskódból és közreműködés

A fordítási útmutató, a kód felépítése és a kiadási folyamat az
[angol README-ben](../README.md#build-from-source) található.

- Hibát találtál? [Nyiss egy hibajegyet](https://github.com/needsleeps/need-reels/issues), és
  írd meg, melyik oldalról, melyik rendszerről és melyik alkalmazásverzióról van szó.
- Fordítást javítanál? Szerkeszd a nyelved fájlját a `src-tauri/inject/locales/` mappában.
- Ha hasznosnak találod a Need Reelst, egy ⭐ a GitHubon segít, hogy mások is rátaláljanak.

## Licenc

[MIT](../LICENSE)
