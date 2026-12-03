<div align="center">

<img src="../src-tauri/icons/128x128.png" width="96" height="96" alt="Ikona Need Reels">

# Need Reels

**Lekka aplikacja na komputer do TikTok, YouTube Shorts, Facebook Reels, Instagram Reels i Douyin.**

Oglądaj krótkie filmy w osobnym, małym oknie: gesty przesuwania, tryb „zawsze na wierzchu”,
przepuszczanie kliknięć i 30 języków interfejsu. Za darmo, z otwartym kodem, na Windows, macOS i Linux.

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
**Polski** ·
[Čeština](README.cs.md) ·
[Română](README.ro.md) ·
[Magyar](README.hu.md) ·
[Ελληνικά](README.el.md) ·
[Türkçe](README.tr.md) ·
[العربية](README.ar.md) ·
[فارسی](README.fa.md) ·
[עברית](README.he.md)
<!-- LANGS:END -->

### [⬇ Pobierz najnowszą wersję](https://github.com/needsleeps/need-reels/releases/latest)

</div>

| Pionowy widok z przyciskami skrótów | Ustawienia |
| --- | --- |
| ![Need Reels pokazuje krótkie filmy w pionowym oknie](images/main.jpg) | ![Okno ustawień Need Reels](images/settings.jpg) |

## Spis treści

