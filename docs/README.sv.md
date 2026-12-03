<div align="center">

<img src="../src-tauri/icons/128x128.png" width="96" height="96" alt="Need Reels-ikon">

# Need Reels

**En lätt skrivbordsapp för TikTok, YouTube Shorts, Facebook Reels, Instagram Reels och Douyin.**

Titta på korta videor i ett eget litet fönster, med svepgester, alltid överst,
klicka igenom och 30 gränssnittsspråk. Gratis och öppen källkod, för Windows, macOS och Linux.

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
**Svenska** ·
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

### [⬇ Ladda ned den senaste versionen](https://github.com/needsleeps/need-reels/releases/latest)

</div>

| Stående flöde med genvägsknappar | Inställningar |
| --- | --- |
| ![Need Reels visar ett flöde med korta videor i ett stående fönster](images/main.jpg) | ![Inställningsfönstret i Need Reels](images/settings.jpg) |

## Innehåll

- [Varför Need Reels](#varför-need-reels)
- [Ladda ned](#ladda-ned)
- [Kom igång](#kom-igång)
- [Gester](#gester)
- [Funktioner](#funktioner)
- [Webbplatser som stöds](#webbplatser-som-stöds)
- [Anpassning](#anpassning)
- [Vanliga frågor](#vanliga-frågor)
- [Bygga från källkod och bidra](#bygga-från-källkod-och-bidra)

## Varför Need Reels

- **Ett litet fönster för fem webbplatser.** TikTok, YouTube Shorts, Facebook Reels, Instagram
  Reels och Douyin. Du byter med ett klick, och alla delar samma inställningar.
- **Gjord för att ligga bredvid jobbet eller spelet.** Stående layout (mobil), alltid överst,
  justerbar opacitet och klicka igenom, så att musen går rakt genom fönstret.
- **Bara videon.** Webbplatsens menyer, sidofält och rullningslister är dolda. Klippet och
  kommentarerna fyller fönstret från kant till kant.
- **Liten och lätt.** Några megabyte att ladda ned. Appen använder den webbvy som redan
  finns i systemet i stället för att skicka med en hel webbläsare.
- **Din att ändra.** Egen CSS och JavaScript, valbara kortkommandon, MIT-licens.

## Ladda ned

Hämta filen för ditt system från den
[senaste versionen](https://github.com/needsleeps/need-reels/releases/latest):

| System | Fil |
| --- | --- |
| Windows 10/11 (64-bitars) | `Need.Reels_x.y.z_x64-setup.exe` (eller `.msi`) |
| macOS, Apple Silicon | `Need.Reels_x.y.z_aarch64.dmg` |
| macOS, Intel | `Need.Reels_x.y.z_x64.dmg` |
| Linux (64-bitars) | `.AppImage`, `.deb` eller `.rpm` |

- **Windows** är systemet som appen utvecklas och testas på. Den kräver WebView2,
  som redan finns i Windows 11. Installationsprogrammet hämtar det om det saknas.
- Paketen för **macOS och Linux** byggs automatiskt, men utvecklaren har inte kört dem
  än. [Rapportera](https://github.com/needsleeps/need-reels/issues) gärna vad som
  fungerar och vad som inte gör det.
- **Linux** behöver GStreamer-kodekarna för H.264/AAC för att spela upp klipp (till exempel
  `gstreamer1.0-libav` och `gstreamer1.0-plugins-good` på Debian/Ubuntu).
- Paketen är inte kodsignerade. Windows SmartScreen kan be dig bekräfta. På
  macOS kör du `xattr -cr "/Applications/Need Reels.app"` en gång om appen sägs vara
  skadad.
- Uppdateringar hämtas inne i appen och kontrolleras med projektets signeringsnyckel.
- Version 0.1.0 kunde inte spela upp klipp från TikTok eller Douyin. Använd 0.1.1 eller senare.

## Kom igång

1. Installera och öppna Need Reels.
2. Logga in på webbplatsen du vill titta på. Douyin och YouTube Shorts fungerar även utan
   konto. Appen har en egen webbläsarprofil, skild från din webbläsare.
3. Klicka på den runda flytande knappen för att öppna kontrollerna. Dra den för att flytta den.
4. Öppna **Inställningar** (ikonen med reglage) för att byta webbplats, ändra språk, slå av och
   på funktioner och välja upp till 8 **genvägsknappar** som ligger kvar bredvid den flytande knappen.
5. Dra uppåt eller nedåt på ett klipp för nästa eller föregående. Dubbelklicka för att gilla.

## Gester

Använd musen (klicka och dra) eller pekskärm.

| Gest | Vad som händer |
| --- | --- |
| Dra uppåt / nedåt | Nästa / föregående klipp |
| Mitten → vänster | Dölj webbplatsens menyer |
| Vänsterkanten → mitten | Visa webbplatsens menyer |
| Mitten → höger | Öppna skaparens profil i ett överlägg |
| Högerkanten → mitten | Öppna kommentarer |
| Svep åt vänster i profilöverlägget | Stäng det |
| Dubbelklicka på ett klipp | Gilla (tar aldrig bort en gilla-markering) |

## Funktioner

**Titta**

- Fem webbplatser i en app. Du byter från kontrollerna, inställningsfönstret eller systemfältet.
- Liggande eller stående layout (mobil). Varje läge minns sin egen fönsterstorlek.
- Spelaren och kommentarerna fyller fönstret. I smala fönster öppnas kommentarerna som en
  panel nedifrån över klippet i stället för att tränga ihop spelaren.
- Suddig stämningsbakgrund som hämtas från klippet som spelas, i stället för grå fält.
- Spela nästa klipp automatiskt.
- Hoppa över sponsrade klipp på TikTok (på som standard; kan stängas av i Inställningar).
- Profiler öppnas i ett överlägg, så flödet ligger kvar exakt där du var.
- Klipp pausas när fönstret är dolt i systemfältet.

**Fönster**

- Alltid överst, dold namnlist, justerbar opacitet (Windows) och klicka igenom.
- Flytta ett fönster utan namnlist: dra i den 22 px höga remsan överst, i handtaget i de
  flytande kontrollerna, eller håll ned `Alt` och dra var som helst.
- Globala kortkommandon: `Ctrl+Alt+Shift+X` klicka igenom, `Ctrl+Alt+Shift+H` visa/dölj (båda
  kan ändras).
- Meny i systemfältet med alla reglage, navigering och sökning efter uppdateringar.

**Gränssnitt**

- Flytande runda kontroller som kan placeras var som helst. Positionen sparas.
- Upp till 8 genvägsknappar bredvid den flytande knappen, i en kolumn eller en rad.
- Inställningsfönster på **30 språk**, som följer systemspråket eller ditt eget val, med
  höger-till-vänster-layout för arabiska, persiska och hebreiska.
- Dolda rullningslister. Sidorna går fortfarande att rulla som vanligt.
- Facebook "stör ej": stänger av aviseringsljud och döljer chattflikar och popup-fönster,
  men behåller klippets ljud.

**Öppen och säker**

- Signerade automatiska uppdateringar från GitHub Releases.
- Videowebbplatserna kan anropa exakt ett validerat kommando i appen. De kommer inte åt
  dina filer, uppdateraren eller något annat.
- Inget konto hos det här projektet, ingen analys, ingen reklam som appen lägger till.

<details>
<summary><b>Gränssnittsspråk (30)</b></summary>

English, ไทย, 日本語, 简体中文, 繁體中文, 한국어, Tiếng Việt, Bahasa Indonesia, Bahasa Melayu,
Filipino, हिन्दी, বাংলা, Español, Português, Français, Italiano, Deutsch, Nederlands,
Svenska, Русский, Українська, Polski, Čeština, Română, Magyar, Ελληνικά, Türkçe, العربية,
فارسی, עברית.

De flesta översättningarna är gjorda med maskinhjälp och har inte granskats av modersmålstalare.
Rättelser är välkomna: filerna finns i `src-tauri/inject/locales/`.

</details>

## Webbplatser som stöds

| Webbplats | Konto krävs för att titta | Status |
| --- | --- | --- |
| TikTok | Rekommenderas | Testad på Windows |
| YouTube Shorts | Nej | Testad på Windows |
| Douyin (抖音) | Nej | Testad på Windows, utloggad |
| Facebook Reels | Ja | Stöds; inte testad på nytt i den aktuella versionen |
| Instagram Reels | Ja | Experimentell; ännu inte kontrollerad med ett konto |

För att gilla, kommentera och följa måste du alltid vara inloggad på webbplatsen.

## Anpassning

Systemfältet → *Open settings folder* öppnar konfigurationsmappen:

| Fil | Syfte |
| --- | --- |
| `settings.json` | Alla alternativ, bland annat kortkommandon, storlekar, `ambient_fps`, startsida per webbplats (`start_urls`) och extra WebView2-flaggor på Windows (`webview_args`) |
| `user.css` | Din egen CSS, som används på alla webbplatser som stöds |
| `user.js` | Din egen JavaScript, som körs på alla webbplatser som stöds |

Starta om appen när du har ändrat filerna. Exempel på `user.css`:

```css
:root { --nr-sheet-height: 75vh; }                         /* height of the comment bottom sheet */
#nr-bar button { background: rgba(254, 44, 85, .85); }     /* recolour the floating controls */
```

## Vanliga frågor

**Är det här en officiell app?**
Nej. Need Reels är ett fristående projekt med öppen källkod. Det är inte knutet till, godkänt
av eller sponsrat av TikTok/Douyin/ByteDance, Google/YouTube eller Meta/Facebook/Instagram. Appen
visar bara de webbplatserna och lägger till lokala kontroller ovanpå. Varje webbplats
villkor gäller fortfarande när du använder den.

**Laddar appen ned videor eller tar bort reklam?**
Den laddar inte ned videor. På TikTok kan den hoppa över sponsrade klipp: det är på som standard
och kan stängas av i Inställningar. Allt annat på webbplatserna visas som det är.

**Är mitt lösenord säkert?**
Du loggar in på den riktiga webbplatsen inne i appen. Need Reels läser inte och sparar inte ditt
lösenord. Sessionen ligger kvar i appens egen webbläsarprofil på din dator.

**Det går inte att logga in med Google eller Facebook. Vad kan jag göra?**
Vissa webbplatser blockerar de knapparna i inbäddade webbläsare. Logga in med QR-kod eller med
telefonnummer / e-post i stället.

**Varför visar volymmixern i Windows "Microsoft Edge WebView2"?**
Appen spelar upp video genom systemets webbvy, och Windows döper ljudet efter den. Det
går inte att byta namn från appen.

**Klipp spelas inte upp på Linux.**
Installera GStreamer-kodekarna för H.264/AAC (se [Ladda ned](#ladda-ned)).

**En gest eller bakgrunden har slutat fungera.**
Stödet för varje webbplats bygger på hur dess sidor ser ut just nu. När en webbplats görs om
kan en funktion sluta fungera tills appen uppdateras.
[Skapa gärna ett ärende](https://github.com/needsleeps/need-reels/issues).

## Bygga från källkod och bidra

Bygginstruktioner, kodens struktur och hur nya versioner släpps finns i den
[engelska README-filen](../README.md#build-from-source).

- Hittat ett problem? [Skapa ett ärende](https://github.com/needsleeps/need-reels/issues) och
  skriv vilken webbplats, vilket system och vilken appversion det gäller.
- Vill du rätta en översättning? Redigera filen för ditt språk i `src-tauri/inject/locales/`.
- Om du har nytta av Need Reels hjälper en ⭐ på GitHub andra att hitta appen.

## Licens

[MIT](../LICENSE)
