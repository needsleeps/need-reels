<div align="center">

<img src="../src-tauri/icons/128x128.png" width="96" height="96" alt="Need Reels 아이콘">

# Need Reels

**TikTok, YouTube Shorts, Facebook Reels, Instagram Reels, Douyin을 보는 가벼운 데스크톱 앱.**

짧은 영상을 전용 작은 창에서 볼 수 있습니다. 스와이프 제스처, 항상 위에 표시,
클릭 통과를 지원하고 인터페이스 언어는 30개입니다. 무료 오픈 소스이며 Windows, macOS, Linux에서 쓸 수 있습니다.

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
**한국어** ·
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

### [⬇ 최신 버전 다운로드](https://github.com/needsleeps/need-reels/releases/latest)

</div>

| 세로 피드와 고정한 바로가기 버튼 | 설정 |
| --- | --- |
| ![세로 창에 짧은 영상 피드를 표시한 Need Reels](images/main.jpg) | ![Need Reels 설정 대화 상자](images/settings.jpg) |

## 목차

- [왜 Need Reels인가요](#왜-need-reels인가요)
- [다운로드](#다운로드)
- [빠른 시작](#빠른-시작)
- [제스처](#제스처)
- [기능](#기능)
- [지원 사이트](#지원-사이트)
- [사용자 지정](#사용자-지정)
- [자주 묻는 질문](#자주-묻는-질문)
- [소스에서 빌드하기와 기여](#소스에서-빌드하기와-기여)

## 왜 Need Reels인가요

- **작은 창 하나로 사이트 다섯 곳.** TikTok, YouTube Shorts, Facebook Reels, Instagram
  Reels, Douyin을 클릭 한 번으로 바꿉니다. 설정은 모두 함께 씁니다.
- **작업이나 게임 옆에 두기 좋습니다.** 세로(휴대폰) 레이아웃, 항상 위에 표시,
  불투명도 조절을 지원합니다. 클릭 통과를 켜면 마우스가 창을 그냥 지나갑니다.
- **영상만 보입니다.** 사이트의 메뉴, 사이드바, 스크롤바는 숨겨집니다. 영상과
  댓글이 창을 가득 채웁니다.
- **작고 가볍습니다.** 다운로드 크기는 몇 MB입니다. 브라우저를 통째로 넣지 않고
  시스템에 이미 있는 웹뷰를 씁니다.
- **마음대로 바꿀 수 있습니다.** 나만의 CSS와 JavaScript, 바꿀 수 있는 단축키, MIT 라이선스.

## 다운로드

[최신 릴리스](https://github.com/needsleeps/need-reels/releases/latest)에서
내 시스템에 맞는 파일을 받으세요.

| 시스템 | 파일 |
| --- | --- |
| Windows 10/11 (64-bit) | `Need.Reels_x.y.z_x64-setup.exe` (또는 `.msi`) |
| macOS, Apple Silicon | `Need.Reels_x.y.z_aarch64.dmg` |
| macOS, Intel | `Need.Reels_x.y.z_x64.dmg` |
| Linux (64-bit) | `.AppImage`, `.deb` 또는 `.rpm` |

- **Windows**는 이 앱을 개발하고 테스트하는 시스템입니다. WebView2 런타임이
  필요한데, Windows 11에는 이미 들어 있습니다. 없으면 설치 프로그램이 내려받습니다.
- **macOS와 Linux** 패키지는 자동으로 빌드되지만, 관리자가 아직 직접 실행해 보지
  못했습니다. 되는 것과 안 되는 것을
  [알려 주세요](https://github.com/needsleeps/need-reels/issues).
- **Linux**에서 영상을 재생하려면 H.264/AAC용 GStreamer 코덱이 필요합니다(예: Debian/Ubuntu의
  `gstreamer1.0-libav`와 `gstreamer1.0-plugins-good`).
- 패키지에는 코드 서명이 없습니다. Windows SmartScreen이 확인을 요청할 수 있습니다.
  macOS에서 앱이 손상되었다고 나오면 `xattr -cr "/Applications/Need Reels.app"`을
  한 번 실행하세요.
- 업데이트는 앱 안에서 내려받고, 프로젝트의 서명 키로 검증합니다.
- 버전 0.1.0은 TikTok과 Douyin 영상을 재생하지 못했습니다. 0.1.1 이상을 쓰세요.

## 빠른 시작

1. Need Reels를 설치하고 엽니다.
2. 보고 싶은 사이트에 로그인합니다. Douyin과 YouTube Shorts는 계정 없이도
   재생됩니다. 앱은 내 브라우저와 분리된 자체 브라우저 프로필을 씁니다.
3. 둥근 플로팅 버튼을 클릭하면 컨트롤이 열립니다. 드래그하면 위치를 옮길 수 있습니다.
4. **설정**(슬라이더 아이콘)을 열면 사이트 전환, 언어 변경, 기능 켜기/끄기를 할 수 있습니다.
   플로팅 버튼 옆에 둘 **바로가기 버튼**도 여기서 최대 8개까지 고정합니다.
5. 영상 위에서 위나 아래로 드래그하면 다음 영상이나 이전 영상으로 넘어갑니다. 더블클릭하면 좋아요를 누릅니다.

## 제스처

마우스(클릭 후 드래그)나 터치로 조작합니다.

| 제스처 | 동작 |
| --- | --- |
| 위 / 아래로 드래그 | 다음 / 이전 영상 |
| 가운데 → 왼쪽 | 사이트 메뉴 숨기기 |
| 왼쪽 가장자리 → 가운데 | 사이트 메뉴 보이기 |
| 가운데 → 오른쪽 | 크리에이터 프로필을 오버레이로 열기 |
| 오른쪽 가장자리 → 가운데 | 댓글 열기 |
| 프로필 오버레이 안에서 왼쪽으로 스와이프 | 오버레이 닫기 |
| 영상 더블클릭 | 좋아요 (좋아요 취소는 하지 않음) |

## 기능

**시청**

- 앱 하나에 사이트 다섯 곳. 컨트롤, 설정 대화 상자, 트레이에서 전환합니다.
- 가로 또는 세로(휴대폰) 레이아웃. 각각 창 크기를 따로 기억합니다.
- 플레이어와 댓글이 창을 가득 채웁니다. 창이 좁으면 댓글이 플레이어를 밀어내지 않고
  영상 위에 하단 시트로 열립니다.
- 밋밋한 회색 띠 대신, 재생 중인 영상에서 만든 흐린 배경을 보여 줍니다.
- 다음 영상 자동 재생.
- TikTok에서 스폰서 영상 건너뛰기(기본으로 켜져 있으며 설정에서 끌 수 있음).
- 프로필은 오버레이 창으로 열리므로 피드 위치가 그대로 유지됩니다.
- 창을 트레이로 숨기면 영상이 일시 정지됩니다.

**창**

- 항상 위에 표시, 제목 표시줄 숨기기, 불투명도 조절(Windows), 클릭 통과.
- 제목 표시줄이 없어도 창을 옮길 수 있습니다. 위쪽 22 px 영역이나 플로팅
  컨트롤의 핸들을 드래그하거나, `Alt`를 누른 채 아무 곳이나 드래그하세요.
- 전역 단축키: `Ctrl+Alt+Shift+X` 클릭 통과, `Ctrl+Alt+Shift+H` 표시/숨기기(둘 다
  바꿀 수 있음).
- 트레이 메뉴에서 모든 스위치, 탐색, 업데이트 확인을 쓸 수 있습니다.

**인터페이스**

- 둥근 플로팅 컨트롤은 원하는 곳에 둘 수 있고, 위치를 기억합니다.
- 플로팅 버튼 옆에 바로가기 버튼을 최대 8개까지 고정합니다. 세로나 가로로 배치할 수 있습니다.
- 설정 대화 상자는 **30개 언어**를 지원합니다. 시스템 언어를 따르거나 직접 고를 수 있습니다.
  아랍어, 페르시아어, 히브리어는 오른쪽에서 왼쪽으로 배치됩니다.
- 스크롤바는 숨겨지지만 페이지는 평소처럼 스크롤됩니다.
- Facebook "방해 금지": 알림 소리를 끄고 채팅 탭과 팝업을 숨깁니다.
  영상 소리는 그대로 들립니다.

**공개되어 있고 안전합니다**

- GitHub Releases에서 서명된 자동 업데이트를 받습니다.
- 영상 사이트는 앱에서 검증된 명령 딱 하나만 호출할 수 있습니다. 내 파일이나
  업데이터, 그 밖의 어떤 것에도 접근할 수 없습니다.
- 이 프로젝트의 계정이 필요 없습니다. 사용 통계 수집이 없고, 앱이 광고를 추가하지도 않습니다.

<details>
<summary><b>인터페이스 언어 (30)</b></summary>

English, ไทย, 日本語, 简体中文, 繁體中文, 한국어, Tiếng Việt, Bahasa Indonesia, Bahasa Melayu,
Filipino, हिन्दी, বাংলা, Español, Português, Français, Italiano, Deutsch, Nederlands,
Svenska, Русский, Українська, Polski, Čeština, Română, Magyar, Ελληνικά, Türkçe, العربية,
فارسی, עברית.

번역은 대부분 기계 번역의 도움을 받았고, 원어민 검수를 거치지 않았습니다.
수정 제안을 환영합니다. 파일은 `src-tauri/inject/locales/`에 있습니다.

</details>

## 지원 사이트

| 사이트 | 시청에 계정 필요 여부 | 상태 |
| --- | --- | --- |
| TikTok | 권장 | Windows에서 테스트됨 |
| YouTube Shorts | 필요 없음 | Windows에서 테스트됨 |
| Douyin (抖音) | 필요 없음 | Windows에서 테스트됨(로그아웃 상태) |
| Facebook Reels | 필요 | 지원. 현재 버전에서는 다시 테스트하지 않음 |
| Instagram Reels | 필요 | 실험적. 아직 계정으로 확인하지 못함 |

좋아요, 댓글, 팔로우는 항상 해당 사이트에 로그인해야 쓸 수 있습니다.

## 사용자 지정

트레이 → *Open settings folder*를 누르면 설정 폴더가 열립니다.

| 파일 | 용도 |
| --- | --- |
| `settings.json` | 모든 옵션. 단축키, 크기, `ambient_fps`, 사이트별 시작 페이지(`start_urls`), Windows용 추가 WebView2 스위치(`webview_args`)도 여기에 있습니다 |
| `user.css` | 나만의 CSS. 지원하는 모든 사이트에 적용됩니다 |
| `user.js` | 나만의 JavaScript. 지원하는 모든 사이트에서 실행됩니다 |

이 파일들을 고친 뒤에는 앱을 다시 시작하세요. `user.css` 예시:

```css
:root { --nr-sheet-height: 75vh; }                         /* height of the comment bottom sheet */
#nr-bar button { background: rgba(254, 44, 85, .85); }     /* recolour the floating controls */
```

## 자주 묻는 질문

**공식 앱인가요?**
아닙니다. Need Reels는 독립적인 오픈 소스 프로젝트입니다. TikTok/Douyin/ByteDance,
Google/YouTube, Meta/Facebook/Instagram과 제휴하지 않았고, 승인이나 후원도 받지 않았습니다.
해당 웹사이트를 보여 주고 그 위에 로컬 컨트롤을 더할 뿐입니다. 각 사이트를 이용할 때는
그 사이트의 약관이 그대로 적용됩니다.

**영상을 다운로드하거나 광고를 없애 주나요?**
영상을 다운로드하지 않습니다. TikTok에서는 스폰서 영상을 건너뛸 수 있습니다. 이 기능은 기본으로 켜져 있으며 설정에서 끌 수 있습니다.
그 밖의 내용은 웹사이트를 있는 그대로 보여 줍니다.

**비밀번호는 안전한가요?**
로그인은 앱 안에 열린 실제 웹사이트에서 합니다. Need Reels는 비밀번호를 읽거나
저장하지 않습니다. 세션은 내 컴퓨터에 있는 앱 전용 브라우저 프로필에만 남습니다.

**Google이나 Facebook으로 로그인하면 거부됩니다. 어떻게 하나요?**
일부 사이트는 내장 브라우저에서 이 버튼들을 받아 주지 않습니다. QR 코드나
전화번호 / 이메일로 로그인하세요.

**Windows 볼륨 믹서에 왜 "Microsoft Edge WebView2"라고 나오나요?**
앱이 시스템 웹뷰로 영상을 재생하기 때문에 Windows가 소리에 그 이름을 붙입니다.
앱에서는 이름을 바꿀 수 없습니다.

**Linux에서 영상이 재생되지 않습니다.**
GStreamer H.264/AAC 코덱을 설치하세요([다운로드](#다운로드) 참고).

**제스처나 배경이 작동하지 않게 되었습니다.**
각 사이트는 현재 페이지 구조에 맞춰 지원됩니다. 사이트가 개편되면
앱이 업데이트될 때까지 일부 기능이 작동하지 않을 수 있습니다. 그럴 때는
[이슈를 등록해 주세요](https://github.com/needsleeps/need-reels/issues).

## 소스에서 빌드하기와 기여

빌드 방법, 코드 구조, 릴리스 절차는
[영문 README](../README.md#build-from-source)에 있습니다.

- 문제를 발견했나요? [이슈를 등록하고](https://github.com/needsleeps/need-reels/issues)
  어떤 사이트, 어떤 시스템, 어떤 앱 버전인지 적어 주세요.
- 번역을 고치고 싶나요? `src-tauri/inject/locales/`에서 해당 언어 파일을 수정하세요.
- Need Reels가 도움이 되었다면 GitHub에서 ⭐를 눌러 주세요. 다른 사람들이 찾는 데 도움이 됩니다.

## 라이선스

[MIT](../LICENSE)
