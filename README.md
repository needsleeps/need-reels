<div align="center">

<img src="src-tauri/icons/128x128.png" width="96" height="96" alt="Need Reels icon">

# Need Reels

**A lightweight desktop app for TikTok, YouTube Shorts, Facebook Reels, Instagram Reels and Douyin.**

Watch short videos in a small window of their own, with swipe gestures, always-on-top,
click-through and 30 interface languages. Free and open source, for Windows, macOS and Linux.

[![Latest release](https://img.shields.io/github/v/release/needsleeps/need-reels?label=release&color=00b8d4)](https://github.com/needsleeps/need-reels/releases/latest)
[![Downloads](https://img.shields.io/github/downloads/needsleeps/need-reels/total?color=00b8d4)](https://github.com/needsleeps/need-reels/releases)
[![Build](https://img.shields.io/github/actions/workflow/status/needsleeps/need-reels/release.yml?label=build)](https://github.com/needsleeps/need-reels/actions/workflows/release.yml)
[![License: MIT](https://img.shields.io/github/license/needsleeps/need-reels?color=2a2d34)](LICENSE)
![Platforms](https://img.shields.io/badge/platform-Windows%20%7C%20macOS%20%7C%20Linux-2a2d34)

<!-- LANGS:START -->
**English** ·
[ไทย](docs/README.th.md) ·
[日本語](docs/README.ja.md) ·
[简体中文](docs/README.zh-CN.md) ·
[繁體中文](docs/README.zh-TW.md) ·
[한국어](docs/README.ko.md) ·
[Tiếng Việt](docs/README.vi.md) ·
[Bahasa Indonesia](docs/README.id.md) ·
[Bahasa Melayu](docs/README.ms.md) ·
[Filipino](docs/README.fil.md) ·
[हिन्दी](docs/README.hi.md) ·
[বাংলা](docs/README.bn.md) ·
[Español](docs/README.es.md) ·
[Português](docs/README.pt.md) ·
[Français](docs/README.fr.md) ·
[Italiano](docs/README.it.md) ·
[Deutsch](docs/README.de.md) ·
[Nederlands](docs/README.nl.md) ·
[Svenska](docs/README.sv.md) ·
[Русский](docs/README.ru.md) ·
[Українська](docs/README.uk.md) ·
[Polski](docs/README.pl.md) ·
[Čeština](docs/README.cs.md) ·
[Română](docs/README.ro.md) ·
[Magyar](docs/README.hu.md) ·
[Ελληνικά](docs/README.el.md) ·
[Türkçe](docs/README.tr.md) ·
[العربية](docs/README.ar.md) ·
[فارسی](docs/README.fa.md) ·
[עברית](docs/README.he.md)
<!-- LANGS:END -->

### [⬇ Download the latest version](https://github.com/needsleeps/need-reels/releases/latest)

</div>

| Portrait feed with pinned shortcuts | Settings |
| --- | --- |
| ![Need Reels showing a short video feed in a portrait window](docs/images/main.jpg) | ![Need Reels settings dialog](docs/images/settings.jpg) |

## Contents

- [Why Need Reels](#why-need-reels)
- [Download](#download)
- [Quick start](#quick-start)
- [Gestures](#gestures)
- [Features](#features)
- [Supported sites](#supported-sites)
- [Customizing](#customizing)
- [FAQ](#faq)
- [Build from source](#build-from-source)
- [Contributing](#contributing)

## Why Need Reels

- **One small window for five sites.** TikTok, YouTube Shorts, Facebook Reels, Instagram
  Reels and Douyin, switched with one click and sharing one set of settings.
- **Built to sit beside your work or game.** Portrait (phone) layout, always on top,
  adjustable opacity and click-through so the mouse passes through the window.
- **Only the video.** The site's menus, sidebars and scrollbars are hidden; the clip and
  its comments fill the window edge to edge.
- **Small and light.** A few megabytes to download. It uses the webview that already
  comes with your system instead of shipping a whole browser.
- **Yours to change.** Your own CSS and JavaScript, configurable shortcuts, MIT license.

## Download

Get the file for your system from the
[latest release](https://github.com/needsleeps/need-reels/releases/latest):

| System | File |
| --- | --- |
| Windows 10/11 (64-bit) | `Need.Reels_x.y.z_x64-setup.exe` (or the `.msi`) |
| macOS, Apple Silicon | `Need.Reels_x.y.z_aarch64.dmg` |
| macOS, Intel | `Need.Reels_x.y.z_x64.dmg` |
| Linux (64-bit) | `.AppImage`, `.deb` or `.rpm` |

- **Windows** is the system the app is developed and tested on. It needs the WebView2
  runtime, which Windows 11 already has; the installer downloads it when it is missing.
- **macOS and Linux** packages are built automatically but have not been run by the
  maintainer yet. Please [report](https://github.com/needsleeps/need-reels/issues) what
  works and what does not.
- **Linux** needs the GStreamer codecs for H.264/AAC to play clips (for example
  `gstreamer1.0-libav` and `gstreamer1.0-plugins-good` on Debian/Ubuntu).
- The packages are not code-signed. Windows SmartScreen may ask for confirmation. On
  macOS, run `xattr -cr "/Applications/Need Reels.app"` once if the app is reported as
  damaged.
- Updates are downloaded inside the app and verified with the project's signing key.
- Version 0.1.0 could not play TikTok or Douyin clips. Use 0.1.1 or newer.

## Quick start

1. Install and open Need Reels.
2. Sign in to the site you want to watch. Douyin and YouTube Shorts also play without an
   account. The app keeps its own browser profile, separate from your browser.
3. Click the round floating button to open the controls. Drag it to move it.
4. Open **Settings** (sliders icon) to switch site, change language, toggle features and
   pick up to 8 **pinned shortcuts** that stay next to the floating button.
5. Drag up or down on a clip for the next or previous one. Double-click to like.

## Gestures

Use the mouse (click and drag) or touch.

| Gesture | Action |
| --- | --- |
| Drag up / down | Next / previous clip |
| Centre → left | Hide the site's menus |
| Left edge → centre | Show the site's menus |
| Centre → right | Open the creator's profile in an overlay |
| Right edge → centre | Open comments |
| Swipe left inside the profile overlay | Close it |
| Double-click a clip | Like (never un-likes) |

## Features

**Watching**

- Five sites in one app, switched from the controls, the settings dialog or the tray.
- Landscape or portrait (phone) layout; each remembers its own window size.
- Player and comments fill the window. In narrow windows the comments open as a bottom
  sheet over the clip instead of squeezing the player.
- Blurred ambient backdrop drawn from the playing clip instead of flat grey bars.
- Auto-play the next clip.
- Skip sponsored clips on TikTok (on by default; can be turned off in Settings).
- Profiles open in an overlay window, so the feed keeps its exact position.
- Clips pause when the window is hidden to the tray.

**Window**

- Always on top, hidden title bar, adjustable opacity (Windows) and click-through.
- Move a window without a title bar: drag the top 22 px strip, the handle in the floating
  controls, or hold `Alt` and drag anywhere.
- Global shortcuts: `Ctrl+Alt+Shift+X` click-through, `Ctrl+Alt+Shift+H` show/hide (both
  configurable).
- Tray menu with every switch, navigation and update check.

**Interface**

- Floating round controls that can be placed anywhere; the position is remembered.
- Up to 8 pinned shortcuts next to the floating button, in a column or a row.
- Settings dialog in **30 languages**, following the system language or your choice, with
  right-to-left layout for Arabic, Persian and Hebrew.
- Hidden scrollbars; pages still scroll normally.
- Facebook "do not disturb": mutes notification sounds and hides chat tabs and pop-ups
  while keeping the clip's sound.

**Open and safe**

- Signed automatic updates from GitHub Releases.
- The video sites can call exactly one validated command in the app. They cannot reach
  your files, the updater or anything else.
- No account with this project, no analytics, no ads added by the app.

<details>
<summary><b>Interface languages (30)</b></summary>

English, ไทย, 日本語, 简体中文, 繁體中文, 한국어, Tiếng Việt, Bahasa Indonesia, Bahasa Melayu,
Filipino, हिन्दी, বাংলা, Español, Português, Français, Italiano, Deutsch, Nederlands,
Svenska, Русский, Українська, Polski, Čeština, Română, Magyar, Ελληνικά, Türkçe, العربية,
فارسی, עברית.

Most translations were machine-assisted and have not been reviewed by native speakers.
Corrections are welcome: the files are in `src-tauri/inject/locales/`.

</details>

## Supported sites

| Site | Account needed to watch | Status |
| --- | --- | --- |
| TikTok | Recommended | Tested on Windows |
| YouTube Shorts | No | Tested on Windows |
| Douyin (抖音) | No | Tested on Windows, signed out |
| Facebook Reels | Yes | Supported; not re-tested on the current version |
| Instagram Reels | Yes | Experimental; not verified on an account yet |

Liking, commenting and following always need you to be signed in on that site.

## Customizing

Tray → *Open settings folder* opens the config directory:

| File | Purpose |
| --- | --- |
| `settings.json` | Every option, including shortcuts, sizes, `ambient_fps`, the start page per site (`start_urls`) and extra WebView2 switches on Windows (`webview_args`) |
| `user.css` | Your own CSS, applied to every supported site |
| `user.js` | Your own JavaScript, run on every supported site |

Restart the app after editing these files. Example `user.css`:

```css
:root { --nr-sheet-height: 75vh; }                         /* height of the comment bottom sheet */
#nr-bar button { background: rgba(254, 44, 85, .85); }     /* recolour the floating controls */
```

## FAQ

**Is this an official app?**
No. Need Reels is an independent open-source project. It is not affiliated with, endorsed
by, or sponsored by TikTok/Douyin/ByteDance, Google/YouTube or Meta/Facebook/Instagram. It
only displays those websites and adds local controls on top. Your use of each site is
still subject to that site's terms.

**Does it download videos or remove ads?**
It does not download videos. On TikTok it can skip sponsored clips: this is on by default
and can be turned off in Settings. Everything else on the sites is shown as it is.

**Is my password safe?**
You sign in on the real website inside the app. Need Reels does not read or store your
password; the session stays in the app's own browser profile on your computer.

**Signing in with Google or Facebook is refused. What can I do?**
Some sites refuse those buttons inside embedded browsers. Sign in with a QR code or with
phone / e-mail instead.

**Why does the Windows volume mixer show "Microsoft Edge WebView2"?**
The app plays video through the system webview, and Windows names the sound after it. It
cannot be renamed from the app.

**Clips do not play on Linux.**
Install the GStreamer H.264/AAC codecs (see [Download](#download)).

**A gesture or the backdrop stopped working.**
Each site is supported through its current page structure. When a site is redesigned, a
feature can break until the app is updated. Please
[open an issue](https://github.com/needsleeps/need-reels/issues).

## Build from source

Requirements: [Rust](https://rustup.rs) 1.77+, Node.js 18+ (only for the Tauri CLI) and the
[Tauri prerequisites](https://tauri.app/start/prerequisites/) for your OS.

```sh
npm install
npm run dev      # run in development
npm run build    # produce installers in src-tauri/target/release/bundle
```

`npm run build` creates updater artifacts and therefore needs the signing key in
`TAURI_SIGNING_PRIVATE_KEY`. For an unsigned local build use
`npm run tauri build -- --no-bundle`.

<details>
<summary><b>How it works</b></summary>

```
src-tauri/src/main.rs      windows, tray, shortcuts, updater, the single IPC command
src-tauri/src/settings.rs  settings file, validation, URL allowlist (+ unit tests)
src-tauri/inject/inject.js script injected into the page: one adapter per site + shared gestures, backdrop, controls, settings dialog
src-tauri/inject/locales/  interface translations, one JSON file per language
src-tauri/capabilities/    what the remote page may call (only `nr_event`)
```

Need Reels is written in Rust with [Tauri 2](https://tauri.app) and uses the system
webview: WebView2 on Windows, WKWebView on macOS, WebKitGTK on Linux.

The video sites are remote content, so they get exactly one command, `nr_event`, whose
inputs are validated in Rust. They cannot reach the updater, the file system or any other
Tauri API, and the app only opens overlay windows for `https://` pages on `tiktok.com`,
`youtube.com`, `facebook.com`, `instagram.com` and `douyin.com`.

Adding a site means adding one entry to `ADAPTERS` in `inject.js` (selectors for
next/previous, comments, like, creator link, plus its CSS), its host in
`settings.rs::platform_of` and in `capabilities/page.json`.

</details>

<details>
<summary><b>Releasing</b></summary>

1. Bump `version` in `src-tauri/tauri.conf.json`, `src-tauri/Cargo.toml` and `package.json`.
2. Run the **Release** workflow by hand (Actions tab). It builds the Windows, macOS and
   Linux packages in parallel, signs the update files with the `TAURI_SIGNING_PRIVATE_KEY` repository
   secret and collects everything, including `latest.json`, in a draft release.
3. Test an installer from the draft, then publish it. The in-app updater reads
   `releases/latest/download/latest.json`.

The public key that verifies updates lives in `src-tauri/tauri.conf.json`.

</details>

## Contributing

Bug reports, translation fixes and new site adapters are welcome.

- Found a problem? [Open an issue](https://github.com/needsleeps/need-reels/issues) and
  say which site, which system and which app version.
- Fixing a translation? Edit the file for your language in `src-tauri/inject/locales/`.
  The keys are the English texts.
- If Need Reels is useful to you, a ⭐ on GitHub helps other people find it.

## License

[MIT](LICENSE)
