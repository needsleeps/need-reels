# Need Reels

[English](../README.md) | [ไทย](README.th.md) | [日本語](README.ja.md) | **简体中文**

一个小巧、可自定义的桌面程序，用来观看 **TikTok**、**YouTube Shorts**、
**Facebook Reels**、**Instagram Reels** 和**抖音**。使用 Rust 和
[Tauri 2](https://tauri.app) 编写，直接使用操作系统自带的 WebView（Windows 上是 WebView2，
macOS 上是 WKWebView，Linux 上是 WebKitGTK），所以安装包只有几 MB。
本项目以 MIT 许可证开源。

| 带固定快捷按钮的竖屏信息流 | 设置界面（英语 / 泰语） |
| --- | --- |
| ![竖屏信息流](images/main.jpg) | ![设置界面](images/settings.jpg) |

> 非官方应用。与 TikTok/抖音/字节跳动、Google/YouTube、Meta/Facebook/Instagram 没有任何关联，
> 也未获得其认可或赞助。本程序只是显示这些网站，并在其上添加本地控制界面；
> 使用各网站时仍须遵守该网站自己的条款。

## 安装

从 [Releases](https://github.com/needsleeps/need-reels/releases) 下载：

| 系统 | 文件 |
| --- | --- |
| Windows 10/11（64 位） | `Need.Reels_x.y.z_x64-setup.exe`（或 `.msi`） |
| macOS（Apple 芯片） | `Need.Reels_x.y.z_aarch64.dmg` |
| macOS（Intel） | `Need.Reels_x.y.z_x64.dmg` |
| Linux（64 位） | `.AppImage`、`.deb` 或 `.rpm` |

- 程序在 **Windows** 上开发和测试，需要 WebView2 运行时（Windows 11 已自带；没有时安装程序会
  自动下载）。
- **macOS 和 Linux** 的安装包由自动构建生成，维护者还没有在真机上运行过，欢迎反馈使用情况。
- 在 Linux 上播放视频需要安装 H.264/AAC 的 GStreamer 解码器（Debian/Ubuntu 上例如
  `gstreamer1.0-libav` 和 `gstreamer1.0-plugins-good`）。
- 安装包没有代码签名，Windows SmartScreen 可能会要求确认。在 macOS 上如果提示应用已损坏，
  请运行一次 `xattr -cr "/Applications/Need Reels.app"`。
- 更新在程序内下载，并用项目的签名密钥校验。
- 0.1.0 版无法播放 TikTok 和抖音的视频，请使用 0.1.1 或更高版本。

## 快速上手

1. 打开程序，登录你要看的网站（程序使用自己独立的浏览器配置文件）。
2. 点击圆形悬浮按钮打开控制栏；拖动可移动位置，双击可恢复默认位置。
3. 打开**设置**（滑块图标）可以切换平台、开关各项功能，并选择最多 8 个
   **固定快捷按钮**显示在悬浮按钮旁边，例如自动播放下一个、点击穿透。
4. 在视频上向上或向下拖动切换下一个 / 上一个视频，双击点赞。

## 手势（鼠标拖动或触摸）

| 手势 | 作用 |
| --- | --- |
| 向上 / 向下拖动 | 下一个 / 上一个视频 |
| 中间 → 左 | 隐藏网站菜单 |
| 左边缘 → 中间 | 显示网站菜单 |
| 中间 → 右 | 在浮层中打开作者主页 |
| 右边缘 → 中间 | 打开评论 |
| 在作者主页浮层内向左滑 | 关闭浮层 |

## 功能

- **五个平台，一套设置**：可从控制栏、设置界面或托盘切换
- **设置界面支持 30 种语言**：跟随系统语言，也可以自行选择（阿拉伯语、波斯语和希伯来语为从右到左排版）
- **双击点赞**（不会取消点赞），带爱心动画
- **隐藏滚动条**，页面仍可正常滚动
- **横屏或竖屏（手机样式）布局**，分别记住窗口大小
- 由正在播放的视频生成的**模糊背景**
- **视频和评论铺满窗口**；窗口较窄时，评论会从底部弹出覆盖在视频上
- **作者主页浮层**：打开主页时信息流保持原来的位置
- **固定快捷按钮**：最多 8 个，可纵向或横向排列
- **Facebook 免打扰**：静音通知提示音，隐藏聊天标签和弹窗，视频声音不受影响
- **托盘菜单**：显示 / 隐藏、自动播放下一个、窗口置顶、隐藏标题栏、点击穿透、不透明度、
  竖屏布局、导航、更新
- **全局快捷键**：`Ctrl+Alt+Shift+X` 点击穿透，`Ctrl+Alt+Shift+H` 显示 / 隐藏（可修改）
- **没有标题栏时移动窗口**：拖动顶部 22 px 的区域、拖动控制栏里的移动手柄，
  或按住 `Alt` 拖动任意位置
- 窗口隐藏到托盘时视频会暂停

## 自定义

托盘 → *Open settings folder* 会打开配置文件夹：

| 文件 | 用途 |
| --- | --- |
| `settings.json` | 全部选项，包括快捷键、窗口大小、`ambient_fps`、各平台的起始页面 (`start_urls`) 以及 Windows 上额外的 WebView2 开关 (`webview_args`) |
| `user.css` | 你自己的 CSS，应用于所有支持的网站 |
| `user.js` | 你自己的 JavaScript，在所有支持的网站上运行 |

修改这些文件后需要重启程序。`user.css` 示例：

```css
:root { --nr-sheet-height: 75vh; }                         /* 评论面板的高度 */
#nr-bar button { background: rgba(254, 44, 85, .85); }     /* 修改控制按钮的颜色 */
```

## 注意事项

- 点赞、评论和关注需要先登录对应网站。Facebook Reels 必须登录后才能观看。
- 在内嵌浏览器中使用 Google / Facebook 账号登录可能被拒绝，用二维码或手机号 / 邮箱登录更可靠。
- 窗口不透明度目前仅支持 Windows。
- 程序依赖各网站当前的页面结构，网站改版后手势或背景可能失效，需要等待程序更新。
- 抖音无需账号即可观看：程序会打开推荐信息流，在隐藏网站菜单时隐藏登录提示（需要登录时请显示
  网站菜单），并隐藏直播间。点赞需要账号，尚未验证。
- Instagram Reels 必须登录后才能观看。这部分仍是实验性的，尚未用真实账号验证。
- 在 Windows 的音量合成器中，程序的声音显示为“Microsoft Edge WebView2”。这是系统 WebView 的
  工作方式，程序自身无法更改。

从源码构建的方法和代码结构请参阅[英文 README](../README.md#build-from-source)。
遇到问题请提交到 [Issues](https://github.com/needsleeps/need-reels/issues)。

## 许可证

MIT
