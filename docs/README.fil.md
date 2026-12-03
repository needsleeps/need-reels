<div align="center">

<img src="../src-tauri/icons/128x128.png" width="96" height="96" alt="Icon ng Need Reels">

# Need Reels

**Magaan na desktop app para sa TikTok, YouTube Shorts, Facebook Reels, Instagram Reels at Douyin.**

Manood ng maiikling video sa sarili nitong maliit na window, na may mga swipe gesture, laging nasa ibabaw,
click-through at 30 wika ng interface. Libre at open source, para sa Windows, macOS at Linux.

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
**Filipino** ·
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

### [⬇ I-download ang pinakabagong bersyon](https://github.com/needsleeps/need-reels/releases/latest)

</div>

| Portrait na feed na may mga naka-pin na shortcut button | Mga Setting |
| --- | --- |
| ![Need Reels na nagpapakita ng feed ng maiikling video sa portrait na window](images/main.jpg) | ![Dialog ng mga setting ng Need Reels](images/settings.jpg) |

## Mga nilalaman

- [Bakit Need Reels](#bakit-need-reels)
- [I-download](#i-download)
- [Mabilis na pagsisimula](#mabilis-na-pagsisimula)
- [Mga gesture](#mga-gesture)
- [Mga feature](#mga-feature)
- [Mga suportadong site](#mga-suportadong-site)
- [Pag-customize](#pag-customize)
- [Mga madalas itanong](#mga-madalas-itanong)
- [Pag-build mula sa source at pag-ambag](#pag-build-mula-sa-source-at-pag-ambag)

## Bakit Need Reels

- **Isang maliit na window para sa limang site.** TikTok, YouTube Shorts, Facebook Reels, Instagram
  Reels at Douyin. Isang click lang para lumipat, at iisa ang mga setting nilang lahat.
- **Ginawa para nasa tabi ng trabaho o laro mo.** Portrait (phone) na layout, laging nasa ibabaw,
  naa-adjust na opacity at click-through para tumagos ang click ng mouse sa window.
- **Video lang.** Nakatago ang mga menu, sidebar at scrollbar ng site. Ang clip at ang mga
  komento nito ang pumupuno sa buong window.
- **Maliit at magaan.** Ilang megabyte lang ang ida-download. Ginagamit nito ang webview na
  kasama na sa system mo sa halip na magdala ng buong browser.
- **Ikaw ang bahalang magbago.** Sarili mong CSS at JavaScript, mga shortcut na puwedeng palitan, lisensyang MIT.

## I-download

Kunin ang file para sa system mo mula sa
[pinakabagong release](https://github.com/needsleeps/need-reels/releases/latest):

| System | File |
| --- | --- |
| Windows 10/11 (64-bit) | `Need.Reels_x.y.z_x64-setup.exe` (o ang `.msi`) |
| macOS, Apple Silicon | `Need.Reels_x.y.z_aarch64.dmg` |
| macOS, Intel | `Need.Reels_x.y.z_x64.dmg` |
| Linux (64-bit) | `.AppImage`, `.deb` o `.rpm` |

- **Windows** ang system kung saan dine-develop at tine-test ang app. Kailangan nito ang WebView2
  runtime, na kasama na sa Windows 11. Ida-download ito ng installer kapag wala pa.
- Awtomatikong bini-build ang mga package para sa **macOS at Linux** pero hindi pa nasusubukang
  patakbuhin ng maintainer. Paki-[report](https://github.com/needsleeps/need-reels/issues) kung
  ano ang gumagana at ano ang hindi.
- Kailangan ng **Linux** ang mga GStreamer codec para sa H.264/AAC para mag-play ang mga clip
  (halimbawa, `gstreamer1.0-libav` at `gstreamer1.0-plugins-good` sa Debian/Ubuntu).
- Hindi code-signed ang mga package. Maaaring humingi ng kumpirmasyon ang Windows SmartScreen. Sa
  macOS, patakbuhin nang isang beses ang `xattr -cr "/Applications/Need Reels.app"` kapag sinabing
  sira ang app.
- Dina-download ang mga update sa loob ng app at bine-verify gamit ang signing key ng proyekto.
- Hindi nakakapag-play ng mga clip ng TikTok o Douyin ang bersyon 0.1.0. Gamitin ang 0.1.1 o mas bago.

## Mabilis na pagsisimula

1. I-install at buksan ang Need Reels.
2. Mag-sign in sa site na gusto mong panoorin. Nagpe-play din ang Douyin at YouTube Shorts kahit
   walang account. May sariling browser profile ang app, hiwalay sa browser mo.
3. I-click ang bilog na floating button para buksan ang mga kontrol. I-drag ito para ilipat.
4. Buksan ang **Mga Setting** (icon na mga slider) para lumipat ng site, magpalit ng wika, mag-on o
   mag-off ng mga feature at pumili ng hanggang 8 **naka-pin na shortcut button** na mananatili sa tabi ng floating button.
5. Mag-drag pataas o pababa sa clip para sa susunod o nakaraang clip. I-double-click para mag-like.

## Mga gesture

Gamitin ang mouse (i-click at i-drag) o touch.

| Gesture | Aksyon |
| --- | --- |
| I-drag pataas / pababa | Susunod / nakaraang clip |
| Gitna → kaliwa | Itago ang mga menu ng site |
| Kaliwang gilid → gitna | Ipakita ang mga menu ng site |
| Gitna → kanan | Buksan ang profile ng creator sa isang overlay |
| Kanang gilid → gitna | Buksan ang mga komento |
| Mag-swipe pakaliwa sa loob ng profile overlay | Isara ito |
| I-double-click ang clip | Mag-like (hindi kailanman nag-a-unlike) |

## Mga feature

**Panonood**

- Limang site sa iisang app. Lumipat mula sa mga kontrol, sa dialog ng mga setting o sa tray.
- Landscape o portrait (phone) na layout. Natatandaan ng bawat isa ang sarili nitong laki ng window.
- Pinupuno ng player at mga komento ang window. Sa makikitid na window, bumubukas ang mga komento
  bilang bottom sheet sa ibabaw ng clip sa halip na ipitin ang player.
- Malabong ambient na backdrop na galing sa nagpe-play na clip sa halip na mga plain na gray na bar.
- Auto-play ng susunod na clip.
- Nilalaktawan ang mga sponsored na clip sa TikTok (naka-on bilang default; puwedeng i-off sa Mga Setting).
- Bumubukas ang mga profile sa isang overlay window, kaya hindi nagbabago ang puwesto mo sa feed.
- Napo-pause ang mga clip kapag nakatago ang window sa tray.

**Window**

- Laging nasa ibabaw, nakatagong title bar, naa-adjust na opacity (Windows) at click-through.
- Paglipat ng window na walang title bar: i-drag ang 22 px na strip sa itaas, ang handle sa
  floating na mga kontrol, o pindutin nang matagal ang `Alt` at mag-drag kahit saan.
- Mga global shortcut: `Ctrl+Alt+Shift+X` click-through, `Ctrl+Alt+Shift+H` ipakita/itago
  (parehong puwedeng palitan).
- Tray menu na may lahat ng switch, navigation at pag-check ng update.

**Interface**

- Bilog na floating na mga kontrol na puwedeng ilagay kahit saan. Natatandaan ang puwesto.
- Hanggang 8 naka-pin na shortcut button sa tabi ng floating button, naka-column o naka-row.
- Dialog ng mga setting sa **30 wika**, sumusunod sa wika ng system o sa pinili mo, na may
  right-to-left na layout para sa Arabic, Persian at Hebrew.
- Nakatagong mga scrollbar. Normal pa ring nag-i-scroll ang mga page.
- "Huwag istorbohin" para sa Facebook: mino-mute ang tunog ng mga notification at itinatago ang
  mga chat tab at pop-up, habang nananatili ang tunog ng clip.

**Bukas at ligtas**

- Mga signed na awtomatikong update mula sa GitHub Releases.
- Iisang validated na command lang sa app ang kayang tawagin ng mga video site. Hindi nila maaabot
  ang mga file mo, ang updater o anupaman.
- Walang account sa proyektong ito, walang analytics, walang ad na idinadagdag ng app.

<details>
<summary><b>Mga wika ng interface (30)</b></summary>

English, ไทย, 日本語, 简体中文, 繁體中文, 한국어, Tiếng Việt, Bahasa Indonesia, Bahasa Melayu,
Filipino, हिन्दी, বাংলা, Español, Português, Français, Italiano, Deutsch, Nederlands,
Svenska, Русский, Українська, Polski, Čeština, Română, Magyar, Ελληνικά, Türkçe, العربية,
فارسی, עברית.

Karamihan sa mga salin ay ginawa sa tulong ng makina at hindi pa nasusuri ng mga native speaker.
Malugod na tinatanggap ang mga pagwawasto: nasa `src-tauri/inject/locales/` ang mga file.

</details>

## Mga suportadong site

| Site | Kailangan ng account para manood | Status |
| --- | --- | --- |
| TikTok | Inirerekomenda | Na-test sa Windows |
| YouTube Shorts | Hindi | Na-test sa Windows |
| Douyin (抖音) | Hindi | Na-test sa Windows, naka-sign out |
| Facebook Reels | Oo | Suportado; hindi pa na-test ulit sa kasalukuyang bersyon |
| Instagram Reels | Oo | Eksperimental; hindi pa na-verify gamit ang account |

Para mag-like, magkomento at mag-follow, kailangan palaging naka-sign in ka sa site na iyon.

## Pag-customize

Tray → *Open settings folder* ang nagbubukas ng config directory:

| File | Gamit |
| --- | --- |
| `settings.json` | Lahat ng opsyon, kasama ang mga shortcut, mga laki, `ambient_fps`, ang panimulang page ng bawat site (`start_urls`) at mga dagdag na WebView2 switch sa Windows (`webview_args`) |
| `user.css` | Sarili mong CSS, inilalapat sa bawat suportadong site |
| `user.js` | Sarili mong JavaScript, pinapatakbo sa bawat suportadong site |

I-restart ang app pagkatapos i-edit ang mga file na ito. Halimbawa ng `user.css`:

```css
:root { --nr-sheet-height: 75vh; }                         /* taas ng bottom sheet ng mga komento */
#nr-bar button { background: rgba(254, 44, 85, .85); }     /* palitan ang kulay ng floating na mga kontrol */
```

## Mga madalas itanong

**Opisyal na app ba ito?**
Hindi. Ang Need Reels ay isang independent na open-source na proyekto. Hindi ito kaugnay,
ineendorso o inii-sponsor ng TikTok/Douyin/ByteDance, Google/YouTube o Meta/Facebook/Instagram.
Ipinapakita lang nito ang mga website na iyon at nagdadagdag ng mga lokal na kontrol sa ibabaw.
Saklaw pa rin ng mga tuntunin ng bawat site ang paggamit mo rito.

**Nagda-download ba ito ng mga video o nag-aalis ng mga ad?**
Hindi ito nagda-download ng mga video. Sa TikTok, kaya nitong laktawan ang mga sponsored na clip: naka-on
ito bilang default at puwedeng i-off sa Mga Setting. Ang iba pang nasa mga site ay ipinapakita kung ano talaga sila.

**Ligtas ba ang password ko?**
Nagsa-sign in ka sa totoong website sa loob ng app. Hindi binabasa o iniimbak ng Need Reels ang
password mo. Nananatili ang session sa sariling browser profile ng app sa computer mo.

**Tinatanggihan ang pag-sign in gamit ang Google o Facebook. Ano ang puwede kong gawin?**
May mga site na tumatanggi sa mga button na iyon sa loob ng mga embedded browser. Mag-sign in na
lang gamit ang QR code o phone / e-mail.

**Bakit "Microsoft Edge WebView2" ang lumalabas sa volume mixer ng Windows?**
Nagpe-play ng video ang app sa pamamagitan ng webview ng system, at doon ipinapangalan ng Windows
ang tunog. Hindi ito mapapalitan mula sa app.

**Hindi nagpe-play ang mga clip sa Linux.**
I-install ang mga GStreamer H.264/AAC codec (tingnan ang [I-download](#i-download)).

**May gesture o ang backdrop na tumigil sa paggana.**
Sinusuportahan ang bawat site batay sa kasalukuyang istruktura ng page nito. Kapag binago ang
disenyo ng isang site, puwedeng masira ang isang feature hanggang ma-update ang app. Pakiusap,
[mag-open ng issue](https://github.com/needsleeps/need-reels/issues).

## Pag-build mula sa source at pag-ambag

Ang mga tagubilin sa pag-build, ang ayos ng code at ang proseso ng release ay nasa
[English na README](../README.md#build-from-source).

- May nakitang problema? [Mag-open ng issue](https://github.com/needsleeps/need-reels/issues) at
  sabihin kung aling site, aling system at aling bersyon ng app.
- Mag-aayos ng salin? I-edit ang file ng wika mo sa `src-tauri/inject/locales/`.
- Kung nakakatulong sa iyo ang Need Reels, ang ⭐ sa GitHub ay tumutulong para mahanap ito ng iba.

## Lisensya

[MIT](../LICENSE)
