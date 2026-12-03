<div align="center">

<img src="../src-tauri/icons/128x128.png" width="96" height="96" alt="Biểu tượng Need Reels">

# Need Reels

**Ứng dụng máy tính gọn nhẹ để xem TikTok, YouTube Shorts, Facebook Reels, Instagram Reels và Douyin.**

Xem video ngắn trong một cửa sổ nhỏ riêng, có cử chỉ vuốt, luôn ở trên cùng,
nhấp xuyên qua và 30 ngôn ngữ giao diện. Miễn phí, mã nguồn mở, chạy trên Windows, macOS và Linux.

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
**Tiếng Việt** ·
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

### [⬇ Tải phiên bản mới nhất](https://github.com/needsleeps/need-reels/releases/latest)

</div>

| Bảng tin dọc với các nút nhanh đã ghim | Cài đặt |
| --- | --- |
| ![Need Reels hiển thị bảng tin video ngắn trong cửa sổ dọc](images/main.jpg) | ![Hộp thoại cài đặt của Need Reels](images/settings.jpg) |

## Mục lục

- [Vì sao chọn Need Reels](#vì-sao-chọn-need-reels)
- [Tải về](#tải-về)
- [Bắt đầu nhanh](#bắt-đầu-nhanh)
- [Cử chỉ](#cử-chỉ)
- [Tính năng](#tính-năng)
- [Trang được hỗ trợ](#trang-được-hỗ-trợ)
- [Tùy chỉnh](#tùy-chỉnh)
- [Câu hỏi thường gặp](#câu-hỏi-thường-gặp)
- [Tự build từ mã nguồn và đóng góp](#tự-build-từ-mã-nguồn-và-đóng-góp)

## Vì sao chọn Need Reels

- **Một cửa sổ nhỏ cho năm trang.** TikTok, YouTube Shorts, Facebook Reels, Instagram
  Reels và Douyin, chuyển qua lại bằng một cú nhấp và dùng chung một bộ cài đặt.
- **Làm ra để đặt cạnh công việc hoặc game.** Bố cục dọc (điện thoại), luôn ở trên cùng,
  chỉnh được độ mờ đục và có nhấp xuyên qua để chuột đi xuyên qua cửa sổ.
- **Chỉ còn video.** Menu, thanh bên và thanh cuộn của trang được ẩn đi. Clip và
  bình luận phủ kín cửa sổ.
- **Nhỏ và nhẹ.** File tải về chỉ vài megabyte. Ứng dụng dùng webview có sẵn
  trong hệ điều hành, không kèm theo cả một trình duyệt.
- **Sửa theo ý bạn.** Thêm CSS và JavaScript của riêng bạn, đổi được phím tắt, giấy phép MIT.

## Tải về

Tải file phù hợp với hệ điều hành của bạn tại
[bản phát hành mới nhất](https://github.com/needsleeps/need-reels/releases/latest):

| Hệ điều hành | File |
| --- | --- |
| Windows 10/11 (64-bit) | `Need.Reels_x.y.z_x64-setup.exe` (hoặc `.msi`) |
| macOS, Apple Silicon | `Need.Reels_x.y.z_aarch64.dmg` |
| macOS, Intel | `Need.Reels_x.y.z_x64.dmg` |
| Linux (64-bit) | `.AppImage`, `.deb` hoặc `.rpm` |

- **Windows** là hệ điều hành dùng để phát triển và kiểm thử ứng dụng. Ứng dụng cần WebView2
  runtime, Windows 11 đã có sẵn. Nếu máy chưa có, trình cài đặt sẽ tự tải về.
- Các gói cho **macOS và Linux** được build tự động nhưng người bảo trì chưa chạy
  thử. Hãy [báo lại](https://github.com/needsleeps/need-reels/issues) cái gì
  chạy được và cái gì không.
- **Linux** cần các codec GStreamer cho H.264/AAC để phát clip (ví dụ
  `gstreamer1.0-libav` và `gstreamer1.0-plugins-good` trên Debian/Ubuntu).
- Các gói chưa được ký số. Windows SmartScreen có thể hỏi xác nhận. Trên
  macOS, nếu máy báo ứng dụng bị hỏng, hãy chạy `xattr -cr "/Applications/Need Reels.app"`
  một lần.
- Bản cập nhật được tải ngay trong ứng dụng và được xác minh bằng khóa ký của dự án.
- Phiên bản 0.1.0 không phát được clip TikTok và Douyin. Hãy dùng 0.1.1 trở lên.

## Bắt đầu nhanh

1. Cài đặt và mở Need Reels.
2. Đăng nhập vào trang bạn muốn xem. Douyin và YouTube Shorts vẫn phát được khi không có
   tài khoản. Ứng dụng có hồ sơ trình duyệt riêng, tách khỏi trình duyệt của bạn.
3. Nhấp vào nút tròn nổi để mở bảng điều khiển. Kéo nút để di chuyển.
4. Mở **Cài đặt** (biểu tượng thanh trượt) để đổi trang, đổi ngôn ngữ, bật tắt tính năng và
   chọn tối đa 8 **nút nhanh** được ghim cạnh nút nổi.
5. Kéo lên hoặc xuống trên clip để sang clip tiếp theo hoặc clip trước. Nhấp đúp để thích.

## Cử chỉ

Dùng chuột (nhấp và kéo) hoặc chạm.

| Cử chỉ | Tác dụng |
| --- | --- |
| Kéo lên / xuống | Clip tiếp theo / clip trước |
| Giữa → trái | Ẩn menu của trang |
| Mép trái → giữa | Hiện menu của trang |
| Giữa → phải | Mở trang cá nhân của người đăng trong lớp phủ |
| Mép phải → giữa | Mở bình luận |
| Vuốt sang trái trong lớp phủ trang cá nhân | Đóng lớp phủ |
| Nhấp đúp vào clip | Thích (không bao giờ bỏ thích) |

## Tính năng

**Xem video**

- Năm trang trong một ứng dụng, chuyển từ bảng điều khiển, hộp thoại cài đặt hoặc khay hệ thống.
- Bố cục ngang hoặc dọc (điện thoại). Mỗi bố cục nhớ kích thước cửa sổ riêng.
- Trình phát và bình luận phủ kín cửa sổ. Khi cửa sổ hẹp, bình luận mở thành một tấm
  trượt lên từ đáy, đè lên clip chứ không bóp nhỏ trình phát.
- Nền mờ lấy từ clip đang phát, thay cho các dải xám đơn điệu.
- Tự phát clip tiếp theo.
- Bỏ qua clip được tài trợ trên TikTok (bật sẵn theo mặc định; có thể tắt trong Cài đặt).
- Trang cá nhân mở trong cửa sổ lớp phủ nên bảng tin giữ nguyên vị trí.
- Clip tạm dừng khi cửa sổ được ẩn xuống khay hệ thống.

**Cửa sổ**

- Luôn ở trên cùng, ẩn thanh tiêu đề, chỉnh độ mờ đục (Windows) và nhấp xuyên qua.
- Di chuyển cửa sổ khi không có thanh tiêu đề: kéo dải 22 px trên cùng, kéo tay nắm trên bảng
  điều khiển nổi, hoặc giữ `Alt` rồi kéo ở bất kỳ đâu.
- Phím tắt toàn cục: `Ctrl+Alt+Shift+X` nhấp xuyên qua, `Ctrl+Alt+Shift+H` hiện/ẩn (đều
  đổi được).
- Menu khay hệ thống có mọi công tắc, điều hướng và kiểm tra cập nhật.

**Giao diện**

- Bảng điều khiển tròn nổi, đặt ở đâu cũng được. Vị trí được ghi nhớ.
- Ghim tối đa 8 nút nhanh cạnh nút nổi, xếp theo cột hoặc theo hàng.
- Hộp thoại cài đặt có **30 ngôn ngữ**, theo ngôn ngữ hệ thống hoặc do bạn chọn,
  có bố cục từ phải sang trái cho tiếng Ả Rập, tiếng Ba Tư và tiếng Do Thái.
- Ẩn thanh cuộn, trang vẫn cuộn bình thường.
- "Không làm phiền" cho Facebook: tắt âm thông báo, ẩn các thẻ chat và cửa sổ bật lên,
  vẫn giữ âm thanh của clip.

**Mở và an toàn**

- Tự động cập nhật có chữ ký từ GitHub Releases.
- Các trang video chỉ gọi được đúng một lệnh đã qua kiểm tra trong ứng dụng. Chúng không
  chạm được vào file của bạn, trình cập nhật hay bất cứ thứ gì khác.
- Không cần tài khoản với dự án này, không thu thập số liệu, ứng dụng không chèn thêm quảng cáo.

<details>
<summary><b>Ngôn ngữ giao diện (30)</b></summary>

English, ไทย, 日本語, 简体中文, 繁體中文, 한국어, Tiếng Việt, Bahasa Indonesia, Bahasa Melayu,
Filipino, हिन्दी, বাংলা, Español, Português, Français, Italiano, Deutsch, Nederlands,
Svenska, Русский, Українська, Polski, Čeština, Română, Magyar, Ελληνικά, Türkçe, العربية,
فارسی, עברית.

Phần lớn bản dịch có dùng máy hỗ trợ và chưa được người bản ngữ xem lại.
Rất mong nhận được góp ý sửa lỗi: các file nằm trong `src-tauri/inject/locales/`.

</details>

## Trang được hỗ trợ

| Trang | Cần tài khoản để xem | Trạng thái |
| --- | --- | --- |
| TikTok | Nên có | Đã kiểm thử trên Windows |
| YouTube Shorts | Không | Đã kiểm thử trên Windows |
| Douyin (抖音) | Không | Đã kiểm thử trên Windows, khi chưa đăng nhập |
| Facebook Reels | Có | Có hỗ trợ; chưa kiểm thử lại trên phiên bản hiện tại |
| Instagram Reels | Có | Thử nghiệm; chưa kiểm tra bằng tài khoản thật |

Thích, bình luận và theo dõi luôn cần bạn đăng nhập trên trang đó.

## Tùy chỉnh

Khay hệ thống → *Open settings folder* sẽ mở thư mục cấu hình:

| File | Mục đích |
| --- | --- |
| `settings.json` | Mọi tùy chọn, gồm phím tắt, kích thước, `ambient_fps`, trang bắt đầu của từng trang (`start_urls`) và các tham số WebView2 bổ sung trên Windows (`webview_args`) |
| `user.css` | CSS của riêng bạn, áp dụng cho mọi trang được hỗ trợ |
| `user.js` | JavaScript của riêng bạn, chạy trên mọi trang được hỗ trợ |

Khởi động lại ứng dụng sau khi sửa các file này. Ví dụ `user.css`:

```css
:root { --nr-sheet-height: 75vh; }                         /* height of the comment bottom sheet */
#nr-bar button { background: rgba(254, 44, 85, .85); }     /* recolour the floating controls */
```

## Câu hỏi thường gặp

**Đây có phải ứng dụng chính thức không?**
Không. Need Reels là một dự án mã nguồn mở độc lập. Dự án không liên kết, không được chứng nhận
và không được tài trợ bởi TikTok/Douyin/ByteDance, Google/YouTube hay Meta/Facebook/Instagram.
Ứng dụng chỉ hiển thị các trang web đó và thêm các nút điều khiển cục bộ lên trên. Khi dùng
mỗi trang, bạn vẫn phải tuân theo điều khoản của trang đó.

**Ứng dụng có tải video hay chặn quảng cáo không?**
Ứng dụng không tải video. Trên TikTok, ứng dụng có thể bỏ qua clip được tài trợ: tính năng này bật sẵn
theo mặc định và có thể tắt trong Cài đặt. Mọi thứ khác trên các trang web được hiển thị như vốn có.

**Mật khẩu của tôi có an toàn không?**
Bạn đăng nhập trên chính trang web thật, mở bên trong ứng dụng. Need Reels không đọc và không lưu
mật khẩu. Phiên đăng nhập nằm trong hồ sơ trình duyệt riêng của ứng dụng trên máy bạn.

**Đăng nhập bằng Google hoặc Facebook bị từ chối. Tôi phải làm gì?**
Một số trang không cho dùng các nút này trong trình duyệt nhúng. Hãy đăng nhập bằng mã QR hoặc
số điện thoại / e-mail.

**Vì sao bộ trộn âm lượng của Windows hiện "Microsoft Edge WebView2"?**
Ứng dụng phát video qua webview của hệ điều hành, nên Windows đặt tên âm thanh theo nó.
Không đổi tên này từ ứng dụng được.

**Clip không phát trên Linux.**
Hãy cài các codec H.264/AAC của GStreamer (xem [Tải về](#tải-về)).

**Một cử chỉ hoặc nền mờ không còn hoạt động.**
Ứng dụng hỗ trợ mỗi trang dựa trên cấu trúc trang hiện tại. Khi một trang đổi giao diện,
một tính năng có thể hỏng cho đến khi ứng dụng được cập nhật. Hãy
[mở issue](https://github.com/needsleeps/need-reels/issues).

## Tự build từ mã nguồn và đóng góp

Hướng dẫn build, cấu trúc mã và quy trình phát hành nằm trong
[README tiếng Anh](../README.md#build-from-source).

- Gặp lỗi? [Mở issue](https://github.com/needsleeps/need-reels/issues) và
  cho biết trang nào, hệ điều hành nào và phiên bản ứng dụng nào.
- Muốn sửa bản dịch? Sửa file ngôn ngữ của bạn trong `src-tauri/inject/locales/`.
- Nếu Need Reels có ích với bạn, một ⭐ trên GitHub sẽ giúp người khác tìm thấy dự án.

## Giấy phép

[MIT](../LICENSE)
