<div align="center">

<img src="../src-tauri/icons/128x128.png" width="96" height="96" alt="Ícone do Need Reels">

# Need Reels

**Um aplicativo de desktop leve para TikTok, YouTube Shorts, Facebook Reels, Instagram Reels e Douyin.**

Assista a vídeos curtos em uma janela pequena só para eles, com gestos de deslizar, sempre
no topo, clique através e 30 idiomas de interface. Gratuito e de código aberto, para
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
**Português** ·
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

### [⬇ Baixar a versão mais recente](https://github.com/needsleeps/need-reels/releases/latest)

</div>

| Feed em retrato com atalhos fixados | Configurações |
| --- | --- |
| ![Need Reels mostrando um feed de vídeos curtos em uma janela em retrato](images/main.jpg) | ![Janela de configurações do Need Reels](images/settings.jpg) |

## Sumário

- [Por que o Need Reels](#por-que-o-need-reels)
- [Download](#download)
- [Início rápido](#início-rápido)
- [Gestos](#gestos)
- [Recursos](#recursos)
- [Sites compatíveis](#sites-compatíveis)
- [Personalização](#personalização)
- [Perguntas frequentes](#perguntas-frequentes)
- [Compilar a partir do código-fonte e contribuir](#compilar-a-partir-do-código-fonte-e-contribuir)

## Por que o Need Reels

- **Uma janela pequena para cinco sites.** TikTok, YouTube Shorts, Facebook Reels,
  Instagram Reels e Douyin. Você troca de um para outro com um clique, e todos usam as
  mesmas configurações.
- **Feito para ficar ao lado do seu trabalho ou jogo.** Layout retrato (celular), sempre no
  topo, opacidade ajustável e clique através, para o mouse atravessar a janela.
- **Só o vídeo.** Os menus, as barras laterais e as barras de rolagem do site ficam
  ocultos; o clipe e os comentários ocupam a janela de ponta a ponta.
- **Pequeno e leve.** O download tem poucos megabytes. Ele usa o webview que já vem com o
  seu sistema, em vez de trazer um navegador inteiro.
- **Seu para mudar.** Seu próprio CSS e JavaScript, atalhos de teclado configuráveis e
  licença MIT.

## Download

Baixe o arquivo para o seu sistema na
[versão mais recente](https://github.com/needsleeps/need-reels/releases/latest):

| Sistema | Arquivo |
| --- | --- |
| Windows 10/11 (64 bits) | `Need.Reels_x.y.z_x64-setup.exe` (ou o `.msi`) |
| macOS, Apple Silicon | `Need.Reels_x.y.z_aarch64.dmg` |
| macOS, Intel | `Need.Reels_x.y.z_x64.dmg` |
| Linux (64 bits) | `.AppImage`, `.deb` ou `.rpm` |

- **Windows** é o sistema em que o aplicativo é desenvolvido e testado. Ele precisa do
  runtime WebView2, que o Windows 11 já tem; se estiver faltando, o instalador faz o
  download.
- Os pacotes para **macOS e Linux** são gerados automaticamente, mas o mantenedor ainda não
  os executou. Por favor, [conte](https://github.com/needsleeps/need-reels/issues) o que
  funciona e o que não funciona.
- O **Linux** precisa dos codecs do GStreamer para H.264/AAC para reproduzir os clipes (por
  exemplo, `gstreamer1.0-libav` e `gstreamer1.0-plugins-good` no Debian/Ubuntu).
- Os pacotes não têm assinatura de código. O Windows SmartScreen pode pedir confirmação. No
  macOS, execute `xattr -cr "/Applications/Need Reels.app"` uma vez se o sistema disser que
  o aplicativo está danificado.
- As atualizações são baixadas dentro do aplicativo e verificadas com a chave de assinatura
  do projeto.
- A versão 0.1.0 não conseguia reproduzir clipes do TikTok nem do Douyin. Use a 0.1.1 ou
  mais recente.

## Início rápido

1. Instale e abra o Need Reels.
2. Faça login no site que você quer assistir. O Douyin e o YouTube Shorts também funcionam
   sem conta. O aplicativo tem um perfil de navegador próprio, separado do seu navegador.
3. Clique no botão redondo flutuante para abrir os controles. Arraste o botão para movê-lo.
4. Abra **Configurações** (ícone de controles deslizantes) para trocar de site, mudar o
   idioma, ativar ou desativar recursos e escolher até 8 **atalhos fixados**, que ficam ao
   lado do botão flutuante.
5. Arraste para cima ou para baixo em um clipe para ir ao próximo ou ao anterior. Clique
   duas vezes para curtir.

## Gestos

Use o mouse (clicar e arrastar) ou o toque.

| Gesto | Ação |
| --- | --- |
| Arrastar para cima / para baixo | Próximo clipe / clipe anterior |
| Centro → esquerda | Ocultar os menus do site |
| Borda esquerda → centro | Mostrar os menus do site |
| Centro → direita | Abrir o perfil do criador em uma janela sobreposta |
| Borda direita → centro | Abrir os comentários |
| Deslizar para a esquerda dentro do perfil sobreposto | Fechar o perfil |
| Clicar duas vezes em um clipe | Curtir (nunca descurte) |

## Recursos

**Reprodução**

- Cinco sites em um só aplicativo; a troca é feita pelos controles, pela janela de
  configurações ou pela bandeja.
- Layout paisagem ou retrato (celular); cada um guarda o próprio tamanho de janela.
- O player e os comentários ocupam a janela inteira. Em janelas estreitas, os comentários
  abrem como um painel inferior sobre o clipe, em vez de espremer o player.
- Fundo ambiente desfocado, gerado a partir do clipe em reprodução, no lugar de barras
  cinza lisas.
- Reprodução automática do próximo clipe.
- Pula clipes patrocinados no TikTok (ativado por padrão; pode ser desativado em
  Configurações).
- Os perfis abrem em uma janela sobreposta, então o feed fica exatamente onde estava.
- Os clipes pausam quando a janela é ocultada na bandeja.

**Janela**

- Sempre no topo, barra de título oculta, opacidade ajustável (Windows) e clique através.
- Para mover uma janela sem barra de título: arraste a faixa de 22 px no topo, a alça dos
  controles flutuantes, ou segure `Alt` e arraste em qualquer lugar.
- Atalhos globais: `Ctrl+Alt+Shift+X` clique através, `Ctrl+Alt+Shift+H` mostrar/ocultar
  (ambos configuráveis).
- Menu da bandeja com todas as opções de ligar/desligar, a navegação e a verificação de
  atualizações.

**Interface**

- Controles redondos flutuantes que você coloca onde quiser; a posição fica salva.
- Até 8 atalhos fixados ao lado do botão flutuante, em coluna ou em linha.
- Janela de configurações em **30 idiomas**, seguindo o idioma do sistema ou o que você
  escolher, com layout da direita para a esquerda para árabe, persa e hebraico.
- Barras de rolagem ocultas; as páginas continuam rolando normalmente.
- "Não perturbe" do Facebook: silencia os sons de notificação e oculta as abas de chat e os
  pop-ups, mantendo o som do clipe.

**Aberto e seguro**

- Atualizações automáticas assinadas, a partir do GitHub Releases.
- Os sites de vídeo só podem chamar um único comando validado do aplicativo. Eles não
  alcançam seus arquivos, o atualizador nem mais nada.
- Sem conta neste projeto, sem coleta de dados de uso e sem anúncios adicionados pelo
  aplicativo.

<details>
<summary><b>Idiomas da interface (30)</b></summary>

English, ไทย, 日本語, 简体中文, 繁體中文, 한국어, Tiếng Việt, Bahasa Indonesia, Bahasa Melayu,
Filipino, हिन्दी, বাংলা, Español, Português, Français, Italiano, Deutsch, Nederlands,
Svenska, Русский, Українська, Polski, Čeština, Română, Magyar, Ελληνικά, Türkçe, العربية,
فارسی, עברית.

A maioria das traduções foi feita com ajuda de tradução automática e não foi revisada por
falantes nativos. Correções são bem-vindas: os arquivos ficam em
`src-tauri/inject/locales/`.

</details>

## Sites compatíveis

| Site | Precisa de conta para assistir | Situação |
| --- | --- | --- |
| TikTok | Recomendada | Testado no Windows |
| YouTube Shorts | Não | Testado no Windows |
| Douyin (抖音) | Não | Testado no Windows, sem login |
| Facebook Reels | Sim | Compatível; não foi testado de novo na versão atual |
| Instagram Reels | Sim | Experimental; ainda não verificado com uma conta |

Para curtir, comentar e seguir, você sempre precisa estar conectado naquele site.

## Personalização

Bandeja → *Open settings folder* abre a pasta de configuração:

| Arquivo | Para que serve |
| --- | --- |
| `settings.json` | Todas as opções, incluindo atalhos, tamanhos, `ambient_fps`, a página inicial de cada site (`start_urls`) e parâmetros extras do WebView2 no Windows (`webview_args`) |
| `user.css` | Seu próprio CSS, aplicado a todos os sites compatíveis |
| `user.js` | Seu próprio JavaScript, executado em todos os sites compatíveis |

Reinicie o aplicativo depois de editar esses arquivos. Exemplo de `user.css`:

```css
:root { --nr-sheet-height: 75vh; }                         /* height of the comment bottom sheet */
#nr-bar button { background: rgba(254, 44, 85, .85); }     /* recolour the floating controls */
```

## Perguntas frequentes

**Este é um aplicativo oficial?**
Não. O Need Reels é um projeto independente de código aberto. Ele não é afiliado,
endossado nem patrocinado por TikTok/Douyin/ByteDance, Google/YouTube ou
Meta/Facebook/Instagram. Ele apenas exibe esses sites e adiciona controles locais por cima.
O uso de cada site continua sujeito aos termos daquele site.

**Ele baixa vídeos ou remove anúncios?**
Ele não baixa vídeos. No TikTok, ele pode pular clipes patrocinados: isso vem ativado por padrão e
pode ser desativado em Configurações. Todo o resto dos sites é mostrado como é.

**Minha senha está segura?**
Você faz login no site verdadeiro, dentro do aplicativo. O Need Reels não lê nem guarda a
sua senha; a sessão fica no perfil de navegador próprio do aplicativo, no seu computador.

**O login com Google ou Facebook é recusado. O que eu faço?**
Alguns sites recusam esses botões dentro de navegadores embutidos. Faça login com um código
QR ou com telefone / e-mail.

**Por que o mixer de volume do Windows mostra "Microsoft Edge WebView2"?**
O aplicativo reproduz o vídeo pelo webview do sistema, e o Windows dá esse nome ao som. Não
dá para mudar o nome pelo aplicativo.

**Os clipes não tocam no Linux.**
Instale os codecs H.264/AAC do GStreamer (veja [Download](#download)).

**Um gesto ou o fundo parou de funcionar.**
Cada site é suportado com base na estrutura atual da página. Quando um site muda de
design, um recurso pode parar de funcionar até o aplicativo ser atualizado. Por favor,
[abra uma issue](https://github.com/needsleeps/need-reels/issues).

## Compilar a partir do código-fonte e contribuir

As instruções de compilação, a organização do código e o processo de lançamento estão no
[README em inglês](../README.md#build-from-source).

- Encontrou um problema? [Abra uma issue](https://github.com/needsleeps/need-reels/issues)
  e diga qual site, qual sistema e qual versão do aplicativo.
- Quer corrigir uma tradução? Edite o arquivo do seu idioma em `src-tauri/inject/locales/`.
- Se o Need Reels é útil para você, uma ⭐ no GitHub ajuda outras pessoas a encontrá-lo.

## Licença

[MIT](../LICENSE)
