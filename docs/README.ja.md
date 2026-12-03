<div align="center">

<img src="../src-tauri/icons/128x128.png" width="96" height="96" alt="Need Reels のアイコン">

# Need Reels

**TikTok、YouTube Shorts、Facebook Reels、Instagram Reels、Douyin を見るための軽量デスクトップアプリ。**

ショート動画を専用の小さなウィンドウで見られます。スワイプ操作、常に最前面、
クリック透過に対応し、表示言語は 30 種類。無料のオープンソースで、Windows、macOS、Linux で使えます。

[![Latest release](https://img.shields.io/github/v/release/needsleeps/need-reels?label=release&color=00b8d4)](https://github.com/needsleeps/need-reels/releases/latest)
[![Downloads](https://img.shields.io/github/downloads/needsleeps/need-reels/total?color=00b8d4)](https://github.com/needsleeps/need-reels/releases)
[![Build](https://img.shields.io/github/actions/workflow/status/needsleeps/need-reels/release.yml?label=build)](https://github.com/needsleeps/need-reels/actions/workflows/release.yml)
[![License: MIT](https://img.shields.io/github/license/needsleeps/need-reels?color=2a2d34)](../LICENSE)
![Platforms](https://img.shields.io/badge/platform-Windows%20%7C%20macOS%20%7C%20Linux-2a2d34)

<!-- LANGS:START -->
[English](../README.md) ·
[ไทย](README.th.md) ·
**日本語** ·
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
[Čeština](README.cs.md) ·
[Română](README.ro.md) ·
[Magyar](README.hu.md) ·
[Ελληνικά](README.el.md) ·
[Türkçe](README.tr.md) ·
[العربية](README.ar.md) ·
[فارسی](README.fa.md) ·
[עברית](README.he.md)
<!-- LANGS:END -->

### [⬇ 最新版をダウンロード](https://github.com/needsleeps/need-reels/releases/latest)

</div>

| 縦長フィードとピン留めしたショートカット | 設定 |
| --- | --- |
| ![縦長ウィンドウにショート動画のフィードを表示した Need Reels](images/main.jpg) | ![Need Reels の設定ダイアログ](images/settings.jpg) |

## 目次

- [Need Reels を選ぶ理由](#need-reels-を選ぶ理由)
- [ダウンロード](#ダウンロード)
- [クイックスタート](#クイックスタート)
- [ジェスチャー](#ジェスチャー)
- [機能](#機能)
- [対応サイト](#対応サイト)
- [カスタマイズ](#カスタマイズ)
- [よくある質問](#よくある質問)
- [ソースからのビルドと開発への参加](#ソースからのビルドと開発への参加)

## Need Reels を選ぶ理由

- **小さなウィンドウひとつで 5 つのサイト。** TikTok、YouTube Shorts、Facebook Reels、Instagram
  Reels、Douyin をワンクリックで切り替えられます。設定は全サイト共通です。
- **作業やゲームの横に置いて使えます。** 縦長（スマホ風）レイアウト、常に最前面、
  不透明度の調整、マウス操作がウィンドウを通り抜けるクリック透過に対応しています。
- **動画だけを表示。** サイトのメニュー、サイドバー、スクロールバーは隠れます。
  動画とコメントがウィンドウいっぱいに広がります。
- **小さくて軽い。** ダウンロードは数メガバイトです。ブラウザを丸ごと同梱せず、
  OS に入っている WebView を使います。
- **自分好みに変えられます。** 独自の CSS と JavaScript、変更できるショートカットキー、MIT ライセンス。

## ダウンロード

お使いの OS 用のファイルを
[最新リリース](https://github.com/needsleeps/need-reels/releases/latest)から入手してください。

| OS | ファイル |
| --- | --- |
| Windows 10/11 (64-bit) | `Need.Reels_x.y.z_x64-setup.exe`（または `.msi`） |
| macOS, Apple Silicon | `Need.Reels_x.y.z_aarch64.dmg` |
| macOS, Intel | `Need.Reels_x.y.z_x64.dmg` |
| Linux (64-bit) | `.AppImage`、`.deb` または `.rpm` |

- **Windows** は、このアプリの開発とテストに使っている OS です。WebView2 ランタイムが必要ですが、
  Windows 11 には最初から入っています。ない場合はインストーラーがダウンロードします。
- **macOS と Linux** のパッケージは自動でビルドされていますが、メンテナーはまだ実機で
  動かしていません。動いた点、動かなかった点を
  [報告](https://github.com/needsleeps/need-reels/issues)してください。
- **Linux** で動画を再生するには、H.264/AAC 用の GStreamer コーデックが必要です（Debian/Ubuntu なら
  `gstreamer1.0-libav` と `gstreamer1.0-plugins-good` など）。
- パッケージにはコード署名がありません。Windows SmartScreen が確認を求めることがあります。
  macOS で「壊れている」と表示されたら、`xattr -cr "/Applications/Need Reels.app"` を
  一度実行してください。
- アップデートはアプリ内でダウンロードされ、プロジェクトの署名鍵で検証されます。
- バージョン 0.1.0 では TikTok と Douyin の動画を再生できません。0.1.1 以降を使ってください。

## クイックスタート

1. Need Reels をインストールして起動します。
2. 見たいサイトにログインします。Douyin と YouTube Shorts はアカウントなしでも再生できます。
   アプリは専用のブラウザプロファイルを使い、普段のブラウザとは分かれています。
3. 丸いフローティングボタンをクリックすると、コントロールが開きます。ドラッグで移動できます。
4. **設定**（スライダーのアイコン）を開くと、サイトの切り替え、言語の変更、機能のオン・オフができます。
   フローティングボタンの横に並ぶ**ショートカットボタン**も、ここで 8 個までピン留めできます。
5. 動画の上で上下にドラッグすると、次の動画や前の動画に移ります。ダブルクリックで「いいね」します。

## ジェスチャー

マウス（クリックしてドラッグ）でもタッチでも操作できます。

| ジェスチャー | 動作 |
| --- | --- |
| 上 / 下にドラッグ | 次 / 前の動画 |
| 中央 → 左 | サイトのメニューを隠す |
| 左端 → 中央 | サイトのメニューを表示する |
| 中央 → 右 | 投稿者のプロフィールをオーバーレイで開く |
| 右端 → 中央 | コメントを開く |
| プロフィールのオーバーレイ内で左にスワイプ | オーバーレイを閉じる |
| 動画をダブルクリック | いいね（取り消しはしません） |

## 機能

**視聴**

- ひとつのアプリで 5 つのサイト。コントロール、設定ダイアログ、トレイから切り替えられます。
- 横長または縦長（スマホ風）レイアウト。それぞれのウィンドウサイズを別々に記憶します。
- プレーヤーとコメントがウィンドウいっぱいに表示されます。幅の狭いウィンドウでは、コメントは
  プレーヤーを押しつぶさず、動画の上に重なるボトムシートとして開きます。
- 単色のグレーの帯の代わりに、再生中の動画から作ったぼかし背景を表示します。
- 次の動画を自動再生。
- TikTok のスポンサー動画をスキップ（初期設定でオン。設定でオフにできます）。
- プロフィールはオーバーレイウィンドウで開くので、フィードの位置はそのまま残ります。
- ウィンドウをトレイに隠すと、動画は一時停止します。

**ウィンドウ**

- 常に最前面、タイトルバーを隠す、不透明度の調整（Windows）、クリック透過。
- タイトルバーなしでもウィンドウを動かせます。上端 22 px の帯か、フローティング
  コントロールのハンドルをドラッグします。`Alt` を押しながらなら、どこでもドラッグできます。
- グローバルショートカットキー：`Ctrl+Alt+Shift+X` でクリック透過、`Ctrl+Alt+Shift+H` で表示/非表示
  （どちらも変更できます）。
- トレイメニューから、すべてのスイッチ、ページ移動、アップデートの確認が使えます。

**インターフェース**

- 丸いフローティングコントロールは好きな場所に置けます。位置は記憶されます。
- フローティングボタンの横に、ショートカットボタンを 8 個までピン留めできます。縦並びと横並びを選べます。
- 設定ダイアログは **30 言語**に対応。システムの言語に合わせることも、自分で選ぶこともできます。
  アラビア語、ペルシア語、ヘブライ語では右から左のレイアウトになります。
- スクロールバーは隠れますが、ページは普通にスクロールできます。
- Facebook の「おやすみモード」：通知音をミュートし、チャットのタブとポップアップを
  隠します。動画の音はそのまま聞こえます。

**オープンで安全**

- GitHub Releases から、署名付きの自動アップデートを受け取ります。
- 動画サイトがアプリ内で呼び出せるのは、検証済みのコマンド 1 つだけです。
  ファイルやアップデーターなど、ほかのものには手が届きません。
- このプロジェクトのアカウントは不要です。アクセス解析はなく、アプリが広告を追加することもありません。

<details>
<summary><b>表示言語（30）</b></summary>

English, ไทย, 日本語, 简体中文, 繁體中文, 한국어, Tiếng Việt, Bahasa Indonesia, Bahasa Melayu,
Filipino, हिन्दी, বাংলা, Español, Português, Français, Italiano, Deutsch, Nederlands,
Svenska, Русский, Українська, Polski, Čeština, Română, Magyar, Ελληνικά, Türkçe, العربية,
فارسی, עברית.

翻訳の多くは機械翻訳を利用したもので、ネイティブスピーカーの確認を受けていません。
修正は歓迎します。ファイルは `src-tauri/inject/locales/` にあります。

</details>

## 対応サイト

| サイト | 視聴にアカウントが必要か | 状況 |
| --- | --- | --- |
| TikTok | あったほうがよい | Windows でテスト済み |
| YouTube Shorts | 不要 | Windows でテスト済み |
| Douyin (抖音) | 不要 | Windows でテスト済み（ログアウト状態） |
| Facebook Reels | 必要 | 対応。現在のバージョンでは再テストしていません |
| Instagram Reels | 必要 | 実験的。アカウントでの確認はまだです |

いいね、コメント、フォローには、必ずそのサイトへのログインが必要です。

## カスタマイズ

トレイ → *Open settings folder* で設定フォルダーが開きます。

| ファイル | 用途 |
| --- | --- |
| `settings.json` | すべての設定項目。ショートカットキー、サイズ、`ambient_fps`、サイトごとの開始ページ（`start_urls`）、Windows 用の追加 WebView2 スイッチ（`webview_args`）も含みます |
| `user.css` | 自分用の CSS。対応しているすべてのサイトに適用されます |
| `user.js` | 自分用の JavaScript。対応しているすべてのサイトで実行されます |

これらのファイルを編集したら、アプリを再起動してください。`user.css` の例：

```css
:root { --nr-sheet-height: 75vh; }                         /* height of the comment bottom sheet */
#nr-bar button { background: rgba(254, 44, 85, .85); }     /* recolour the floating controls */
```

## よくある質問

**これは公式アプリですか？**
いいえ。Need Reels は独立したオープンソースプロジェクトです。TikTok/Douyin/ByteDance、
Google/YouTube、Meta/Facebook/Instagram とは提携しておらず、承認や支援も受けていません。
これらのウェブサイトを表示し、その上にローカルの操作ボタンを追加しているだけです。
各サイトの利用には、そのサイトの利用規約がそのまま適用されます。

**動画のダウンロードや広告の削除はできますか？**
動画のダウンロードはしません。TikTok ではスポンサー動画をスキップできます。初期設定でオンになっており、設定でオフにできます。
それ以外は、ウェブサイトをそのまま表示します。

**パスワードは安全ですか？**
ログインは、アプリ内に表示された本物のウェブサイトで行います。Need Reels はパスワードを
読み取らず、保存もしません。セッションは、お使いのパソコンにあるアプリ専用のブラウザプロファイルに残ります。

**Google や Facebook でのログインが拒否されます。どうすればいいですか？**
一部のサイトは、埋め込みブラウザではこれらのボタンを受け付けません。QR コードか、
電話番号 / メールアドレスでログインしてください。

**Windows の音量ミキサーに「Microsoft Edge WebView2」と表示されるのはなぜですか？**
アプリはシステムの WebView で動画を再生するため、Windows がその名前で音声を表示します。
アプリ側から名前を変えることはできません。

**Linux で動画が再生されません。**
GStreamer の H.264/AAC コーデックをインストールしてください（[ダウンロード](#ダウンロード)を参照）。

**ジェスチャーや背景が動かなくなりました。**
各サイトへの対応は、現在のページ構造に合わせて作られています。サイトのデザインが変わると、
アプリが更新されるまで一部の機能が動かなくなることがあります。そのときは
[Issue を作成](https://github.com/needsleeps/need-reels/issues)してください。

## ソースからのビルドと開発への参加

ビルド手順、コードの構成、リリースの手順は
[英語版 README](../README.md#build-from-source) にあります。

- 問題を見つけたら、[Issue を作成](https://github.com/needsleeps/need-reels/issues)して、
  どのサイト、どの OS、どのバージョンのアプリかを書いてください。
- 翻訳を直したいときは、`src-tauri/inject/locales/` にある自分の言語のファイルを編集してください。
- Need Reels が役に立ったら、GitHub で ⭐ を付けてもらえると、ほかの人が見つけやすくなります。

## ライセンス

[MIT](../LICENSE)
