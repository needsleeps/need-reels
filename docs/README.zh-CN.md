<div align="center">

<img src="../src-tauri/icons/128x128.png" width="96" height="96" alt="Need Reels 图标">

# Need Reels

**一款轻量的桌面应用，用来看 TikTok、YouTube Shorts、Facebook Reels、Instagram Reels 和抖音。**

在一个独立的小窗口里看短视频，支持滑动手势、窗口置顶、
点击穿透和 30 种界面语言。免费开源，支持 Windows、macOS 和 Linux。

[![Latest release](https://img.shields.io/github/v/release/needsleeps/need-reels?label=release&color=00b8d4)](https://github.com/needsleeps/need-reels/releases/latest)
[![Downloads](https://img.shields.io/github/downloads/needsleeps/need-reels/total?color=00b8d4)](https://github.com/needsleeps/need-reels/releases)
[![Build](https://img.shields.io/github/actions/workflow/status/needsleeps/need-reels/release.yml?label=build)](https://github.com/needsleeps/need-reels/actions/workflows/release.yml)
[![License: MIT](https://img.shields.io/github/license/needsleeps/need-reels?color=2a2d34)](../LICENSE)
![Platforms](https://img.shields.io/badge/platform-Windows%20%7C%20macOS%20%7C%20Linux-2a2d34)

<!-- LANGS:START -->
[English](../README.md) ·
[ไทย](README.th.md) ·
[日本語](README.ja.md) ·
**简体中文** ·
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
[Magyar](README.hu.md) ·
[Ελληνικά](README.el.md) ·
[Türkçe](README.tr.md) ·
[العربية](README.ar.md) ·
[فارسی](README.fa.md) ·
[עברית](README.he.md)
<!-- LANGS:END -->

### [⬇ 下载最新版本](https://github.com/needsleeps/need-reels/releases/latest)

</div>

| 竖屏视频流和固定的快捷按钮 | 设置 |
| --- | --- |
| ![Need Reels 在竖屏窗口中显示短视频流](images/main.jpg) | ![Need Reels 设置对话框](images/settings.jpg) |

## 目录

- [为什么选择 Need Reels](#为什么选择-need-reels)
- [下载](#下载)
- [快速上手](#快速上手)
- [手势](#手势)
- [功能](#功能)
- [支持的网站](#支持的网站)
- [自定义](#自定义)
- [常见问题](#常见问题)
- [从源码构建与参与贡献](#从源码构建与参与贡献)

## 为什么选择 Need Reels

- **一个小窗口，五个网站。** TikTok、YouTube Shorts、Facebook Reels、Instagram
  Reels 和抖音，点一下就能切换，共用同一套设置。
- **适合放在工作或游戏窗口旁边。** 竖屏（手机样式）布局、窗口置顶、
  不透明度可调，还有点击穿透，鼠标可以直接穿过窗口。
- **只看视频。** 网站的菜单、侧边栏和滚动条都会隐藏，视频和
  评论铺满整个窗口。
- **小巧轻便。** 安装包只有几 MB。它使用系统自带的 WebView，
  不用再打包一整个浏览器。
- **可以自己改。** 支持自己的 CSS 和 JavaScript，快捷键可以修改，采用 MIT 许可证。

## 下载

在
[最新发布页](https://github.com/needsleeps/need-reels/releases/latest)下载适合你系统的文件：

| 系统 | 文件 |
| --- | --- |
| Windows 10/11 (64-bit) | `Need.Reels_x.y.z_x64-setup.exe`（或 `.msi`） |
| macOS, Apple Silicon | `Need.Reels_x.y.z_aarch64.dmg` |
| macOS, Intel | `Need.Reels_x.y.z_x64.dmg` |
| Linux (64-bit) | `.AppImage`、`.deb` 或 `.rpm` |

- **Windows** 是这款应用开发和测试所用的系统。它需要 WebView2
  运行时，Windows 11 已经自带；如果没有，安装程序会自动下载。
- **macOS 和 Linux** 的安装包是自动构建的，维护者还没有实际运行过。
  哪些能用、哪些不能用，欢迎[反馈](https://github.com/needsleeps/need-reels/issues)。
- **Linux** 需要安装 H.264/AAC 的 GStreamer 解码器才能播放视频（例如
  Debian/Ubuntu 上的 `gstreamer1.0-libav` 和 `gstreamer1.0-plugins-good`）。
- 安装包没有代码签名。Windows SmartScreen 可能会要求你确认。在
  macOS 上，如果提示应用已损坏，运行一次 `xattr -cr "/Applications/Need Reels.app"`
  即可。
- 更新在应用内下载，并用项目的签名密钥验证。
- 0.1.0 版本无法播放 TikTok 和抖音的视频，请使用 0.1.1 或更新的版本。

## 快速上手

1. 安装并打开 Need Reels。
2. 登录你想看的网站。抖音和 YouTube Shorts 不登录也能播放。
   应用有自己的浏览器配置文件，和你的浏览器互不影响。
3. 点击圆形悬浮按钮打开控制栏。拖动它可以移动位置。
4. 打开**设置**（滑块图标），可以切换网站、更改语言、开关各项功能，还能
   选择最多 8 个**快捷按钮**，固定在悬浮按钮旁边。
5. 在视频上向上或向下拖动，切换到下一个或上一个视频。双击可以点赞。

## 手势

用鼠标（按住拖动）或触摸都可以。

| 手势 | 操作 |
| --- | --- |
| 向上 / 向下拖动 | 下一个 / 上一个视频 |
| 中间 → 左 | 隐藏网站菜单 |
| 左边缘 → 中间 | 显示网站菜单 |
| 中间 → 右 | 在浮层中打开作者的个人主页 |
| 右边缘 → 中间 | 打开评论 |
| 在个人主页浮层内向左滑动 | 关闭浮层 |
| 双击视频 | 点赞（不会取消点赞） |

## 功能

**观看**

- 一个应用看五个网站，可以从控制栏、设置对话框或托盘切换。
- 横屏或竖屏（手机样式）布局，各自记住自己的窗口大小。
- 播放器和评论铺满窗口。窗口较窄时，评论会以底部面板的形式
  盖在视频上，不会挤压播放器。
- 用正在播放的视频生成模糊背景，代替单调的灰边。
- 自动播放下一个视频。
- 在 TikTok 上跳过赞助视频（默认开启，可在设置中关闭）。
- 个人主页在浮层窗口中打开，视频流的位置保持不变。
- 窗口隐藏到托盘时，视频会暂停。

**窗口**

- 窗口置顶、隐藏标题栏、不透明度可调（Windows）、点击穿透。
- 没有标题栏也能移动窗口：拖动顶部 22 px 的区域，拖动悬浮
  控制栏上的拖动柄，或者按住 `Alt` 在任意位置拖动。
- 全局快捷键：`Ctrl+Alt+Shift+X` 点击穿透，`Ctrl+Alt+Shift+H` 显示/隐藏（都
  可以修改）。
- 托盘菜单里有所有开关、导航和检查更新。

**界面**

- 圆形悬浮控制栏可以放在任意位置，并且会记住位置。
- 悬浮按钮旁边最多可以固定 8 个快捷按钮，竖排或横排都行。
- 设置对话框支持 **30 种语言**，可以跟随系统语言，也可以自己选择；
  阿拉伯语、波斯语和希伯来语使用从右到左的布局。
- 隐藏滚动条，页面仍然可以正常滚动。
- Facebook“勿扰”：关闭通知提示音，隐藏聊天标签和弹窗，
  同时保留视频的声音。

**开放与安全**

- 通过 GitHub Releases 自动更新，更新包带有签名。
- 视频网站只能调用应用里的一个命令，而且命令会经过校验。它们碰不到
  你的文件、更新程序或其他任何东西。
- 不需要注册本项目的账号，没有数据统计，应用也不会添加广告。

<details>
<summary><b>界面语言（30）</b></summary>

English, ไทย, 日本語, 简体中文, 繁體中文, 한국어, Tiếng Việt, Bahasa Indonesia, Bahasa Melayu,
Filipino, हिन्दी, বাংলা, Español, Português, Français, Italiano, Deutsch, Nederlands,
Svenska, Русский, Українська, Polski, Čeština, Română, Magyar, Ελληνικά, Türkçe, العربية,
فارسی, עברית.

大部分翻译借助了机器翻译，还没有经过母语使用者审校。
欢迎指正：文件位于 `src-tauri/inject/locales/`。

</details>

## 支持的网站

| 网站 | 观看是否需要账号 | 状态 |
| --- | --- | --- |
| TikTok | 建议登录 | 已在 Windows 上测试 |
| YouTube Shorts | 不需要 | 已在 Windows 上测试 |
| 抖音 (Douyin) | 不需要 | 已在 Windows 上测试（未登录状态） |
| Facebook Reels | 需要 | 支持；尚未在当前版本上重新测试 |
| Instagram Reels | 需要 | 实验性；尚未用账号验证 |

点赞、评论和关注都必须先在对应网站登录。

## 自定义

托盘 → *Open settings folder* 会打开配置目录：

| 文件 | 用途 |
| --- | --- |
| `settings.json` | 所有选项，包括快捷键、窗口大小、`ambient_fps`、每个网站的起始页（`start_urls`）以及 Windows 上额外的 WebView2 开关（`webview_args`） |
| `user.css` | 你自己的 CSS，应用到所有支持的网站 |
| `user.js` | 你自己的 JavaScript，在所有支持的网站上运行 |

修改这些文件后需要重启应用。`user.css` 示例：

```css
:root { --nr-sheet-height: 75vh; }                         /* height of the comment bottom sheet */
#nr-bar button { background: rgba(254, 44, 85, .85); }     /* recolour the floating controls */
```

## 常见问题

**这是官方应用吗？**
不是。Need Reels 是一个独立的开源项目，与 TikTok/抖音/字节跳动、Google/YouTube
以及 Meta/Facebook/Instagram 没有关联，也没有得到它们的认可或赞助。它
只是显示这些网站，并在上面加了一层本地的控制按钮。你使用各个网站时，
仍然要遵守该网站的条款。

**它会下载视频或去除广告吗？**
它不会下载视频。在 TikTok 上，它可以跳过赞助视频：此功能默认开启，可在设置中关闭。网站上的其他内容都按原样显示。

**我的密码安全吗？**
你是在应用里打开的真实网站上登录的。Need Reels 不会读取或保存你的
密码；登录状态保存在你电脑上应用自己的浏览器配置文件里。

**用 Google 或 Facebook 登录被拒绝了，怎么办？**
有些网站不允许在内嵌浏览器里使用这些按钮。请改用二维码或
手机号 / 邮箱登录。

**为什么 Windows 音量合成器里显示的是“Microsoft Edge WebView2”？**
应用通过系统的 WebView 播放视频，Windows 就用它的名字来显示声音。
应用自己改不了这个名字。

**Linux 上视频无法播放。**
请安装 GStreamer 的 H.264/AAC 解码器（见[下载](#下载)）。

**某个手势或背景效果失效了。**
对每个网站的支持都依赖它当前的页面结构。网站改版后，
某个功能可能会失效，要等应用更新才能恢复。请
[提交 issue](https://github.com/needsleeps/need-reels/issues)。

## 从源码构建与参与贡献

构建方法、代码结构和发布流程见
[英文 README](../README.md#build-from-source)。

- 发现问题？[提交 issue](https://github.com/needsleeps/need-reels/issues)，并
  说明是哪个网站、什么系统、哪个应用版本。
- 想修正翻译？编辑 `src-tauri/inject/locales/` 里你所用语言的文件。
- 如果 Need Reels 对你有用，在 GitHub 上点个 ⭐，能帮助更多人发现它。

## 许可证

[MIT](../LICENSE)
