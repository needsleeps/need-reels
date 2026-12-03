<div align="center">

<img src="../src-tauri/icons/128x128.png" width="96" height="96" alt="Icono de Need Reels">

# Need Reels

**Una aplicación de escritorio ligera para TikTok, YouTube Shorts, Facebook Reels, Instagram Reels y Douyin.**

Mira vídeos cortos en una ventana pequeña e independiente, con gestos de deslizamiento,
siempre visible, clic a través y 30 idiomas de interfaz. Gratis y de código abierto, para
Windows, macOS y Linux.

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
**Español** ·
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

### [⬇ Descargar la última versión](https://github.com/needsleeps/need-reels/releases/latest)

</div>

| Feed vertical con accesos rápidos fijados | Ajustes |
| --- | --- |
| ![Need Reels mostrando un feed de vídeos cortos en una ventana vertical](images/main.jpg) | ![Cuadro de ajustes de Need Reels](images/settings.jpg) |

## Contenido

- [Por qué Need Reels](#por-qué-need-reels)
- [Descarga](#descarga)
- [Inicio rápido](#inicio-rápido)
- [Gestos](#gestos)
- [Funciones](#funciones)
- [Sitios compatibles](#sitios-compatibles)
- [Personalización](#personalización)
- [Preguntas frecuentes](#preguntas-frecuentes)
- [Compilar desde el código fuente y contribuir](#compilar-desde-el-código-fuente-y-contribuir)

## Por qué Need Reels

- **Una ventana pequeña para cinco sitios.** TikTok, YouTube Shorts, Facebook Reels,
  Instagram Reels y Douyin. Cambias de uno a otro con un clic y todos comparten los mismos
  ajustes.
- **Pensada para estar junto a tu trabajo o tu juego.** Diseño vertical (móvil), siempre
  visible, opacidad ajustable y clic a través para que el ratón atraviese la ventana.
- **Solo el vídeo.** Los menús, las barras laterales y las barras de desplazamiento del
  sitio se ocultan; el clip y sus comentarios ocupan la ventana de borde a borde.
- **Pequeña y ligera.** La descarga ocupa unos pocos megabytes. Usa el webview que ya viene
  con tu sistema en lugar de incluir un navegador entero.
- **Tuya para cambiarla.** Tu propio CSS y JavaScript, atajos de teclado configurables y
  licencia MIT.

## Descarga

Descarga el archivo para tu sistema desde la
[última versión](https://github.com/needsleeps/need-reels/releases/latest):

| Sistema | Archivo |
| --- | --- |
| Windows 10/11 (64 bits) | `Need.Reels_x.y.z_x64-setup.exe` (o el `.msi`) |
| macOS, Apple Silicon | `Need.Reels_x.y.z_aarch64.dmg` |
| macOS, Intel | `Need.Reels_x.y.z_x64.dmg` |
| Linux (64 bits) | `.AppImage`, `.deb` o `.rpm` |

- **Windows** es el sistema en el que se desarrolla y se prueba la aplicación. Necesita el
  runtime WebView2, que Windows 11 ya incluye; si falta, el instalador lo descarga.
- Los paquetes para **macOS y Linux** se generan automáticamente, pero el mantenedor aún no
  los ha probado. Por favor, [cuenta](https://github.com/needsleeps/need-reels/issues) qué
  funciona y qué no.
- **Linux** necesita los códecs de GStreamer para H.264/AAC para reproducir los clips (por
  ejemplo, `gstreamer1.0-libav` y `gstreamer1.0-plugins-good` en Debian/Ubuntu).
- Los paquetes no están firmados. Windows SmartScreen puede pedirte confirmación. En macOS,
  ejecuta `xattr -cr "/Applications/Need Reels.app"` una vez si el sistema dice que la
  aplicación está dañada.
- Las actualizaciones se descargan dentro de la aplicación y se verifican con la clave de
  firma del proyecto.
- La versión 0.1.0 no podía reproducir clips de TikTok ni de Douyin. Usa la 0.1.1 o una
  posterior.

## Inicio rápido

1. Instala y abre Need Reels.
2. Inicia sesión en el sitio que quieras ver. Douyin y YouTube Shorts también funcionan sin
   cuenta. La aplicación tiene su propio perfil de navegador, separado del de tu navegador.
3. Haz clic en el botón redondo flotante para abrir los controles. Arrástralo para moverlo.
4. Abre **Ajustes** (icono de controles deslizantes) para cambiar de sitio, cambiar el
   idioma, activar o desactivar funciones y elegir hasta 8 **accesos rápidos fijados** que
   se quedan junto al botón flotante.
5. Arrastra hacia arriba o hacia abajo sobre un clip para pasar al siguiente o al anterior.
   Haz doble clic para dar me gusta.

## Gestos

Usa el ratón (clic y arrastrar) o la pantalla táctil.

| Gesto | Acción |
| --- | --- |
| Arrastrar hacia arriba / abajo | Clip siguiente / anterior |
| Centro → izquierda | Ocultar los menús del sitio |
| Borde izquierdo → centro | Mostrar los menús del sitio |
| Centro → derecha | Abrir el perfil del creador en una ventana superpuesta |
| Borde derecho → centro | Abrir los comentarios |
| Deslizar a la izquierda dentro del perfil superpuesto | Cerrarlo |
| Doble clic en un clip | Dar me gusta (nunca lo quita) |

## Funciones

**Reproducción**

- Cinco sitios en una sola aplicación; se cambia desde los controles, el cuadro de ajustes
  o la bandeja del sistema.
- Diseño horizontal o vertical (móvil); cada uno recuerda su propio tamaño de ventana.
- El reproductor y los comentarios ocupan toda la ventana. En ventanas estrechas, los
  comentarios se abren como un panel inferior sobre el clip en lugar de encoger el
  reproductor.
- Fondo ambiental difuminado tomado del clip que se reproduce, en lugar de barras grises
  lisas.
- Reproducción automática del siguiente clip.
- Omisión de los clips patrocinados en TikTok (activada por defecto; se puede desactivar en
  Ajustes).
- Los perfiles se abren en una ventana superpuesta, así el feed conserva su posición
  exacta.
- Los clips se pausan cuando la ventana se oculta en la bandeja.

**Ventana**

- Siempre visible, barra de título oculta, opacidad ajustable (Windows) y clic a través.
- Mover una ventana sin barra de título: arrastra la franja superior de 22 px, el tirador
  de los controles flotantes, o mantén pulsado `Alt` y arrastra desde cualquier punto.
- Atajos globales: `Ctrl+Alt+Shift+X` clic a través, `Ctrl+Alt+Shift+H` mostrar/ocultar
  (ambos configurables).
- Menú de la bandeja con todos los interruptores, la navegación y la búsqueda de
  actualizaciones.

**Interfaz**

- Controles redondos flotantes que puedes colocar donde quieras; la posición se recuerda.
- Hasta 8 accesos rápidos fijados junto al botón flotante, en columna o en fila.
- Cuadro de ajustes en **30 idiomas**, según el idioma del sistema o el que tú elijas, con
  diseño de derecha a izquierda para árabe, persa y hebreo.
- Barras de desplazamiento ocultas; las páginas se siguen desplazando con normalidad.
- "No molestar" de Facebook: silencia los sonidos de notificación y oculta las pestañas de
  chat y las ventanas emergentes, sin quitar el sonido del clip.

**Abierta y segura**

- Actualizaciones automáticas firmadas desde GitHub Releases.
- Los sitios de vídeo solo pueden llamar a un único comando validado de la aplicación. No
  pueden acceder a tus archivos, al actualizador ni a nada más.
- Sin cuenta en este proyecto, sin analíticas y sin anuncios añadidos por la aplicación.

<details>
<summary><b>Idiomas de la interfaz (30)</b></summary>

English, ไทย, 日本語, 简体中文, 繁體中文, 한국어, Tiếng Việt, Bahasa Indonesia, Bahasa Melayu,
Filipino, हिन्दी, বাংলা, Español, Português, Français, Italiano, Deutsch, Nederlands,
Svenska, Русский, Українська, Polski, Čeština, Română, Magyar, Ελληνικά, Türkçe, العربية,
فارسی, עברית.

La mayoría de las traducciones se hicieron con ayuda de traducción automática y no las han
revisado hablantes nativos. Las correcciones son bienvenidas: los archivos están en
`src-tauri/inject/locales/`.

</details>

## Sitios compatibles

| Sitio | Cuenta necesaria para ver | Estado |
| --- | --- | --- |
| TikTok | Recomendada | Probado en Windows |
| YouTube Shorts | No | Probado en Windows |
| Douyin (抖音) | No | Probado en Windows, sin iniciar sesión |
| Facebook Reels | Sí | Compatible; no se ha vuelto a probar en la versión actual |
| Instagram Reels | Sí | Experimental; aún no se ha verificado con una cuenta |

Para dar me gusta, comentar y seguir siempre tienes que haber iniciado sesión en ese sitio.

## Personalización

Bandeja → *Open settings folder* abre la carpeta de configuración:

| Archivo | Para qué sirve |
| --- | --- |
| `settings.json` | Todas las opciones, incluidos los atajos, los tamaños, `ambient_fps`, la página de inicio de cada sitio (`start_urls`) y parámetros adicionales de WebView2 en Windows (`webview_args`) |
| `user.css` | Tu propio CSS, aplicado a todos los sitios compatibles |
| `user.js` | Tu propio JavaScript, ejecutado en todos los sitios compatibles |

Reinicia la aplicación después de editar estos archivos. Ejemplo de `user.css`:

```css
:root { --nr-sheet-height: 75vh; }                         /* height of the comment bottom sheet */
#nr-bar button { background: rgba(254, 44, 85, .85); }     /* recolour the floating controls */
```

## Preguntas frecuentes

**¿Es una aplicación oficial?**
No. Need Reels es un proyecto independiente de código abierto. No está afiliado a
TikTok/Douyin/ByteDance, Google/YouTube ni Meta/Facebook/Instagram, ni cuenta con su
respaldo o patrocinio. Solo muestra esos sitios web y añade controles locales encima. El
uso que hagas de cada sitio sigue sujeto a las condiciones de ese sitio.

**¿Descarga vídeos o quita anuncios?**
No descarga vídeos. En TikTok puede saltar los clips patrocinados: esta opción está activada por
defecto y se puede desactivar en Ajustes. Todo lo demás de los sitios se muestra tal como es.

**¿Está segura mi contraseña?**
Inicias sesión en el sitio web real dentro de la aplicación. Need Reels no lee ni guarda tu
contraseña; la sesión se queda en el perfil de navegador propio de la aplicación, en tu
ordenador.

**No me deja iniciar sesión con Google o Facebook. ¿Qué puedo hacer?**
Algunos sitios rechazan esos botones dentro de navegadores integrados. Inicia sesión con un
código QR o con teléfono / correo electrónico.

**¿Por qué el mezclador de volumen de Windows muestra "Microsoft Edge WebView2"?**
La aplicación reproduce el vídeo con el webview del sistema, y Windows le pone ese nombre
al sonido. No se puede cambiar desde la aplicación.

**Los clips no se reproducen en Linux.**
Instala los códecs H.264/AAC de GStreamer (consulta [Descarga](#descarga)).

**Un gesto o el fondo ha dejado de funcionar.**
Cada sitio es compatible gracias a la estructura actual de su página. Cuando un sitio
cambia de diseño, una función puede fallar hasta que se actualice la aplicación. Por favor,
[abre una incidencia](https://github.com/needsleeps/need-reels/issues).

## Compilar desde el código fuente y contribuir

Las instrucciones de compilación, la estructura del código y el proceso de publicación
están en el [README en inglés](../README.md#build-from-source).

- ¿Has encontrado un problema? [Abre una incidencia](https://github.com/needsleeps/need-reels/issues)
  e indica qué sitio, qué sistema y qué versión de la aplicación.
- ¿Quieres corregir una traducción? Edita el archivo de tu idioma en
  `src-tauri/inject/locales/`.
- Si Need Reels te resulta útil, una ⭐ en GitHub ayuda a que otras personas lo encuentren.

## Licencia

[MIT](../LICENSE)