- [Dlaczego Need Reels](#dlaczego-need-reels)
- [Pobieranie](#pobieranie)
- [Szybki start](#szybki-start)
- [Gesty](#gesty)
- [Funkcje](#funkcje)
- [Obsługiwane serwisy](#obsługiwane-serwisy)
- [Dostosowywanie](#dostosowywanie)
- [Częste pytania](#częste-pytania)
- [Budowanie ze źródeł i współpraca](#budowanie-ze-źródeł-i-współpraca)

## Dlaczego Need Reels

- **Jedno małe okno na pięć serwisów.** TikTok, YouTube Shorts, Facebook Reels, Instagram
  Reels i Douyin. Przełączasz je jednym kliknięciem, a ustawienia są wspólne.
- **Do trzymania obok pracy lub gry.** Układ pionowy (jak w telefonie), zawsze na wierzchu,
  regulowane krycie i przepuszczanie kliknięć, dzięki któremu mysz przechodzi przez okno.
- **Tylko film.** Menu, panele boczne i paski przewijania serwisu są ukryte. Klip i
  komentarze wypełniają okno od krawędzi do krawędzi.
- **Mała i lekka.** Do pobrania jest tylko kilka megabajtów. Aplikacja korzysta z WebView,
  który jest już w systemie, zamiast dołączać całą przeglądarkę.
- **Zmieniasz ją po swojemu.** Własny CSS i JavaScript, konfigurowalne skróty klawiszowe, licencja MIT.

## Pobieranie

Pobierz plik dla swojego systemu ze strony
[najnowszego wydania](https://github.com/needsleeps/need-reels/releases/latest):

| System | Plik |
| --- | --- |
| Windows 10/11 (64-bit) | `Need.Reels_x.y.z_x64-setup.exe` (lub `.msi`) |
| macOS, Apple Silicon | `Need.Reels_x.y.z_aarch64.dmg` |
| macOS, Intel | `Need.Reels_x.y.z_x64.dmg` |
| Linux (64-bit) | `.AppImage`, `.deb` lub `.rpm` |

- **Windows** to system, na którym aplikacja jest rozwijana i testowana. Wymaga środowiska
  WebView2, które jest już w Windows 11. Jeśli go brakuje, instalator pobierze je sam.
- Pakiety dla **macOS i Linux** budują się automatycznie, ale autor jeszcze ich nie
  uruchamiał. [Zgłoś](https://github.com/needsleeps/need-reels/issues), proszę, co
  działa, a co nie.
- **Linux** potrzebuje kodeków GStreamer dla H.264/AAC, żeby odtwarzać klipy (na przykład
  `gstreamer1.0-libav` i `gstreamer1.0-plugins-good` w Debianie/Ubuntu).
- Pakiety nie są podpisane cyfrowo. Windows SmartScreen może poprosić o potwierdzenie. W
  macOS uruchom raz `xattr -cr "/Applications/Need Reels.app"`, jeśli system zgłasza, że
  aplikacja jest uszkodzona.
- Aktualizacje są pobierane w aplikacji i sprawdzane kluczem podpisu projektu.
- Wersja 0.1.0 nie odtwarzała klipów z TikTok ani Douyin. Używaj wersji 0.1.1 lub nowszej.

## Szybki start

1. Zainstaluj i otwórz Need Reels.
2. Zaloguj się w serwisie, który chcesz oglądać. Douyin i YouTube Shorts działają też bez
   konta. Aplikacja ma własny profil przeglądarki, oddzielny od Twojej przeglądarki.
3. Kliknij okrągły pływający przycisk, żeby otworzyć sterowanie. Przeciągnij go, żeby go przenieść.
4. Otwórz **Ustawienia** (ikona suwaków), żeby zmienić serwis lub język, włączać i wyłączać funkcje
   oraz wybrać do 8 **przycisków skrótów**, które zostają obok pływającego przycisku.
5. Przeciągnij klip w górę lub w dół, żeby przejść do następnego lub poprzedniego. Kliknij dwukrotnie, żeby polubić.

## Gesty

Używaj myszy (kliknij i przeciągnij) albo dotyku.

| Gest | Działanie |
| --- | --- |
| Przeciągnięcie w górę / w dół | Następny / poprzedni klip |
| Środek → w lewo | Ukryj menu serwisu |
| Lewa krawędź → środek | Pokaż menu serwisu |
| Środek → w prawo | Otwórz profil twórcy w nakładce |
| Prawa krawędź → środek | Otwórz komentarze |
| Przesunięcie w lewo w nakładce profilu | Zamknij ją |
| Dwukrotne kliknięcie klipu | Polubienie (nigdy go nie cofa) |

## Funkcje

**Oglądanie**

- Pięć serwisów w jednej aplikacji. Przełączasz je ze sterowania, z okna ustawień lub z zasobnika.
- Układ poziomy lub pionowy (jak w telefonie). Każdy pamięta własny rozmiar okna.
- Odtwarzacz i komentarze wypełniają okno. W wąskim oknie komentarze wysuwają się od dołu
  nad klipem, zamiast ściskać odtwarzacz.
- Rozmyte tło z odtwarzanego klipu zamiast szarych pasów.
- Autoodtwarzanie następnego klipu.
- Pomijanie sponsorowanych klipów w serwisie TikTok (domyślnie włączone; można wyłączyć w Ustawieniach).
- Profile otwierają się w nakładce, więc lista filmów zostaje dokładnie w tym samym miejscu.
- Klipy zatrzymują się, gdy okno jest schowane do zasobnika.

**Okno**

- Zawsze na wierzchu, ukryty pasek tytułu, regulowane krycie (Windows) i przepuszczanie kliknięć.
- Przesuwanie okna bez paska tytułu: przeciągnij za górny pasek o wysokości 22 px, za uchwyt
  w pływającym sterowaniu albo przytrzymaj `Alt` i przeciągnij w dowolnym miejscu.
- Skróty globalne: `Ctrl+Alt+Shift+X` przepuszczanie kliknięć, `Ctrl+Alt+Shift+H` pokaż/ukryj (oba
  można zmienić).
- Menu w zasobniku ze wszystkimi przełącznikami, nawigacją i sprawdzaniem aktualizacji.

**Interfejs**

- Okrągłe pływające sterowanie, które można ustawić w dowolnym miejscu. Pozycja jest zapamiętywana.
- Do 8 przycisków skrótów obok pływającego przycisku, w kolumnie lub w rzędzie.
- Okno ustawień w **30 językach**, zgodnie z językiem systemu lub Twoim wyborem, z układem
  od prawej do lewej dla arabskiego, perskiego i hebrajskiego.
- Ukryte paski przewijania. Strony nadal przewijają się normalnie.
- Facebook „nie przeszkadzać”: wycisza dźwięki powiadomień oraz ukrywa karty czatu i wyskakujące okna,
  ale zostawia dźwięk klipu.

**Otwarta i bezpieczna**

- Podpisane automatyczne aktualizacje z GitHub Releases.
- Serwisy wideo mogą wywołać w aplikacji dokładnie jedno sprawdzane polecenie. Nie mają dostępu
  do Twoich plików, do mechanizmu aktualizacji ani do niczego innego.
- Bez konta w tym projekcie, bez analityki, bez reklam dodawanych przez aplikację.

<details>
<summary><b>Języki interfejsu (30)</b></summary>

English, ไทย, 日本語, 简体中文, 繁體中文, 한국어, Tiếng Việt, Bahasa Indonesia, Bahasa Melayu,
Filipino, हिन्दी, বাংলা, Español, Português, Français, Italiano, Deutsch, Nederlands,
Svenska, Русский, Українська, Polski, Čeština, Română, Magyar, Ελληνικά, Türkçe, العربية,
فارسی, עברית.

Większość tłumaczeń powstała z pomocą tłumaczenia maszynowego i nie była sprawdzana przez rodzimych
użytkowników języka. Poprawki są mile widziane: pliki są w `src-tauri/inject/locales/`.

</details>

## Obsługiwane serwisy

| Serwis | Konto potrzebne do oglądania | Stan |
| --- | --- | --- |
| TikTok | Zalecane | Przetestowano w Windows |
| YouTube Shorts | Nie | Przetestowano w Windows |
| Douyin (抖音) | Nie | Przetestowano w Windows, bez logowania |
| Facebook Reels | Tak | Obsługiwany; nie testowano ponownie w bieżącej wersji |
| Instagram Reels | Tak | Eksperymentalny; jeszcze nie sprawdzono na koncie |

Żeby polubić, skomentować lub zaobserwować, zawsze trzeba być zalogowanym w danym serwisie.

## Dostosowywanie

Zasobnik → *Open settings folder* otwiera folder konfiguracji:

| Plik | Do czego służy |
| --- | --- |
| `settings.json` | Wszystkie opcje, w tym skróty, rozmiary, `ambient_fps`, strona startowa dla każdego serwisu (`start_urls`) i dodatkowe przełączniki WebView2 w Windows (`webview_args`) |
| `user.css` | Twój własny CSS, stosowany w każdym obsługiwanym serwisie |
| `user.js` | Twój własny JavaScript, uruchamiany w każdym obsługiwanym serwisie |

Po edycji tych plików uruchom aplikację ponownie. Przykładowy `user.css`:

```css
:root { --nr-sheet-height: 75vh; }                         /* height of the comment bottom sheet */
#nr-bar button { background: rgba(254, 44, 85, .85); }     /* recolour the floating controls */
```

## Częste pytania

**Czy to oficjalna aplikacja?**
Nie. Need Reels to niezależny projekt open source. Nie jest powiązany z TikTok/Douyin/ByteDance,
Google/YouTube ani Meta/Facebook/Instagram, nie jest przez nie zatwierdzony ani sponsorowany.
Aplikacja tylko wyświetla te strony i dodaje do nich lokalne sterowanie. Korzystanie z każdego
serwisu nadal podlega jego regulaminowi.

**Czy aplikacja pobiera filmy albo usuwa reklamy?**
Aplikacja nie pobiera filmów. W serwisie TikTok może pomijać sponsorowane klipy: ta opcja jest domyślnie
włączona i można ją wyłączyć w Ustawieniach. Wszystko inne na stronach jest pokazywane tak, jak jest.

**Czy moje hasło jest bezpieczne?**
Logujesz się na prawdziwej stronie wewnątrz aplikacji. Need Reels nie odczytuje ani nie zapisuje
Twojego hasła. Sesja zostaje we własnym profilu przeglądarki aplikacji na Twoim komputerze.

**Logowanie przez Google lub Facebook jest odrzucane. Co mogę zrobić?**
Niektóre serwisy blokują te przyciski w osadzonych przeglądarkach. Zaloguj się kodem QR albo
numerem telefonu / e-mailem.

**Dlaczego mikser głośności Windows pokazuje „Microsoft Edge WebView2”?**
Aplikacja odtwarza wideo przez systemowy WebView, a Windows nazywa dźwięk od niego. Tej nazwy
nie da się zmienić z poziomu aplikacji.

**Klipy nie odtwarzają się w systemie Linux.**
Zainstaluj kodeki GStreamer dla H.264/AAC (zobacz [Pobieranie](#pobieranie)).

**Gest albo tło przestały działać.**
Obsługa każdego serwisu opiera się na obecnej strukturze jego stron. Gdy serwis zmienia wygląd,
któraś funkcja może przestać działać do czasu aktualizacji aplikacji. Prosimy,
[zgłoś problem](https://github.com/needsleeps/need-reels/issues).

## Budowanie ze źródeł i współpraca

Instrukcja budowania, układ kodu i proces wydawania wersji są w
[angielskim README](../README.md#build-from-source).

- Znalazłeś problem? [Zgłoś go](https://github.com/needsleeps/need-reels/issues) i
  napisz, jaki serwis, jaki system i jaka wersja aplikacji.
- Poprawiasz tłumaczenie? Edytuj plik swojego języka w `src-tauri/inject/locales/`.
- Jeśli Need Reels Ci się przydaje, ⭐ na GitHubie pomoże innym go znaleźć.

## Licencja

[MIT](../LICENSE)
