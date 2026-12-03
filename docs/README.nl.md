<div align="center">

<img src="../src-tauri/icons/128x128.png" width="96" height="96" alt="Pictogram van Need Reels">

# Need Reels

**Een lichte desktop-app voor TikTok, YouTube Shorts, Facebook Reels, Instagram Reels en Douyin.**

Kijk korte video's in een eigen klein venster, met veeggebaren, altijd op voorgrond,
doorklikken en 30 interfacetalen. Gratis en open source, voor Windows, macOS en Linux.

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
**Nederlands** ·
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

### [⬇ Download de nieuwste versie](https://github.com/needsleeps/need-reels/releases/latest)

</div>

| Staande feed met vastgezette snelknoppen | Instellingen |
| --- | --- |
| ![Need Reels met een feed van korte video's in een staand venster](images/main.jpg) | ![Instellingenvenster van Need Reels](images/settings.jpg) |

## Inhoud

- [Waarom Need Reels](#waarom-need-reels)
- [Downloaden](#downloaden)
- [Snel aan de slag](#snel-aan-de-slag)
- [Gebaren](#gebaren)
- [Functies](#functies)
- [Ondersteunde sites](#ondersteunde-sites)
- [Aanpassen](#aanpassen)
- [Veelgestelde vragen](#veelgestelde-vragen)
- [Bouwen vanuit de broncode en bijdragen](#bouwen-vanuit-de-broncode-en-bijdragen)

## Waarom Need Reels

- **Eén klein venster voor vijf sites.** TikTok, YouTube Shorts, Facebook Reels, Instagram
  Reels en Douyin. Je wisselt met één klik en ze delen dezelfde instellingen.
- **Gemaakt om naast je werk of game te staan.** Staande indeling (telefoon), altijd op
  voorgrond, instelbare dekking en doorklikken, zodat de muis door het venster heen gaat.
- **Alleen de video.** De menu's, zijbalken en schuifbalken van de site zijn verborgen; de
  clip en de reacties vullen het venster van rand tot rand.
- **Klein en licht.** De download is maar een paar megabyte. De app gebruikt de webview die
  al bij je systeem zit en levert geen complete browser mee.
- **Aan te passen zoals jij wilt.** Je eigen CSS en JavaScript, instelbare sneltoetsen,
  MIT-licentie.

## Downloaden

Haal het bestand voor jouw systeem uit de
[nieuwste release](https://github.com/needsleeps/need-reels/releases/latest):

| Systeem | Bestand |
| --- | --- |
| Windows 10/11 (64-bit) | `Need.Reels_x.y.z_x64-setup.exe` (of de `.msi`) |
| macOS, Apple Silicon | `Need.Reels_x.y.z_aarch64.dmg` |
| macOS, Intel | `Need.Reels_x.y.z_x64.dmg` |
| Linux (64-bit) | `.AppImage`, `.deb` of `.rpm` |

- **Windows** is het systeem waarop de app wordt ontwikkeld en getest. De app heeft de
  WebView2-runtime nodig, die al in Windows 11 zit; als die ontbreekt, downloadt het
  installatieprogramma hem.
- De pakketten voor **macOS en Linux** worden automatisch gebouwd, maar de beheerder heeft
  ze nog niet zelf gedraaid. [Meld](https://github.com/needsleeps/need-reels/issues) graag
  wat wel en niet werkt.
- **Linux** heeft de GStreamer-codecs voor H.264/AAC nodig om clips af te spelen
  (bijvoorbeeld `gstreamer1.0-libav` en `gstreamer1.0-plugins-good` op Debian/Ubuntu).
- De pakketten zijn niet ondertekend. Windows SmartScreen kan om bevestiging vragen. Voer
  op macOS één keer `xattr -cr "/Applications/Need Reels.app"` uit als de app als
  beschadigd wordt gemeld.
- Updates worden in de app gedownload en gecontroleerd met de ondertekeningssleutel van het
  project.
- Versie 0.1.0 kon geen clips van TikTok of Douyin afspelen. Gebruik 0.1.1 of nieuwer.

## Snel aan de slag

1. Installeer en open Need Reels.
2. Log in op de site die je wilt bekijken. Douyin en YouTube Shorts werken ook zonder
   account. De app heeft een eigen browserprofiel, los van je browser.
3. Klik op de ronde zwevende knop om de bediening te openen. Sleep de knop om hem te
   verplaatsen.
4. Open **Instellingen** (pictogram met schuifregelaars) om van site te wisselen, de taal
   te wijzigen, functies aan of uit te zetten en maximaal 8 **vastgezette snelknoppen** te
   kiezen die naast de zwevende knop blijven staan.
5. Sleep omhoog of omlaag op een clip voor de volgende of de vorige. Dubbelklik om te
   liken.

## Gebaren

Gebruik de muis (klikken en slepen) of het aanraakscherm.

| Gebaar | Actie |
| --- | --- |
| Omhoog / omlaag slepen | Volgende / vorige clip |
| Midden → links | Menu's van de site verbergen |
| Linkerrand → midden | Menu's van de site tonen |
| Midden → rechts | Profiel van de maker openen in een overlay |
| Rechterrand → midden | Reacties openen |
| Naar links vegen in de profieloverlay | Overlay sluiten |
| Dubbelklikken op een clip | Liken (haalt een like nooit weg) |

## Functies

**Kijken**

- Vijf sites in één app; wisselen kan via de bediening, het instellingenvenster of het
  systeemvak.
- Liggende of staande indeling (telefoon); elke indeling onthoudt zijn eigen
  venstergrootte.
- Speler en reacties vullen het venster. In smalle vensters openen de reacties als paneel
  onderaan over de clip heen, zodat de speler niet wordt samengedrukt.
- Vervaagde sfeerachtergrond op basis van de clip die speelt, in plaats van egale grijze
  balken.
- De volgende clip automatisch afspelen.
- Gesponsorde clips op TikTok overslaan (standaard aan; uit te zetten in Instellingen).
- Profielen openen in een overlayvenster, zodat de feed precies op zijn plek blijft.
- Clips pauzeren wanneer het venster naar het systeemvak wordt verborgen.

**Venster**

- Altijd op voorgrond, verborgen titelbalk, instelbare dekking (Windows) en doorklikken.
- Een venster zonder titelbalk verplaatsen: sleep de strook van 22 px bovenaan, de greep in
  de zwevende bediening, of houd `Alt` ingedrukt en sleep waar je maar wilt.
- Globale sneltoetsen: `Ctrl+Alt+Shift+X` doorklikken, `Ctrl+Alt+Shift+H` tonen/verbergen
  (beide instelbaar).
- Systeemvakmenu met alle schakelaars, de navigatie en de controle op updates.

**Interface**

- Ronde zwevende bediening die je overal kunt neerzetten; de positie wordt onthouden.
- Maximaal 8 vastgezette snelknoppen naast de zwevende knop, in een kolom of een rij.
- Instellingenvenster in **30 talen**, volgens de systeemtaal of je eigen keuze, met een
  indeling van rechts naar links voor Arabisch, Perzisch en Hebreeuws.
- Verborgen schuifbalken; pagina's scrollen nog steeds gewoon.
- "Niet storen" voor Facebook: dempt meldingsgeluiden en verbergt chattabbladen en pop-ups,
  terwijl het geluid van de clip blijft.

**Open en veilig**

- Ondertekende automatische updates via GitHub Releases.
- De videosites kunnen precies één gecontroleerde opdracht in de app aanroepen. Ze kunnen
  niet bij je bestanden, de updater of iets anders.
- Geen account bij dit project, geen gebruiksstatistieken, geen advertenties die de app
  toevoegt.

<details>
<summary><b>Interfacetalen (30)</b></summary>

English, ไทย, 日本語, 简体中文, 繁體中文, 한국어, Tiếng Việt, Bahasa Indonesia, Bahasa Melayu,
Filipino, हिन्दी, বাংলা, Español, Português, Français, Italiano, Deutsch, Nederlands,
Svenska, Русский, Українська, Polski, Čeština, Română, Magyar, Ελληνικά, Türkçe, العربية,
فارسی, עברית.

De meeste vertalingen zijn met hulp van een vertaalmachine gemaakt en niet nagekeken door
moedertaalsprekers. Verbeteringen zijn welkom: de bestanden staan in
`src-tauri/inject/locales/`.

</details>

## Ondersteunde sites

| Site | Account nodig om te kijken | Status |
| --- | --- | --- |
| TikTok | Aanbevolen | Getest op Windows |
| YouTube Shorts | Nee | Getest op Windows |
| Douyin (抖音) | Nee | Getest op Windows, niet ingelogd |
| Facebook Reels | Ja | Ondersteund; niet opnieuw getest met de huidige versie |
| Instagram Reels | Ja | Experimenteel; nog niet gecontroleerd met een account |

Voor liken, reageren en volgen moet je altijd ingelogd zijn op die site.

## Aanpassen

Systeemvak → *Open settings folder* opent de configuratiemap:

| Bestand | Doel |
| --- | --- |
| `settings.json` | Alle opties, waaronder sneltoetsen, formaten, `ambient_fps`, de startpagina per site (`start_urls`) en extra WebView2-opties op Windows (`webview_args`) |
| `user.css` | Je eigen CSS, toegepast op elke ondersteunde site |
| `user.js` | Je eigen JavaScript, uitgevoerd op elke ondersteunde site |

Start de app opnieuw nadat je deze bestanden hebt bewerkt. Voorbeeld van `user.css`:

```css
:root { --nr-sheet-height: 75vh; }                         /* height of the comment bottom sheet */
#nr-bar button { background: rgba(254, 44, 85, .85); }     /* recolour the floating controls */
```

## Veelgestelde vragen

**Is dit een officiële app?**
Nee. Need Reels is een onafhankelijk opensourceproject. Het is niet verbonden aan en wordt
niet gesteund of gesponsord door TikTok/Douyin/ByteDance, Google/YouTube of
Meta/Facebook/Instagram. De app toont alleen die websites en zet er lokale
bedieningsknoppen overheen. Voor je gebruik van elke site gelden nog steeds de voorwaarden
van die site.

**Downloadt de app video's of haalt hij advertenties weg?**
De app downloadt geen video's. Op TikTok kan de app gesponsorde clips overslaan: dat staat
standaard aan en is uit te zetten in Instellingen. Al het andere op de sites wordt getoond
zoals het is.

**Is mijn wachtwoord veilig?**
Je logt in op de echte website, binnen de app. Need Reels leest of bewaart je wachtwoord
niet; de sessie blijft in het eigen browserprofiel van de app op je computer.

**Inloggen met Google of Facebook wordt geweigerd. Wat kan ik doen?**
Sommige sites weigeren die knoppen in ingebouwde browsers. Log dan in met een QR-code of
met telefoon / e-mail.

**Waarom staat er "Microsoft Edge WebView2" in de volumemixer van Windows?**
De app speelt video af via de webview van het systeem, en Windows noemt het geluid daarnaar.
Die naam is vanuit de app niet te wijzigen.

**Clips spelen niet af op Linux.**
Installeer de GStreamer-codecs voor H.264/AAC (zie [Downloaden](#downloaden)).

**Een gebaar of de achtergrond werkt niet meer.**
Elke site wordt ondersteund via de huidige opbouw van de pagina. Als een site een nieuw
ontwerp krijgt, kan een functie stuk gaan tot de app is bijgewerkt.
[Open dan graag een issue](https://github.com/needsleeps/need-reels/issues).

## Bouwen vanuit de broncode en bijdragen

De bouwinstructies, de opbouw van de code en het releaseproces staan in de
[Engelse README](../README.md#build-from-source).

- Een probleem gevonden? [Open een issue](https://github.com/needsleeps/need-reels/issues)
  en vermeld welke site, welk systeem en welke versie van de app.
- Een vertaling verbeteren? Bewerk het bestand voor jouw taal in
  `src-tauri/inject/locales/`.
- Als je iets aan Need Reels hebt, helpt een ⭐ op GitHub anderen om de app te vinden.

## Licentie

[MIT](../LICENSE)
