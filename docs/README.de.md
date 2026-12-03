<div align="center">

<img src="../src-tauri/icons/128x128.png" width="96" height="96" alt="Symbol von Need Reels">

# Need Reels

**Eine schlanke Desktop-App für TikTok, YouTube Shorts, Facebook Reels, Instagram Reels und Douyin.**

Schau Kurzvideos in einem eigenen kleinen Fenster: mit Wischgesten, „Immer im
Vordergrund“, „Klicks durchlassen“ und 30 Oberflächensprachen. Kostenlos und Open Source,
für Windows, macOS und Linux.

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
**Deutsch** ·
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

### [⬇ Neueste Version herunterladen](https://github.com/needsleeps/need-reels/releases/latest)

</div>

| Feed im Hochformat mit angehefteten Schnellschaltflächen | Einstellungen |
| --- | --- |
| ![Need Reels zeigt einen Kurzvideo-Feed in einem Hochformat-Fenster](images/main.jpg) | ![Einstellungsdialog von Need Reels](images/settings.jpg) |

## Inhalt

- [Warum Need Reels](#warum-need-reels)
- [Download](#download)
- [Schnellstart](#schnellstart)
- [Gesten](#gesten)
- [Funktionen](#funktionen)
- [Unterstützte Seiten](#unterstützte-seiten)
- [Anpassen](#anpassen)
- [Häufige Fragen](#häufige-fragen)
- [Aus dem Quellcode bauen und mitmachen](#aus-dem-quellcode-bauen-und-mitmachen)

## Warum Need Reels

- **Ein kleines Fenster für fünf Seiten.** TikTok, YouTube Shorts, Facebook Reels,
  Instagram Reels und Douyin. Du wechselst mit einem Klick, und alle nutzen dieselben
  Einstellungen.
- **Gemacht für den Platz neben Arbeit oder Spiel.** Hochformat-Layout (Handy), immer im
  Vordergrund, einstellbare Deckkraft und „Klicks durchlassen“, damit die Maus durch das
  Fenster hindurchgeht.
- **Nur das Video.** Menüs, Seitenleisten und Bildlaufleisten der Seite sind ausgeblendet;
  der Clip und seine Kommentare füllen das Fenster von Rand zu Rand.
- **Klein und leicht.** Der Download ist nur ein paar Megabyte groß. Die App nutzt die
  Webview, die dein System schon mitbringt, statt einen ganzen Browser mitzuliefern.
- **Du kannst alles anpassen.** Eigenes CSS und JavaScript, einstellbare Tastenkürzel,
  MIT-Lizenz.

## Download

Hol dir die Datei für dein System aus der
[neuesten Version](https://github.com/needsleeps/need-reels/releases/latest):

| System | Datei |
| --- | --- |
| Windows 10/11 (64 Bit) | `Need.Reels_x.y.z_x64-setup.exe` (oder die `.msi`) |
| macOS, Apple Silicon | `Need.Reels_x.y.z_aarch64.dmg` |
| macOS, Intel | `Need.Reels_x.y.z_x64.dmg` |
| Linux (64 Bit) | `.AppImage`, `.deb` oder `.rpm` |

- **Windows** ist das System, auf dem die App entwickelt und getestet wird. Sie braucht die
  WebView2-Runtime, die Windows 11 schon enthält; fehlt sie, lädt das Installationsprogramm
  sie herunter.
- Die Pakete für **macOS und Linux** werden automatisch gebaut, der Maintainer hat sie aber
  noch nicht selbst ausprobiert. Bitte [melde](https://github.com/needsleeps/need-reels/issues),
  was funktioniert und was nicht.
- **Linux** braucht die GStreamer-Codecs für H.264/AAC, um Clips abzuspielen (zum Beispiel
  `gstreamer1.0-libav` und `gstreamer1.0-plugins-good` unter Debian/Ubuntu).
- Die Pakete sind nicht signiert. Windows SmartScreen fragt eventuell nach einer
  Bestätigung. Unter macOS führst du einmal `xattr -cr "/Applications/Need Reels.app"` aus,
  falls die App als beschädigt gemeldet wird.
- Updates werden in der App heruntergeladen und mit dem Signaturschlüssel des Projekts
  geprüft.
- Version 0.1.0 konnte keine Clips von TikTok oder Douyin abspielen. Nimm 0.1.1 oder
  neuer.

## Schnellstart

1. Installiere und öffne Need Reels.
2. Melde dich bei der Seite an, die du schauen willst. Douyin und YouTube Shorts laufen
   auch ohne Konto. Die App hat ein eigenes Browserprofil, getrennt von deinem Browser.
3. Klicke auf die runde schwebende Schaltfläche, um die Steuerung zu öffnen. Zieh sie, um
   sie zu verschieben.
4. Öffne die **Einstellungen** (Regler-Symbol), um die Seite zu wechseln, die Sprache zu
   ändern, Funktionen ein- oder auszuschalten und bis zu 8 **angeheftete
   Schnellschaltflächen** auszuwählen, die neben der schwebenden Schaltfläche bleiben.
5. Zieh auf einem Clip nach oben oder unten, um zum nächsten oder vorherigen zu wechseln.
   Mit einem Doppelklick likst du den Clip.

## Gesten

Benutze die Maus (klicken und ziehen) oder den Touchscreen.

| Geste | Aktion |
| --- | --- |
| Nach oben / unten ziehen | Nächster / vorheriger Clip |
| Mitte → links | Menüs der Seite ausblenden |
| Linker Rand → Mitte | Menüs der Seite einblenden |
| Mitte → rechts | Profil des Creators in einem Overlay öffnen |
| Rechter Rand → Mitte | Kommentare öffnen |
| Im Profil-Overlay nach links wischen | Overlay schließen |
| Doppelklick auf einen Clip | Liken (entfernt nie ein Like) |

## Funktionen

**Schauen**

- Fünf Seiten in einer App; der Wechsel geht über die Steuerung, den Einstellungsdialog
  oder den Infobereich.
- Querformat- oder Hochformat-Layout (Handy); jedes merkt sich seine eigene Fenstergröße.
- Player und Kommentare füllen das Fenster. In schmalen Fenstern öffnen sich die Kommentare
  als Leiste von unten über dem Clip, statt den Player zusammenzudrücken.
- Unscharfer Ambient-Hintergrund aus dem laufenden Clip statt einfarbiger grauer Balken.
- Nächsten Clip automatisch abspielen.
- Gesponserte Clips auf TikTok überspringen (standardmäßig aktiviert; lässt sich in den
  Einstellungen ausschalten).
- Profile öffnen sich in einem Overlay-Fenster, sodass der Feed genau an seiner Stelle
  bleibt.
- Clips pausieren, wenn das Fenster in den Infobereich minimiert wird.

**Fenster**

- Immer im Vordergrund, ausgeblendete Titelleiste, einstellbare Deckkraft (Windows) und
  „Klicks durchlassen“.
- Ein Fenster ohne Titelleiste verschieben: Zieh am 22 px hohen Streifen oben, am Griff der
  schwebenden Steuerung, oder halte `Alt` gedrückt und zieh an einer beliebigen Stelle.
- Globale Tastenkürzel: `Ctrl+Alt+Shift+X` für „Klicks durchlassen“, `Ctrl+Alt+Shift+H`
  für Ein-/Ausblenden (beide einstellbar).
- Menü im Infobereich mit allen Schaltern, der Navigation und der Suche nach Updates.

**Oberfläche**

- Runde schwebende Steuerung, die du überall platzieren kannst; die Position wird gemerkt.
- Bis zu 8 angeheftete Schnellschaltflächen neben der schwebenden Schaltfläche, als Spalte
  oder als Zeile.
- Einstellungsdialog in **30 Sprachen**, nach der Systemsprache oder nach deiner Wahl, mit
  Rechts-nach-links-Layout für Arabisch, Persisch und Hebräisch.
- Ausgeblendete Bildlaufleisten; die Seiten lassen sich weiterhin normal scrollen.
- „Nicht stören“ für Facebook: schaltet Benachrichtigungstöne stumm und blendet Chat-Tabs
  und Pop-ups aus, der Ton des Clips bleibt an.

**Offen und sicher**

- Signierte automatische Updates über GitHub Releases.
- Die Videoseiten können genau einen geprüften Befehl in der App aufrufen. Sie kommen
  weder an deine Dateien noch an den Updater oder irgendetwas anderes.
- Kein Konto bei diesem Projekt, keine Nutzungsanalyse, keine von der App hinzugefügte
  Werbung.

<details>
<summary><b>Oberflächensprachen (30)</b></summary>

English, ไทย, 日本語, 简体中文, 繁體中文, 한국어, Tiếng Việt, Bahasa Indonesia, Bahasa Melayu,
Filipino, हिन्दी, বাংলা, Español, Português, Français, Italiano, Deutsch, Nederlands,
Svenska, Русский, Українська, Polski, Čeština, Română, Magyar, Ελληνικά, Türkçe, العربية,
فارسی, עברית.

Die meisten Übersetzungen sind maschinell unterstützt entstanden und wurden nicht von
Muttersprachlern geprüft. Korrekturen sind willkommen: Die Dateien liegen in
`src-tauri/inject/locales/`.

</details>

## Unterstützte Seiten

| Seite | Konto zum Schauen nötig | Status |
| --- | --- | --- |
| TikTok | Empfohlen | Unter Windows getestet |
| YouTube Shorts | Nein | Unter Windows getestet |
| Douyin (抖音) | Nein | Unter Windows getestet, ohne Anmeldung |
| Facebook Reels | Ja | Unterstützt; mit der aktuellen Version nicht erneut getestet |
| Instagram Reels | Ja | Experimentell; noch nicht mit einem Konto geprüft |

Zum Liken, Kommentieren und Folgen musst du auf der jeweiligen Seite immer angemeldet
sein.

## Anpassen

Infobereich → *Open settings folder* öffnet den Konfigurationsordner:

| Datei | Zweck |
| --- | --- |
| `settings.json` | Alle Optionen, darunter Tastenkürzel, Größen, `ambient_fps`, die Startseite je Seite (`start_urls`) und zusätzliche WebView2-Schalter unter Windows (`webview_args`) |
| `user.css` | Dein eigenes CSS, das auf jede unterstützte Seite angewendet wird |
| `user.js` | Dein eigenes JavaScript, das auf jeder unterstützten Seite ausgeführt wird |

Starte die App neu, nachdem du diese Dateien bearbeitet hast. Beispiel für `user.css`:

```css
:root { --nr-sheet-height: 75vh; }                         /* height of the comment bottom sheet */
#nr-bar button { background: rgba(254, 44, 85, .85); }     /* recolour the floating controls */
```

## Häufige Fragen

**Ist das eine offizielle App?**
Nein. Need Reels ist ein unabhängiges Open-Source-Projekt. Es steht in keiner Verbindung
zu TikTok/Douyin/ByteDance, Google/YouTube oder Meta/Facebook/Instagram und wird von ihnen
weder unterstützt noch gesponsert. Die App zeigt nur diese Websites an und legt lokale
Bedienelemente darüber. Für deine Nutzung jeder Seite gelten weiterhin deren
Nutzungsbedingungen.

**Lädt die App Videos herunter oder entfernt sie Werbung?**
Sie lädt keine Videos herunter. Auf TikTok kann sie gesponserte Clips überspringen: Das ist
standardmäßig aktiviert und lässt sich in den Einstellungen ausschalten. Alles andere auf den
Websites wird so angezeigt, wie es ist.

**Ist mein Passwort sicher?**
Du meldest dich in der App auf der echten Website an. Need Reels liest und speichert dein
Passwort nicht; die Sitzung bleibt im eigenen Browserprofil der App auf deinem Computer.

**Die Anmeldung mit Google oder Facebook wird abgelehnt. Was kann ich tun?**
Manche Seiten lehnen diese Schaltflächen in eingebetteten Browsern ab. Melde dich
stattdessen per QR-Code oder mit Telefonnummer / E-Mail an.

**Warum zeigt der Windows-Lautstärkemixer „Microsoft Edge WebView2“ an?**
Die App spielt Videos über die Webview des Systems ab, und Windows benennt den Ton danach.
Aus der App heraus lässt sich der Name nicht ändern.

**Unter Linux werden keine Clips abgespielt.**
Installiere die GStreamer-Codecs für H.264/AAC (siehe [Download](#download)).

**Eine Geste oder der Hintergrund funktioniert nicht mehr.**
Jede Seite wird über ihren aktuellen Seitenaufbau unterstützt. Wenn eine Seite umgestaltet
wird, kann eine Funktion ausfallen, bis die App aktualisiert ist. Bitte
[erstelle ein Issue](https://github.com/needsleeps/need-reels/issues).

## Aus dem Quellcode bauen und mitmachen

Die Bauanleitung, der Aufbau des Codes und der Release-Ablauf stehen im
[englischen README](../README.md#build-from-source).

- Ein Problem gefunden? [Erstelle ein Issue](https://github.com/needsleeps/need-reels/issues)
  und gib an, welche Seite, welches System und welche App-Version betroffen sind.
- Du willst eine Übersetzung korrigieren? Bearbeite die Datei für deine Sprache in
  `src-tauri/inject/locales/`.
- Wenn dir Need Reels nützt, hilft ein ⭐ auf GitHub anderen, es zu finden.

## Lizenz

[MIT](../LICENSE)
