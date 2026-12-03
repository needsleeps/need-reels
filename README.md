# Need Reels

**English** | [ไทย](docs/README.th.md) | [日本語](docs/README.ja.md) | [简体中文](docs/README.zh-CN.md)

A small, customizable desktop shell for **TikTok**, **YouTube Shorts** and **Facebook
Reels**, written in Rust with [Tauri 3 (alpha)](https://tauri.app) on its CEF runtime. It
ships its own Chromium, so it behaves the same everywhere and shows up as **Need Reels**
(not as a browser) in the system volume mixer. Open source under the MIT license.

| Portrait feed with pinned shortcuts | Settings |
| --- | --- |
| ![Portrait feed](docs/images/main.jpg) | ![Settings dialog](docs/images/settings.jpg) |

## Quick start

1. Download `Need.Reels_x.y.z_x64-setup.exe` from
   [Releases](https://github.com/needsleeps/need-reels/releases) and run it.
2. Sign in to the site you want (the app keeps its own browser profile).
3. Click the round floating button to open the controls; drag it to move it.
4. Open **Settings** (sliders icon) to switch platform, toggle features and pick up to
   8 **pinned shortcuts** that stay next to the floating button (for example auto-play
   next, or click-through).
5. Drag up / down on a clip for next / previous, double-click to like.

> Unofficial. Not affiliated with, endorsed by, or sponsored by TikTok/ByteDance,
> Google/YouTube or Meta/Facebook. Need Reels only displays those websites and adds local
> UI on top; your use of each site is still subject to its own terms.

## Features

- **Five platforms, one set of settings**: switch between TikTok, YouTube Shorts,
  Facebook Reels, Instagram Reels and Douyin from the floating controls, the settings dialog or the tray. Every
  option is global and applies to whichever platform is showing.
- **Double-click a clip to like it** (never un-likes), with a heart animation.
- **Hidden scrollbars**: pages still scroll and lay out responsively.
- **Landscape or portrait (phone) layout**, each remembering its own window size.
- **Gestures** with mouse drag or touch:

  | Gesture | Action |
  | --- | --- |
  | drag up / down | next / previous clip |
  | centre → left | hide the site's menus |
  | left edge → centre | show the site's menus |
  | centre → right | open the creator's profile in an overlay |
  | right edge → centre | open comments |
  | any swipe left inside the profile overlay | close it |

- **Blurred ambient backdrop** drawn from the playing clip instead of flat grey bars.
- **Edge-to-edge player and comments** (no padding or rounded frame). In narrow,
  phone-like windows the comment panel becomes a bottom sheet over the clip instead of
  squeezing the player.
- **Profile overlay**: profiles open in one reusable window on top of the feed, so the
  feed keeps its exact position and state. Closing the overlay frees its memory.
- **Floating controls** styled like TikTok's own round buttons: platform switcher, site menus, back,
  forward, reload, portrait toggle, settings, and a window-move handle when the title
  bar is hidden. Click to open, drag to put them anywhere (the position is remembered),
  double-click to reset.
- **In-app settings dialog** (floating controls → sliders icon, or tray → *Settings…*):
  every switch plus an opacity slider, without touching the tray. The interface follows the system language or your choice of 30 languages (right-to-left for Arabic, Persian and Hebrew). Translations live in `src-tauri/inject/locales/*.json`; corrections from native speakers are welcome.
- **Tray menu**: show/hide, auto-play next clip, always on top, hide title bar,
  click-through, opacity, portrait layout, navigation, updates.
- **Global shortcuts**: `Ctrl+Alt+Shift+X` click-through, `Ctrl+Alt+Shift+H` show/hide
  (both configurable).
- **Moving a window without a title bar**: drag the top 22 px strip, the handle in the
  floating controls, or hold `Alt` and drag anywhere.
- **Signed auto-update** from GitHub Releases.
- Videos pause when the window is hidden to the tray.

## Customizing

Tray → *Open settings folder* opens the config directory:

| File | Purpose |
| --- | --- |
| `settings.json` | every option, including shortcuts, sizes, `ambient_fps`, the start page per platform (`start_urls`) and extra Chromium switches (`webview_args`) |
| `user.css` | your own CSS, applied to every supported site |
| `user.js` | your own JavaScript, run on every supported site |

Restart the app after editing these files. Example `user.css`:

```css
:root { --nr-sheet-height: 75vh; }                         /* height of the comment bottom sheet */
#nr-bar button { background: rgba(254, 44, 85, .85); }     /* recolour the floating controls */
```

## Install

Download from [Releases](https://github.com/needsleeps/need-reels/releases):

- **Windows 10/11 x64**: `-setup.exe` installer (about 126 MB, Chromium included).
  Updates are downloaded in-app and verified with the project's signing key.
- **macOS / Linux**: no prebuilt packages yet. The code is cross-platform but has only
  been built and tested on Windows; build from source and please report results.

The installer is not code-signed, so Windows SmartScreen may ask for confirmation.

## Build from source

Requirements: [Rust](https://rustup.rs) 1.95+, Node.js 18+ (only for the Tauri CLI), CMake and Ninja (for CEF), and the
[Tauri prerequisites](https://tauri.app/start/prerequisites/) for your OS.

```sh
npm install
npm run dev      # run in development
npm run build    # produce installers in src-tauri/target/release/bundle
```

`npm run build` creates updater artifacts and therefore needs the signing key in
`TAURI_SIGNING_PRIVATE_KEY`. For an unsigned local build use
`npm run tauri build -- --no-bundle`.

## Releasing

1. Bump `version` in `src-tauri/tauri.conf.json`, `src-tauri/Cargo.toml` and `package.json`.
2. Build with `TAURI_SIGNING_PRIVATE_KEY` set: `npx tauri build --bundles nsis`.
3. Create a GitHub release `vX.Y.Z` with the `-setup.exe`, its `.sig` and a `latest.json`
   that points at them; the in-app updater reads
   `releases/latest/download/latest.json`.

Releases are built locally for now; a CI workflow for the CEF runtime is not set up yet.
The public key that verifies updates lives in `src-tauri/tauri.conf.json`.

## How it works

```
src-tauri/src/main.rs      windows, tray, shortcuts, updater, the single IPC command
src-tauri/src/settings.rs  settings file, validation, URL allowlist (+ unit tests)
src-tauri/inject/inject.js script injected into the page: one adapter per platform + shared gestures, backdrop, controls, settings dialog
src-tauri/capabilities/    what the remote page may call (only `nr_event`)
```

The video sites are remote content, so they get exactly one command, `nr_event`, whose
inputs are validated in Rust. They cannot reach the updater, the file system or any other
Tauri API, and the app only opens overlay windows for `https://` pages on `tiktok.com`,
`youtube.com` and `facebook.com`.

Adding a platform means adding one entry to `ADAPTERS` in `inject.js` (selectors for
next/previous, comments, like, creator link, plus its CSS), its host in
`settings.rs::platform_of` and in `capabilities/page.json`.

## Platform notes

- Window opacity is implemented on Windows only for now.
- Each adapter relies on the site's current markup (TikTok `data-e2e` attributes, YouTube
  element names, Facebook accessible names); a site redesign can break gestures or the
  backdrop until the adapter is updated.
- Facebook Reels requires being signed in. Next / previous, like and comments are located
  by accessible name (English and Thai). "Do not disturb" mutes notification sounds and
  hides chat tabs and pop-ups while keeping clip audio.
- Instagram Reels and Douyin are new and experimental: both need you to sign in, the layout
  fits the window, but next / previous, like, comments and the profile overlay have not been
  verified on a signed-in account yet.
- Tauri 3 and its CEF runtime are alpha software; expect rough edges.
- Liking, commenting and following need you to be signed in on that site.
- Signing in with Google/Facebook may be refused inside embedded browsers; QR-code or
  phone/e-mail sign-in works best.

## License

MIT
