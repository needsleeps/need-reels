<div align="center">

<img src="../src-tauri/icons/128x128.png" width="96" height="96" alt="Need Reels simgesi">

# Need Reels

**TikTok, YouTube Shorts, Facebook Reels, Instagram Reels ve Douyin için hafif bir masaüstü uygulaması.**

Kısa videoları kendi küçük penceresinde izleyin: kaydırma hareketleri, her zaman üstte,
tıklama geçirme ve 30 arayüz dili. Ücretsiz ve açık kaynak; Windows, macOS ve Linux için.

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
**Türkçe** ·
[العربية](README.ar.md) ·
[فارسی](README.fa.md) ·
[עברית](README.he.md)
<!-- LANGS:END -->

### [⬇ Son sürümü indirin](https://github.com/needsleeps/need-reels/releases/latest)

</div>

| Sabitlenmiş kısayol düğmeleriyle dikey akış | Ayarlar |
| --- | --- |
| ![Dikey pencerede kısa video akışını gösteren Need Reels](images/main.jpg) | ![Need Reels ayarlar penceresi](images/settings.jpg) |

## İçindekiler

- [Neden Need Reels](#neden-need-reels)
- [Uygulamayı indirin](#uygulamayı-indirin)
- [Hızlı başlangıç](#hızlı-başlangıç)
- [Hareketler](#hareketler)
- [Özellikler](#özellikler)
- [Desteklenen siteler](#desteklenen-siteler)
- [Özelleştirme](#özelleştirme)
- [Sık sorulan sorular](#sık-sorulan-sorular)
- [Kaynaktan derleme ve katkıda bulunma](#kaynaktan-derleme-ve-katkıda-bulunma)

## Neden Need Reels

- **Beş site için tek küçük pencere.** TikTok, YouTube Shorts, Facebook Reels, Instagram
  Reels ve Douyin. Tek tıklamayla geçiş yapılır ve hepsi aynı ayarları kullanır.
- **İşinizin veya oyununuzun yanında durmak için yapıldı.** Dikey (telefon) düzen, her zaman
  üstte, ayarlanabilir opaklık ve fare tıklamalarının pencereden geçmesini sağlayan tıklama geçirme.
- **Yalnızca video.** Sitenin menüleri, kenar çubukları ve kaydırma çubukları gizlenir. Klip ve
  yorumları pencereyi kenardan kenara doldurur.
- **Küçük ve hafif.** İndirme boyutu birkaç megabayttır. Koca bir tarayıcıyı yanında getirmez,
  sisteminizde zaten bulunan webview'i kullanır.
- **Dilediğiniz gibi değiştirin.** Kendi CSS ve JavaScript'iniz, ayarlanabilir kısayollar, MIT lisansı.

## Uygulamayı indirin

Sisteminize uygun dosyayı
[son sürüm](https://github.com/needsleeps/need-reels/releases/latest) sayfasından alın:

| Sistem | Dosya |
| --- | --- |
| Windows 10/11 (64 bit) | `Need.Reels_x.y.z_x64-setup.exe` (veya `.msi`) |
| macOS, Apple Silicon | `Need.Reels_x.y.z_aarch64.dmg` |
| macOS, Intel | `Need.Reels_x.y.z_x64.dmg` |
| Linux (64 bit) | `.AppImage`, `.deb` veya `.rpm` |

- Uygulama **Windows** üzerinde geliştiriliyor ve test ediliyor. WebView2 çalışma zamanına
  ihtiyaç duyar; Windows 11'de bu zaten vardır. Eksikse yükleyici onu indirir.
- **macOS ve Linux** paketleri otomatik olarak derleniyor, ancak proje sorumlusu bunları henüz
  çalıştırmadı. Lütfen neyin çalışıp neyin çalışmadığını
  [bildirin](https://github.com/needsleeps/need-reels/issues).
- **Linux**'ta kliplerin oynatılması için H.264/AAC GStreamer kodekleri gerekir (örneğin
  Debian/Ubuntu'da `gstreamer1.0-libav` ve `gstreamer1.0-plugins-good`).
- Paketler kod imzalı değildir. Windows SmartScreen onay isteyebilir. macOS'ta uygulamanın
  hasarlı olduğu bildirilirse bir kez `xattr -cr "/Applications/Need Reels.app"` komutunu
  çalıştırın.
- Güncellemeler uygulamanın içinden indirilir ve projenin imzalama anahtarıyla doğrulanır.
- 0.1.0 sürümü TikTok ve Douyin kliplerini oynatamıyordu. 0.1.1 veya daha yeni bir sürüm kullanın.

## Hızlı başlangıç

1. Need Reels'i kurun ve açın.
2. İzlemek istediğiniz sitede oturum açın. Douyin ve YouTube Shorts hesap olmadan da oynatılır.
   Uygulama, tarayıcınızdan ayrı, kendi tarayıcı profilini kullanır.
3. Denetimleri açmak için yuvarlak kayan düğmeye tıklayın. Taşımak için sürükleyin.
4. **Ayarlar**'ı (kaydırıcı simgesi) açın: site değiştirin, dili değiştirin, özellikleri açıp kapatın
   ve kayan düğmenin yanında duracak en fazla 8 **sabitlenmiş kısayol düğmesi** seçin.
5. Sonraki veya önceki klip için klibin üzerinde yukarı ya da aşağı sürükleyin. Beğenmek için çift tıklayın.

## Hareketler

Fareyi (tıklayıp sürükleyerek) veya dokunmayı kullanın.

| Hareket | Eylem |
| --- | --- |
| Yukarı / aşağı sürükleme | Sonraki / önceki klip |
| Orta → sol | Sitenin menülerini gizler |
| Sol kenar → orta | Sitenin menülerini gösterir |
| Orta → sağ | İçerik üreticisinin profilini bir katmanda açar |
| Sağ kenar → orta | Yorumları açar |
| Profil katmanının içinde sola kaydırma | Katmanı kapatır |
| Klibe çift tıklama | Beğenir (beğeniyi asla geri almaz) |

## Özellikler

**İzleme**

- Tek uygulamada beş site. Denetimlerden, ayarlar penceresinden veya sistem tepsisinden geçiş yapılır.
- Yatay veya dikey (telefon) düzen. Her biri kendi pencere boyutunu hatırlar.
- Oynatıcı ve yorumlar pencereyi doldurur. Dar pencerelerde yorumlar oynatıcıyı sıkıştırmaz,
  klibin üzerinde alttan açılan bir panel olarak görünür.
- Düz gri şeritler yerine, oynatılan klipten üretilen bulanık bir arka plan.
- Sonraki klibi otomatik oynatma.
- TikTok'ta sponsorlu klipleri atlama (varsayılan olarak açık; Ayarlar'dan kapatılabilir).
- Profiller bir katman penceresinde açılır, böylece akıştaki yeriniz aynen korunur.
- Pencere sistem tepsisine gizlendiğinde klipler duraklatılır.

**Pencere**

- Her zaman üstte, gizli başlık çubuğu, ayarlanabilir opaklık (Windows) ve tıklama geçirme.
- Başlık çubuğu olmayan pencereyi taşıma: üstteki 22 px'lik şeridi veya kayan denetimlerdeki
  tutamacı sürükleyin ya da `Alt` tuşunu basılı tutup herhangi bir yerden sürükleyin.
- Genel kısayollar: `Ctrl+Alt+Shift+X` tıklama geçirme, `Ctrl+Alt+Shift+H` göster/gizle
  (ikisi de değiştirilebilir).
- Tüm anahtarları, gezinmeyi ve güncelleme denetimini içeren sistem tepsisi menüsü.

**Arayüz**

- Her yere yerleştirilebilen yuvarlak kayan denetimler. Konumu hatırlanır.
- Kayan düğmenin yanında, sütun veya satır halinde en fazla 8 sabitlenmiş kısayol düğmesi.
- **30 dilde** ayarlar penceresi. Sistem dilini veya sizin seçiminizi izler; Arapça, Farsça ve
  İbranice için sağdan sola düzen sunar.
- Gizli kaydırma çubukları. Sayfalar yine normal şekilde kayar.
- Facebook için "rahatsız etmeyin": bildirim seslerini kapatır, sohbet sekmelerini ve açılır
  pencereleri gizler; klibin sesi açık kalır.

**Açık ve güvenli**

- GitHub Releases üzerinden imzalı otomatik güncellemeler.
- Video siteleri uygulamada yalnızca tek bir doğrulanmış komutu çağırabilir. Dosyalarınıza,
  güncelleyiciye veya başka hiçbir şeye erişemezler.
- Bu proje için hesap yok, analiz yok, uygulamanın eklediği reklam yok.

<details>
<summary><b>Arayüz dilleri (30)</b></summary>

English, ไทย, 日本語, 简体中文, 繁體中文, 한국어, Tiếng Việt, Bahasa Indonesia, Bahasa Melayu,
Filipino, हिन्दी, বাংলা, Español, Português, Français, Italiano, Deutsch, Nederlands,
Svenska, Русский, Українська, Polski, Čeština, Română, Magyar, Ελληνικά, Türkçe, العربية,
فارسی, עברית.

Çevirilerin çoğu makine yardımıyla yapıldı ve ana dili konuşanlar tarafından gözden geçirilmedi.
Düzeltmelere açığız: dosyalar `src-tauri/inject/locales/` klasöründe.

</details>

## Desteklenen siteler

| Site | İzlemek için hesap gerekli mi | Durum |
| --- | --- | --- |
| TikTok | Önerilir | Windows'ta test edildi |
| YouTube Shorts | Hayır | Windows'ta test edildi |
| Douyin (抖音) | Hayır | Windows'ta oturum açmadan test edildi |
| Facebook Reels | Evet | Destekleniyor; güncel sürümde yeniden test edilmedi |
| Instagram Reels | Evet | Deneysel; henüz bir hesapla doğrulanmadı |

Beğenmek, yorum yapmak ve takip etmek için o sitede her zaman oturum açmış olmanız gerekir.

## Özelleştirme

Sistem tepsisi → *Open settings folder* yapılandırma klasörünü açar:

| Dosya | Amaç |
| --- | --- |
| `settings.json` | Tüm seçenekler: kısayollar, boyutlar, `ambient_fps`, her sitenin başlangıç sayfası (`start_urls`) ve Windows'ta ek WebView2 anahtarları (`webview_args`) dahil |
| `user.css` | Kendi CSS'iniz; desteklenen her siteye uygulanır |
| `user.js` | Kendi JavaScript'iniz; desteklenen her sitede çalıştırılır |

Bu dosyaları düzenledikten sonra uygulamayı yeniden başlatın. Örnek `user.css`:

```css
:root { --nr-sheet-height: 75vh; }                         /* alttan açılan yorum panelinin yüksekliği */
#nr-bar button { background: rgba(254, 44, 85, .85); }     /* kayan denetimlerin rengini değiştirir */
```

## Sık sorulan sorular

**Bu resmi bir uygulama mı?**
Hayır. Need Reels bağımsız bir açık kaynak projesidir. TikTok/Douyin/ByteDance, Google/YouTube
veya Meta/Facebook/Instagram ile bağlantılı değildir; onlar tarafından onaylanmamış ve
desteklenmemiştir. Yalnızca bu web sitelerini gösterir ve üzerlerine yerel denetimler ekler.
Her siteyi kullanımınız yine o sitenin koşullarına tabidir.

**Video indiriyor veya reklamları kaldırıyor mu?**
Video indirmez. TikTok'ta sponsorlu klipleri atlayabilir: bu özellik varsayılan olarak açıktır ve
Ayarlar'dan kapatılabilir. Sitelerdeki diğer her şey olduğu gibi gösterilir.

**Parolam güvende mi?**
Uygulamanın içinde gerçek web sitesinde oturum açarsınız. Need Reels parolanızı okumaz ve
saklamaz. Oturum, bilgisayarınızda uygulamanın kendi tarayıcı profilinde kalır.

**Google veya Facebook ile oturum açma reddediliyor. Ne yapabilirim?**
Bazı siteler gömülü tarayıcılarda bu düğmeleri reddeder. Bunun yerine QR koduyla ya da
telefon / e-posta ile oturum açın.

**Windows ses karıştırıcısında neden "Microsoft Edge WebView2" görünüyor?**
Uygulama videoyu sistemin webview'i üzerinden oynatır ve Windows sese onun adını verir. Bu ad
uygulamadan değiştirilemez.

**Linux'ta klipler oynatılmıyor.**
GStreamer H.264/AAC kodeklerini kurun (bkz. [Uygulamayı indirin](#uygulamayı-indirin)).

**Bir hareket veya arka plan çalışmayı bıraktı.**
Her site, o anki sayfa yapısı üzerinden desteklenir. Bir site yeniden tasarlandığında, uygulama
güncellenene kadar bir özellik bozulabilir. Lütfen
[bir sorun kaydı açın](https://github.com/needsleeps/need-reels/issues).

## Kaynaktan derleme ve katkıda bulunma

Derleme talimatları, kod yapısı ve sürüm yayınlama süreci
[İngilizce README](../README.md#build-from-source) dosyasındadır.

- Bir sorun mu buldunuz? [Sorun kaydı açın](https://github.com/needsleeps/need-reels/issues) ve
  hangi site, hangi sistem ve hangi uygulama sürümü olduğunu yazın.
- Bir çeviriyi mi düzeltiyorsunuz? `src-tauri/inject/locales/` klasöründeki kendi dil dosyanızı düzenleyin.
- Need Reels işinize yarıyorsa GitHub'da bir ⭐ başkalarının da onu bulmasına yardımcı olur.

## Lisans

[MIT](../LICENSE)
