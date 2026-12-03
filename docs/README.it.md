<div align="center">

<img src="../src-tauri/icons/128x128.png" width="96" height="96" alt="Icona di Need Reels">

# Need Reels

**Un'app desktop leggera per TikTok, YouTube Shorts, Facebook Reels, Instagram Reels e Douyin.**

Guarda i video brevi in una piccola finestra dedicata, con gesti di scorrimento, sempre in
primo piano, clic passante e 30 lingue per l'interfaccia. Gratuita e open source, per
Windows, macOS e Linux.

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
**Italiano** ·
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

### [⬇ Scarica l'ultima versione](https://github.com/needsleeps/need-reels/releases/latest)

</div>

| Feed verticale con pulsanti rapidi fissati | Impostazioni |
| --- | --- |
| ![Need Reels che mostra un feed di video brevi in una finestra verticale](images/main.jpg) | ![Finestra delle impostazioni di Need Reels](images/settings.jpg) |

## Indice

- [Perché Need Reels](#perché-need-reels)
- [Download](#download)
- [Guida rapida](#guida-rapida)
- [Gesti](#gesti)
- [Funzioni](#funzioni)
- [Siti supportati](#siti-supportati)
- [Personalizzazione](#personalizzazione)
- [Domande frequenti](#domande-frequenti)
- [Compilare dal sorgente e contribuire](#compilare-dal-sorgente-e-contribuire)

## Perché Need Reels

- **Una sola piccola finestra per cinque siti.** TikTok, YouTube Shorts, Facebook Reels,
  Instagram Reels e Douyin. Passi dall'uno all'altro con un clic e le impostazioni sono le
  stesse per tutti.
- **Pensata per stare accanto al lavoro o al gioco.** Layout verticale (telefono), sempre
  in primo piano, opacità regolabile e clic passante, così il mouse attraversa la finestra.
- **Solo il video.** I menu, le barre laterali e le barre di scorrimento del sito vengono
  nascosti; la clip e i suoi commenti riempiono la finestra da bordo a bordo.
- **Piccola e leggera.** Pochi megabyte da scaricare. Usa la webview già presente nel tuo
  sistema invece di portarsi dietro un browser intero.
- **Puoi cambiarla come vuoi.** CSS e JavaScript tuoi, scorciatoie da tastiera
  configurabili, licenza MIT.

## Download

Scarica il file per il tuo sistema
dall'[ultima versione](https://github.com/needsleeps/need-reels/releases/latest):

| Sistema | File |
| --- | --- |
| Windows 10/11 (64 bit) | `Need.Reels_x.y.z_x64-setup.exe` (oppure il `.msi`) |
| macOS, Apple Silicon | `Need.Reels_x.y.z_aarch64.dmg` |
| macOS, Intel | `Need.Reels_x.y.z_x64.dmg` |
| Linux (64 bit) | `.AppImage`, `.deb` o `.rpm` |

- **Windows** è il sistema su cui l'app viene sviluppata e provata. Serve il runtime
  WebView2, che Windows 11 ha già; se manca, lo scarica il programma di installazione.
- I pacchetti per **macOS e Linux** vengono creati in automatico, ma il maintainer non li
  ha ancora provati. Per favore [segnala](https://github.com/needsleeps/need-reels/issues)
  cosa funziona e cosa no.
- Su **Linux** servono i codec GStreamer per H.264/AAC per riprodurre le clip (ad esempio
  `gstreamer1.0-libav` e `gstreamer1.0-plugins-good` su Debian/Ubuntu).
- I pacchetti non sono firmati. Windows SmartScreen può chiedere una conferma. Su macOS,
  esegui una volta `xattr -cr "/Applications/Need Reels.app"` se l'app viene segnalata come
  danneggiata.
- Gli aggiornamenti vengono scaricati dentro l'app e verificati con la chiave di firma del
  progetto.
- La versione 0.1.0 non riusciva a riprodurre le clip di TikTok e Douyin. Usa la 0.1.1 o
  una versione successiva.

## Guida rapida

1. Installa e apri Need Reels.
2. Accedi al sito che vuoi guardare. Douyin e YouTube Shorts funzionano anche senza
   account. L'app ha un proprio profilo del browser, separato da quello del tuo browser.
3. Fai clic sul pulsante rotondo mobile per aprire i controlli. Trascinalo per spostarlo.
4. Apri **Impostazioni** (icona con i cursori) per cambiare sito, cambiare lingua, attivare
   o disattivare le funzioni e scegliere fino a 8 **pulsanti rapidi fissati**, che restano
   accanto al pulsante mobile.
5. Trascina una clip verso l'alto o verso il basso per passare alla successiva o alla
   precedente. Fai doppio clic per mettere Mi piace.

## Gesti

Usa il mouse (clic e trascinamento) o il tocco.

| Gesto | Azione |
| --- | --- |
| Trascina in alto / in basso | Clip successiva / precedente |
| Centro → sinistra | Nasconde i menu del sito |
| Bordo sinistro → centro | Mostra i menu del sito |
| Centro → destra | Apre il profilo del creator in una finestra sovrapposta |
| Bordo destro → centro | Apre i commenti |
| Scorri a sinistra dentro il profilo sovrapposto | Lo chiude |
| Doppio clic su una clip | Mette Mi piace (non lo toglie mai) |

## Funzioni

**Visione**

- Cinque siti in una sola app; si cambia dai controlli, dalla finestra delle impostazioni o
  dall'area di notifica.
- Layout orizzontale o verticale (telefono); ognuno ricorda la propria dimensione della
  finestra.
- Il player e i commenti riempiono la finestra. Nelle finestre strette i commenti si aprono
  in un pannello dal basso sopra la clip, invece di schiacciare il player.
- Sfondo ambientale sfocato ricavato dalla clip in riproduzione, al posto delle barre
  grigie uniformi.
- Riproduzione automatica della clip successiva.
- Salto delle clip sponsorizzate su TikTok (attivo per impostazione predefinita; si può
  disattivare in Impostazioni).
- I profili si aprono in una finestra sovrapposta, così il feed resta esattamente dov'era.
- Le clip vanno in pausa quando la finestra viene nascosta nell'area di notifica.

**Finestra**

- Sempre in primo piano, barra del titolo nascosta, opacità regolabile (Windows) e clic
  passante.
- Spostare una finestra senza barra del titolo: trascina la striscia di 22 px in alto, la
  maniglia dei controlli mobili, oppure tieni premuto `Alt` e trascina in un punto
  qualsiasi.
- Scorciatoie globali: `Ctrl+Alt+Shift+X` clic passante, `Ctrl+Alt+Shift+H` mostra/nascondi
  (entrambe configurabili).
- Menu dell'area di notifica con tutti gli interruttori, la navigazione e il controllo
  degli aggiornamenti.

**Interfaccia**

- Controlli rotondi mobili che puoi mettere dove vuoi; la posizione viene ricordata.
- Fino a 8 pulsanti rapidi fissati accanto al pulsante mobile, in colonna o in riga.
- Finestra delle impostazioni in **30 lingue**, in base alla lingua del sistema o a quella
  che scegli tu, con layout da destra a sinistra per arabo, persiano ed ebraico.
- Barre di scorrimento nascoste; le pagine scorrono comunque normalmente.
- "Non disturbare" per Facebook: silenzia i suoni delle notifiche e nasconde le schede
  delle chat e i pop-up, lasciando l'audio della clip.

**Aperta e sicura**

- Aggiornamenti automatici firmati da GitHub Releases.
- I siti video possono chiamare un solo comando dell'app, e viene convalidato. Non possono
  raggiungere i tuoi file, il sistema di aggiornamento o altro.
- Nessun account per questo progetto, nessuna statistica d'uso, nessuna pubblicità aggiunta
  dall'app.

<details>
<summary><b>Lingue dell'interfaccia (30)</b></summary>

English, ไทย, 日本語, 简体中文, 繁體中文, 한국어, Tiếng Việt, Bahasa Indonesia, Bahasa Melayu,
Filipino, हिन्दी, বাংলা, Español, Português, Français, Italiano, Deutsch, Nederlands,
Svenska, Русский, Українська, Polski, Čeština, Română, Magyar, Ελληνικά, Türkçe, العربية,
فارسی, עברית.

La maggior parte delle traduzioni è stata fatta con l'aiuto della traduzione automatica e
non è stata rivista da madrelingua. Le correzioni sono benvenute: i file si trovano in
`src-tauri/inject/locales/`.

</details>

## Siti supportati

| Sito | Account necessario per guardare | Stato |
| --- | --- | --- |
| TikTok | Consigliato | Provato su Windows |
| YouTube Shorts | No | Provato su Windows |
| Douyin (抖音) | No | Provato su Windows, senza accesso |
| Facebook Reels | Sì | Supportato; non riprovato sulla versione attuale |
| Instagram Reels | Sì | Sperimentale; non ancora verificato con un account |

Per mettere Mi piace, commentare e seguire devi sempre aver effettuato l'accesso su quel
sito.

## Personalizzazione

Area di notifica → *Open settings folder* apre la cartella di configurazione:

| File | A cosa serve |
| --- | --- |
| `settings.json` | Tutte le opzioni, comprese scorciatoie, dimensioni, `ambient_fps`, la pagina iniziale di ogni sito (`start_urls`) e le opzioni aggiuntive di WebView2 su Windows (`webview_args`) |
| `user.css` | Il tuo CSS, applicato a tutti i siti supportati |
| `user.js` | Il tuo JavaScript, eseguito su tutti i siti supportati |

Riavvia l'app dopo aver modificato questi file. Esempio di `user.css`:

```css
:root { --nr-sheet-height: 75vh; }                         /* height of the comment bottom sheet */
#nr-bar button { background: rgba(254, 44, 85, .85); }     /* recolour the floating controls */
```

## Domande frequenti

**È un'app ufficiale?**
No. Need Reels è un progetto open source indipendente. Non è affiliato a
TikTok/Douyin/ByteDance, Google/YouTube o Meta/Facebook/Instagram, né approvato o
sponsorizzato da loro. Si limita a mostrare quei siti web e ad aggiungere sopra dei
controlli locali. L'uso di ciascun sito resta soggetto ai termini di quel sito.

**Scarica i video o rimuove la pubblicità?**
Non scarica i video. Su TikTok può saltare le clip sponsorizzate: l'opzione è attiva per
impostazione predefinita e si può disattivare in Impostazioni. Tutto il resto dei siti è
mostrato così com'è.

**La mia password è al sicuro?**
Accedi sul sito web vero, dentro l'app. Need Reels non legge e non salva la tua password;
la sessione resta nel profilo del browser proprio dell'app, sul tuo computer.

**L'accesso con Google o Facebook viene rifiutato. Cosa posso fare?**
Alcuni siti rifiutano quei pulsanti nei browser incorporati. Accedi invece con un codice
QR oppure con telefono / e-mail.

**Perché il mixer del volume di Windows mostra "Microsoft Edge WebView2"?**
L'app riproduce il video tramite la webview di sistema, e Windows dà quel nome all'audio.
Dall'app non si può cambiare.

**Le clip non si riproducono su Linux.**
Installa i codec GStreamer H.264/AAC (vedi [Download](#download)).

**Un gesto o lo sfondo ha smesso di funzionare.**
Ogni sito è supportato in base alla struttura attuale delle sue pagine. Quando un sito
viene ridisegnato, una funzione può smettere di funzionare finché l'app non viene
aggiornata. Per favore
[apri una segnalazione](https://github.com/needsleeps/need-reels/issues).

## Compilare dal sorgente e contribuire

Le istruzioni per la compilazione, la struttura del codice e il processo di rilascio sono
nel [README in inglese](../README.md#build-from-source).

- Hai trovato un problema? [Apri una segnalazione](https://github.com/needsleeps/need-reels/issues)
  e indica quale sito, quale sistema e quale versione dell'app.
- Vuoi correggere una traduzione? Modifica il file della tua lingua in
  `src-tauri/inject/locales/`.
- Se Need Reels ti è utile, una ⭐ su GitHub aiuta altre persone a trovarlo.

## Licenza

[MIT](../LICENSE)
