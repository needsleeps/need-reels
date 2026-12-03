<div align="center">

<img src="../src-tauri/icons/128x128.png" width="96" height="96" alt="Ikona Need Reels">

# Need Reels

**Lehká desktopová aplikace pro TikTok, YouTube Shorts, Facebook Reels, Instagram Reels a Douyin.**

Sledujte krátká videa ve vlastním malém okně: gesta tažením, režim „vždy navrchu“,
kliknutí skrz okno a 30 jazyků rozhraní. Zdarma a s otevřeným kódem, pro Windows, macOS a Linux.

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
**Čeština** ·
[Română](README.ro.md) ·
[Magyar](README.hu.md) ·
[Ελληνικά](README.el.md) ·
[Türkçe](README.tr.md) ·
[العربية](README.ar.md) ·
[فارسی](README.fa.md) ·
[עברית](README.he.md)
<!-- LANGS:END -->

### [⬇ Stáhnout nejnovější verzi](https://github.com/needsleeps/need-reels/releases/latest)

</div>

| Videa na výšku s tlačítky zkratek | Nastavení |
| --- | --- |
| ![Need Reels zobrazuje krátká videa v okně na výšku](images/main.jpg) | ![Okno nastavení Need Reels](images/settings.jpg) |

## Obsah

- [Proč Need Reels](#proč-need-reels)
- [Stažení](#stažení)
- [Rychlý start](#rychlý-start)
- [Gesta](#gesta)
- [Funkce](#funkce)
- [Podporované weby](#podporované-weby)
- [Přizpůsobení](#přizpůsobení)
- [Časté dotazy](#časté-dotazy)
- [Sestavení ze zdrojového kódu a přispívání](#sestavení-ze-zdrojového-kódu-a-přispívání)

## Proč Need Reels

- **Jedno malé okno pro pět webů.** TikTok, YouTube Shorts, Facebook Reels, Instagram
  Reels a Douyin. Přepínáte je jedním kliknutím a nastavení mají společné.
- **Aby mohla být vedle práce nebo hry.** Rozložení na výšku (jako telefon), vždy navrchu,
  nastavitelná neprůhlednost a kliknutí skrz okno, takže myš oknem projde.
- **Jen video.** Nabídky webu, postranní panely a posuvníky jsou skryté. Klip a
  komentáře vyplní okno od okraje k okraji.
- **Malá a lehká.** Stahuje se jen pár megabajtů. Aplikace používá WebView, který už
  v systému je, a nepřibaluje celý prohlížeč.
- **Upravíte si ji po svém.** Vlastní CSS a JavaScript, nastavitelné klávesové zkratky, licence MIT.

## Stažení

Soubor pro svůj systém najdete u
[nejnovějšího vydání](https://github.com/needsleeps/need-reels/releases/latest):

| Systém | Soubor |
| --- | --- |
| Windows 10/11 (64bitové) | `Need.Reels_x.y.z_x64-setup.exe` (nebo `.msi`) |
| macOS, Apple Silicon | `Need.Reels_x.y.z_aarch64.dmg` |
| macOS, Intel | `Need.Reels_x.y.z_x64.dmg` |
| Linux (64bitový) | `.AppImage`, `.deb` nebo `.rpm` |

- **Windows** je systém, na kterém se aplikace vyvíjí a testuje. Potřebuje běhové prostředí
  WebView2, které už Windows 11 obsahuje. Když chybí, instalátor ho stáhne sám.
- Balíčky pro **macOS a Linux** se sestavují automaticky, ale autor je zatím
  nespouštěl. [Nahlaste](https://github.com/needsleeps/need-reels/issues) prosím, co
  funguje a co ne.
- **Linux** potřebuje k přehrávání klipů kodeky GStreamer pro H.264/AAC (například
  `gstreamer1.0-libav` a `gstreamer1.0-plugins-good` v Debianu/Ubuntu).
- Balíčky nejsou digitálně podepsané. Windows SmartScreen může žádat potvrzení. V
  macOS jednou spusťte `xattr -cr "/Applications/Need Reels.app"`, pokud systém hlásí, že je
  aplikace poškozená.
- Aktualizace se stahují přímo v aplikaci a ověřují se podpisovým klíčem projektu.
- Verze 0.1.0 neuměla přehrát klipy z TikToku a Douyinu. Použijte verzi 0.1.1 nebo novější.

## Rychlý start

1. Nainstalujte a otevřete Need Reels.
2. Přihlaste se na webu, který chcete sledovat. Douyin a YouTube Shorts fungují i bez
   účtu. Aplikace má vlastní profil prohlížeče, oddělený od vašeho prohlížeče.
3. Kliknutím na kulaté plovoucí tlačítko otevřete ovládání. Tažením ho přesunete.
4. Otevřete **Nastavení** (ikona posuvníků). Tam přepnete web, změníte jazyk, zapnete nebo vypnete
   funkce a vyberete až 8 **tlačítek zkratek**, která zůstanou vedle plovoucího tlačítka.
5. Tažením klipu nahoru nebo dolů přejdete na další nebo předchozí. Dvojklikem dáte lajk.

## Gesta

Použijte myš (kliknout a táhnout) nebo dotyk.

| Gesto | Akce |
| --- | --- |
| Tažení nahoru / dolů | Další / předchozí klip |
| Střed → doleva | Skrýt nabídky webu |
| Levý okraj → střed | Zobrazit nabídky webu |
| Střed → doprava | Otevřít profil autora v překryvném okně |
| Pravý okraj → střed | Otevřít komentáře |
| Přejetí doleva v překryvném okně profilu | Zavřít ho |
| Dvojklik na klip | Lajk (nikdy lajk neodebere) |

## Funkce

**Sledování**

- Pět webů v jedné aplikaci. Přepínáte je z ovládání, z okna nastavení nebo z oznamovací oblasti.
- Rozložení na šířku nebo na výšku (jako telefon). Každé si pamatuje vlastní velikost okna.
- Přehrávač a komentáře vyplní okno. V úzkém okně se komentáře vysunou zdola
  přes klip a přehrávač nezmenšují.
- Rozmazané pozadí z právě přehrávaného klipu místo šedých pruhů.
- Automatické přehrání dalšího klipu.
- Přeskakování sponzorovaných klipů na síti TikTok (ve výchozím stavu zapnuto; lze vypnout v Nastavení).
- Profily se otevírají v překryvném okně, takže seznam videí zůstane přesně tam, kde byl.
- Klipy se pozastaví, když je okno skryté v oznamovací oblasti.

**Okno**

- Vždy navrchu, skryté záhlaví okna, nastavitelná neprůhlednost (Windows) a kliknutí skrz okno.
- Přesun okna bez záhlaví: táhněte za horní pruh vysoký 22 px, za úchyt v plovoucím
  ovládání, nebo podržte `Alt` a táhněte kdekoli.
- Globální zkratky: `Ctrl+Alt+Shift+X` kliknutí skrz okno, `Ctrl+Alt+Shift+H` zobrazit/skrýt (obě
  lze změnit).
- Nabídka v oznamovací oblasti se všemi přepínači, navigací a kontrolou aktualizací.

**Rozhraní**

- Kulaté plovoucí ovládání, které lze umístit kamkoli. Poloha se pamatuje.
- Až 8 tlačítek zkratek vedle plovoucího tlačítka, ve sloupci nebo v řadě.
- Okno nastavení ve **30 jazycích**, podle jazyka systému nebo vaší volby, s rozložením
  zprava doleva pro arabštinu, perštinu a hebrejštinu.
- Skryté posuvníky. Stránky se dál posouvají normálně.
- Facebook „nerušit“: ztlumí zvuky oznámení a skryje karty chatu a vyskakovací okna,
  zvuk klipu ale nechá.

**Otevřená a bezpečná**

- Podepsané automatické aktualizace z GitHub Releases.
- Weby s videi mohou v aplikaci zavolat právě jeden ověřovaný příkaz. Nedostanou se
  k vašim souborům, k aktualizacím ani k ničemu jinému.
- Žádný účet u tohoto projektu, žádná analytika, žádné reklamy přidané aplikací.

<details>
<summary><b>Jazyky rozhraní (30)</b></summary>

English, ไทย, 日本語, 简体中文, 繁體中文, 한국어, Tiếng Việt, Bahasa Indonesia, Bahasa Melayu,
Filipino, हिन्दी, বাংলা, Español, Português, Français, Italiano, Deutsch, Nederlands,
Svenska, Русский, Українська, Polski, Čeština, Română, Magyar, Ελληνικά, Türkçe, العربية,
فارسی, עברית.

Většina překladů vznikla s pomocí strojového překladu a rodilí mluvčí je nekontrolovali.
Opravy jsou vítány: soubory jsou v `src-tauri/inject/locales/`.

</details>

## Podporované weby

| Web | Je ke sledování potřeba účet | Stav |
| --- | --- | --- |
| TikTok | Doporučeno | Otestováno ve Windows |
| YouTube Shorts | Ne | Otestováno ve Windows |
| Douyin (抖音) | Ne | Otestováno ve Windows, bez přihlášení |
| Facebook Reels | Ano | Podporováno; v aktuální verzi znovu netestováno |
| Instagram Reels | Ano | Experimentální; zatím neověřeno s účtem |

Abyste mohli dávat lajky, komentovat a sledovat autory, musíte být na daném webu vždy přihlášeni.

## Přizpůsobení

Oznamovací oblast → *Open settings folder* otevře složku s konfigurací:

| Soubor | K čemu slouží |
| --- | --- |
| `settings.json` | Všechny volby včetně zkratek, velikostí, `ambient_fps`, úvodní stránky pro každý web (`start_urls`) a dalších přepínačů WebView2 ve Windows (`webview_args`) |
| `user.css` | Vaše vlastní CSS, použije se na každém podporovaném webu |
| `user.js` | Váš vlastní JavaScript, spustí se na každém podporovaném webu |

Po úpravě těchto souborů aplikaci restartujte. Příklad `user.css`:

```css
:root { --nr-sheet-height: 75vh; }                         /* height of the comment bottom sheet */
#nr-bar button { background: rgba(254, 44, 85, .85); }     /* recolour the floating controls */
```

## Časté dotazy

**Je to oficiální aplikace?**
Ne. Need Reels je nezávislý projekt s otevřeným kódem. Není spojen se společnostmi
TikTok/Douyin/ByteDance, Google/YouTube ani Meta/Facebook/Instagram a ty ho neschvalují ani
nesponzorují. Aplikace jen zobrazuje jejich weby a přidává k nim místní ovládání. Pro používání
každého webu dál platí jeho podmínky.

**Stahuje aplikace videa nebo odstraňuje reklamy?**
Aplikace videa nestahuje. Na síti TikTok umí přeskakovat sponzorované klipy: tato funkce je ve výchozím
stavu zapnutá a lze ji vypnout v Nastavení. Všechno ostatní se na webech zobrazuje tak, jak je.

**Je moje heslo v bezpečí?**
Přihlašujete se na skutečném webu uvnitř aplikace. Need Reels vaše heslo nečte ani
neukládá. Relace zůstává ve vlastním profilu prohlížeče aplikace ve vašem počítači.

**Přihlášení přes Google nebo Facebook je odmítnuto. Co s tím?**
Některé weby tato tlačítka ve vestavěných prohlížečích blokují. Přihlaste se QR kódem nebo
telefonem / e-mailem.

**Proč směšovač hlasitosti ve Windows ukazuje „Microsoft Edge WebView2“?**
Aplikace přehrává video přes systémový WebView a Windows podle něj zvuk pojmenuje. Z
aplikace to přejmenovat nejde.

**V Linuxu se klipy nepřehrávají.**
Nainstalujte kodeky GStreamer pro H.264/AAC (viz [Stažení](#stažení)).

**Přestalo fungovat gesto nebo pozadí.**
Podpora každého webu vychází z aktuální struktury jeho stránek. Když web změní vzhled, může
některá funkce přestat fungovat, dokud se aplikace neaktualizuje. Prosíme,
[nahlaste problém](https://github.com/needsleeps/need-reels/issues).

## Sestavení ze zdrojového kódu a přispívání

Pokyny k sestavení, uspořádání kódu a postup vydávání verzí jsou v
[anglickém README](../README.md#build-from-source).

- Našli jste problém? [Nahlaste ho](https://github.com/needsleeps/need-reels/issues) a
  napište, o jaký web, systém a verzi aplikace jde.
- Opravujete překlad? Upravte soubor svého jazyka v `src-tauri/inject/locales/`.
- Pokud se vám Need Reels hodí, ⭐ na GitHubu pomůže ostatním ho najít.

## Licence

[MIT](../LICENSE)
