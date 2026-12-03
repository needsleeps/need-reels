<div align="center">

<img src="../src-tauri/icons/128x128.png" width="96" height="96" alt="Need Reels 圖示">

# Need Reels

**一款輕巧的桌面應用程式，用來看 TikTok、YouTube Shorts、Facebook Reels、Instagram Reels 和抖音。**

在獨立的小視窗裡看短影音，支援滑動手勢、最上層顯示、
點擊穿透和 30 種介面語言。免費且開放原始碼，支援 Windows、macOS 和 Linux。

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
**繁體中文** ·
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
[Magyar](README.hu.md) ·
[Ελληνικά](README.el.md) ·
[Türkçe](README.tr.md) ·
[العربية](README.ar.md) ·
[فارسی](README.fa.md) ·
[עברית](README.he.md)
<!-- LANGS:END -->

### [⬇ 下載最新版本](https://github.com/needsleeps/need-reels/releases/latest)

</div>

| 直向動態與釘選的快捷按鈕 | 設定 |
| --- | --- |
| ![Need Reels 在直向視窗中顯示短影音動態](images/main.jpg) | ![Need Reels 設定對話框](images/settings.jpg) |

## 目錄

- [為什麼選擇 Need Reels](#為什麼選擇-need-reels)
- [下載](#下載)
- [快速上手](#快速上手)
- [手勢](#手勢)
- [功能](#功能)
- [支援的網站](#支援的網站)
- [自訂](#自訂)
- [常見問題](#常見問題)
- [從原始碼建置與參與貢獻](#從原始碼建置與參與貢獻)

## 為什麼選擇 Need Reels

- **一個小視窗，五個網站。** TikTok、YouTube Shorts、Facebook Reels、Instagram
  Reels 和抖音，點一下就能切換，共用同一組設定。
- **適合放在工作或遊戲視窗旁邊。** 直向（手機樣式）版面、最上層顯示、
  可調整不透明度，還有點擊穿透，滑鼠可以直接穿過視窗。
- **只看影片。** 網站的選單、側邊欄和捲軸都會隱藏，影片和
  留言會填滿整個視窗。
- **小巧輕量。** 下載檔只有幾 MB。它使用系統內建的 WebView，
  不必再包進一整個瀏覽器。
- **可以自己改。** 支援自己的 CSS 和 JavaScript，快速鍵可以修改，採用 MIT 授權。

## 下載

到
[最新版本頁面](https://github.com/needsleeps/need-reels/releases/latest)下載適合你系統的檔案：

| 系統 | 檔案 |
| --- | --- |
| Windows 10/11 (64-bit) | `Need.Reels_x.y.z_x64-setup.exe`（或 `.msi`） |
| macOS, Apple Silicon | `Need.Reels_x.y.z_aarch64.dmg` |
| macOS, Intel | `Need.Reels_x.y.z_x64.dmg` |
| Linux (64-bit) | `.AppImage`、`.deb` 或 `.rpm` |

- **Windows** 是這款應用程式開發和測試所用的系統。它需要 WebView2
  執行階段，Windows 11 已經內建；如果沒有，安裝程式會自動下載。
- **macOS 和 Linux** 的安裝檔是自動建置的，維護者還沒有實際執行過。
  哪些能用、哪些不能用，歡迎[回報](https://github.com/needsleeps/need-reels/issues)。
- **Linux** 需要安裝 H.264/AAC 的 GStreamer 編解碼器才能播放影片（例如
  Debian/Ubuntu 上的 `gstreamer1.0-libav` 和 `gstreamer1.0-plugins-good`）。
- 安裝檔沒有程式碼簽章。Windows SmartScreen 可能會要求你確認。在
  macOS 上，如果顯示應用程式已損毀，執行一次 `xattr -cr "/Applications/Need Reels.app"`
  即可。
- 更新會在應用程式內下載，並用專案的簽章金鑰驗證。
- 0.1.0 版無法播放 TikTok 和抖音的影片，請使用 0.1.1 或更新的版本。

## 快速上手

1. 安裝並開啟 Need Reels。
2. 登入你想看的網站。抖音和 YouTube Shorts 不登入也能播放。
   應用程式有自己的瀏覽器設定檔，和你的瀏覽器分開。
3. 點一下圓形浮動按鈕開啟控制列。拖曳它可以移動位置。
4. 開啟**設定**（滑桿圖示），可以切換網站、變更語言、開關各項功能，還能
   選擇最多 8 個**快捷按鈕**，釘選在浮動按鈕旁邊。
5. 在影片上向上或向下拖曳，切換到下一部或上一部影片。按兩下可以按讚。

## 手勢

用滑鼠（按住拖曳）或觸控都可以。

| 手勢 | 動作 |
| --- | --- |
| 向上 / 向下拖曳 | 下一部 / 上一部影片 |
| 中間 → 左 | 隱藏網站選單 |
| 左邊緣 → 中間 | 顯示網站選單 |
| 中間 → 右 | 在浮層中開啟創作者的個人檔案 |
| 右邊緣 → 中間 | 開啟留言 |
| 在個人檔案浮層內向左滑動 | 關閉浮層 |
| 在影片上按兩下 | 按讚（不會收回讚） |

## 功能

**觀看**

- 一個應用程式看五個網站，可以從控制列、設定對話框或系統匣切換。
- 橫向或直向（手機樣式）版面，各自記住自己的視窗大小。
- 播放器和留言會填滿視窗。視窗較窄時，留言會以底部面板的形式
  蓋在影片上，不會擠壓播放器。
- 用正在播放的影片產生模糊背景，取代單調的灰邊。
- 自動播放下一部影片。
- 在 TikTok 上略過贊助影片（預設開啟，可在設定中關閉）。
- 個人檔案在浮層視窗中開啟，動態的位置維持不變。
- 視窗隱藏到系統匣時，影片會暫停。

**視窗**

- 最上層顯示、隱藏標題列、可調整不透明度（Windows）、點擊穿透。
- 沒有標題列也能移動視窗：拖曳頂端 22 px 的區域，拖曳浮動
  控制列上的把手，或是按住 `Alt` 在任意位置拖曳。
- 全域快速鍵：`Ctrl+Alt+Shift+X` 點擊穿透，`Ctrl+Alt+Shift+H` 顯示/隱藏（都
  可以修改）。
- 系統匣選單裡有所有開關、導覽和檢查更新。

**介面**

- 圓形浮動控制列可以放在任何位置，而且會記住位置。
- 浮動按鈕旁邊最多可以釘選 8 個快捷按鈕，直排或橫排都可以。
- 設定對話框支援 **30 種語言**，可以跟隨系統語言，也可以自己選擇；
  阿拉伯文、波斯文和希伯來文使用由右至左的版面。
- 隱藏捲軸，頁面仍然可以正常捲動。
- Facebook「勿擾」：關閉通知音效，隱藏聊天分頁和彈出視窗，
  同時保留影片的聲音。

**開放與安全**

- 透過 GitHub Releases 自動更新，更新檔附有簽章。
- 影片網站只能呼叫應用程式裡的一個指令，而且指令會經過驗證。它們碰不到
  你的檔案、更新程式或其他任何東西。
- 不需要註冊本專案的帳號，沒有資料分析，應用程式也不會加入廣告。

<details>
<summary><b>介面語言（30）</b></summary>

English, ไทย, 日本語, 简体中文, 繁體中文, 한국어, Tiếng Việt, Bahasa Indonesia, Bahasa Melayu,
Filipino, हिन्दी, বাংলা, Español, Português, Français, Italiano, Deutsch, Nederlands,
Svenska, Русский, Українська, Polski, Čeština, Română, Magyar, Ελληνικά, Türkçe, العربية,
فارسی, עברית.

大部分翻譯借助了機器翻譯，還沒有經過母語人士校對。
歡迎指正：檔案位於 `src-tauri/inject/locales/`。

</details>

## 支援的網站

| 網站 | 觀看是否需要帳號 | 狀態 |
| --- | --- | --- |
| TikTok | 建議登入 | 已在 Windows 上測試 |
| YouTube Shorts | 不需要 | 已在 Windows 上測試 |
| 抖音 (Douyin) | 不需要 | 已在 Windows 上測試（未登入狀態） |
| Facebook Reels | 需要 | 支援；尚未在目前版本上重新測試 |
| Instagram Reels | 需要 | 實驗性；尚未用帳號驗證 |

按讚、留言和追蹤都必須先在該網站登入。

## 自訂

系統匣 → *Open settings folder* 會開啟設定資料夾：

| 檔案 | 用途 |
| --- | --- |
| `settings.json` | 所有選項，包括快速鍵、視窗大小、`ambient_fps`、每個網站的起始頁（`start_urls`）以及 Windows 上額外的 WebView2 參數（`webview_args`） |
| `user.css` | 你自己的 CSS，套用到所有支援的網站 |
| `user.js` | 你自己的 JavaScript，在所有支援的網站上執行 |

修改這些檔案後需要重新啟動應用程式。`user.css` 範例：

```css
:root { --nr-sheet-height: 75vh; }                         /* height of the comment bottom sheet */
#nr-bar button { background: rgba(254, 44, 85, .85); }     /* recolour the floating controls */
```

## 常見問題

**這是官方應用程式嗎？**
不是。Need Reels 是獨立的開放原始碼專案，與 TikTok/抖音/字節跳動、Google/YouTube
以及 Meta/Facebook/Instagram 沒有關聯，也沒有獲得它們的認可或贊助。它
只是顯示這些網站，並在上面加了一層本機的控制按鈕。你使用各個網站時，
仍然要遵守該網站的條款。

**它會下載影片或移除廣告嗎？**
它不會下載影片。在 TikTok 上，它可以略過贊助影片：此功能預設開啟，可在設定中關閉。網站上的其他內容都照原樣顯示。

**我的密碼安全嗎？**
你是在應用程式裡開啟的真實網站上登入的。Need Reels 不會讀取或儲存你的
密碼；登入狀態保存在你電腦上應用程式自己的瀏覽器設定檔裡。

**用 Google 或 Facebook 登入被拒絕了，怎麼辦？**
有些網站不允許在內嵌瀏覽器裡使用這些按鈕。請改用 QR Code 或
手機號碼 / 電子郵件登入。

**為什麼 Windows 音量混音程式裡顯示的是「Microsoft Edge WebView2」？**
應用程式透過系統的 WebView 播放影片，Windows 就用它的名稱來顯示聲音。
應用程式自己改不了這個名稱。

**Linux 上影片無法播放。**
請安裝 GStreamer 的 H.264/AAC 編解碼器（見[下載](#下載)）。

**某個手勢或背景效果失效了。**
對每個網站的支援都依賴它目前的頁面結構。網站改版後，
某個功能可能會失效，要等應用程式更新才能恢復。請
[回報 issue](https://github.com/needsleeps/need-reels/issues)。

## 從原始碼建置與參與貢獻

建置方式、程式碼結構和發布流程請見
[英文 README](../README.md#build-from-source)。

- 發現問題？[回報 issue](https://github.com/needsleeps/need-reels/issues)，並
  說明是哪個網站、什麼系統、哪個應用程式版本。
- 想修正翻譯？編輯 `src-tauri/inject/locales/` 裡你所用語言的檔案。
- 如果 Need Reels 對你有幫助，在 GitHub 上給個 ⭐，能讓更多人找到它。

## 授權條款

[MIT](../LICENSE)
