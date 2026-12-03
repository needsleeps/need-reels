<div align="center">

<img src="../src-tauri/icons/128x128.png" width="96" height="96" alt="Icône de Need Reels">

# Need Reels

**Une application de bureau légère pour TikTok, YouTube Shorts, Facebook Reels, Instagram Reels et Douyin.**

Regardez des vidéos courtes dans une petite fenêtre à part, avec des gestes de balayage,
le mode toujours au premier plan, le clic traversant et 30 langues d'interface. Gratuit et
open source, pour Windows, macOS et Linux.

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
**Français** ·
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

### [⬇ Télécharger la dernière version](https://github.com/needsleeps/need-reels/releases/latest)

</div>

| Fil en mode portrait avec raccourcis épinglés | Paramètres |
| --- | --- |
| ![Need Reels affichant un fil de vidéos courtes dans une fenêtre en mode portrait](images/main.jpg) | ![Fenêtre des paramètres de Need Reels](images/settings.jpg) |

## Sommaire

- [Pourquoi Need Reels](#pourquoi-need-reels)
- [Téléchargement](#téléchargement)
- [Démarrage rapide](#démarrage-rapide)
- [Gestes](#gestes)
- [Fonctionnalités](#fonctionnalités)
- [Sites pris en charge](#sites-pris-en-charge)
- [Personnalisation](#personnalisation)
- [FAQ](#faq)
- [Compiler depuis les sources et contribuer](#compiler-depuis-les-sources-et-contribuer)

## Pourquoi Need Reels

- **Une seule petite fenêtre pour cinq sites.** TikTok, YouTube Shorts, Facebook Reels,
  Instagram Reels et Douyin. On passe de l'un à l'autre en un clic, avec les mêmes
  paramètres pour tous.
- **Conçu pour rester à côté de votre travail ou de votre jeu.** Disposition portrait
  (téléphone), toujours au premier plan, opacité réglable et clic traversant pour que la
  souris passe à travers la fenêtre.
- **Rien que la vidéo.** Les menus, les barres latérales et les barres de défilement du
  site sont masqués ; le clip et ses commentaires occupent toute la fenêtre, bord à bord.
- **Petit et léger.** Quelques mégaoctets à télécharger. L'application utilise le webview
  déjà fourni avec votre système au lieu d'embarquer un navigateur complet.
- **À vous de le modifier.** Vos propres CSS et JavaScript, des raccourcis clavier
  configurables, une licence MIT.

## Téléchargement

Récupérez le fichier qui correspond à votre système dans la
[dernière version](https://github.com/needsleeps/need-reels/releases/latest) :

| Système | Fichier |
| --- | --- |
| Windows 10/11 (64 bits) | `Need.Reels_x.y.z_x64-setup.exe` (ou le `.msi`) |
| macOS, Apple Silicon | `Need.Reels_x.y.z_aarch64.dmg` |
| macOS, Intel | `Need.Reels_x.y.z_x64.dmg` |
| Linux (64 bits) | `.AppImage`, `.deb` ou `.rpm` |

- **Windows** est le système sur lequel l'application est développée et testée. Il faut le
  runtime WebView2, déjà présent dans Windows 11 ; s'il manque, l'installateur le
  télécharge.
- Les paquets **macOS et Linux** sont générés automatiquement, mais le mainteneur ne les a
  pas encore essayés. Merci de [signaler](https://github.com/needsleeps/need-reels/issues)
  ce qui fonctionne et ce qui ne fonctionne pas.
- **Linux** a besoin des codecs GStreamer pour H.264/AAC pour lire les clips (par exemple
  `gstreamer1.0-libav` et `gstreamer1.0-plugins-good` sous Debian/Ubuntu).
- Les paquets ne sont pas signés. Windows SmartScreen peut demander une confirmation. Sous
  macOS, lancez une fois `xattr -cr "/Applications/Need Reels.app"` si l'application est
  signalée comme endommagée.
- Les mises à jour sont téléchargées dans l'application et vérifiées avec la clé de
  signature du projet.
- La version 0.1.0 ne pouvait pas lire les clips TikTok ni Douyin. Utilisez la version
  0.1.1 ou une version plus récente.

## Démarrage rapide

1. Installez et ouvrez Need Reels.
2. Connectez-vous au site que vous voulez regarder. Douyin et YouTube Shorts fonctionnent
   aussi sans compte. L'application garde son propre profil de navigation, séparé de celui
   de votre navigateur.
3. Cliquez sur le bouton rond flottant pour ouvrir les commandes. Faites-le glisser pour le
   déplacer.
4. Ouvrez les **Paramètres** (icône de curseurs) pour changer de site, changer de langue,
   activer ou désactiver des fonctionnalités et choisir jusqu'à 8 **raccourcis épinglés**
   qui restent à côté du bouton flottant.
5. Faites glisser un clip vers le haut ou vers le bas pour passer au suivant ou au
   précédent. Double-cliquez pour aimer.

## Gestes

Utilisez la souris (cliquer et faire glisser) ou l'écran tactile.

| Geste | Action |
| --- | --- |
| Glisser vers le haut / le bas | Clip suivant / précédent |
| Centre → gauche | Masquer les menus du site |
| Bord gauche → centre | Afficher les menus du site |
| Centre → droite | Ouvrir le profil du créateur dans une fenêtre superposée |
| Bord droit → centre | Ouvrir les commentaires |
| Balayer vers la gauche dans le profil superposé | Le fermer |
| Double-cliquer sur un clip | Aimer (ne retire jamais le « J'aime ») |

## Fonctionnalités

**Lecture**

- Cinq sites dans une seule application ; on change depuis les commandes, la fenêtre des
  paramètres ou la zone de notification.
- Disposition paysage ou portrait (téléphone) ; chacune garde sa propre taille de fenêtre.
- Le lecteur et les commentaires remplissent la fenêtre. Dans une fenêtre étroite, les
  commentaires s'ouvrent dans un panneau en bas, par-dessus le clip, au lieu d'écraser le
  lecteur.
- Fond d'ambiance flouté tiré du clip en cours de lecture, à la place de bandes grises
  unies.
- Lecture automatique du clip suivant.
- Passe les clips sponsorisés sur TikTok (activé par défaut ; désactivable dans les
  Paramètres).
- Les profils s'ouvrent dans une fenêtre superposée : le fil reste exactement où il était.
- Les clips se mettent en pause quand la fenêtre est réduite dans la zone de notification.

**Fenêtre**

- Toujours au premier plan, barre de titre masquée, opacité réglable (Windows) et clic
  traversant.
- Déplacer une fenêtre sans barre de titre : faites glisser la bande de 22 px en haut, la
  poignée des commandes flottantes, ou maintenez `Alt` et faites glisser n'importe où.
- Raccourcis globaux : `Ctrl+Alt+Shift+X` pour le clic traversant, `Ctrl+Alt+Shift+H` pour
  afficher/masquer (tous deux configurables).
- Menu de la zone de notification avec tous les interrupteurs, la navigation et la
  recherche de mises à jour.

**Interface**

- Commandes rondes flottantes à placer où vous voulez ; la position est mémorisée.
- Jusqu'à 8 raccourcis épinglés à côté du bouton flottant, en colonne ou en ligne.
- Fenêtre des paramètres en **30 langues**, selon la langue du système ou celle de votre
  choix, avec affichage de droite à gauche pour l'arabe, le persan et l'hébreu.
- Barres de défilement masquées ; les pages défilent toujours normalement.
- « Ne pas déranger » pour Facebook : coupe les sons de notification et masque les onglets
  de discussion et les pop-ups, tout en gardant le son du clip.

**Ouvert et sûr**

- Mises à jour automatiques signées depuis GitHub Releases.
- Les sites de vidéo ne peuvent appeler qu'une seule commande validée de l'application.
  Ils n'ont accès ni à vos fichiers, ni au système de mise à jour, ni à quoi que ce soit
  d'autre.
- Pas de compte auprès de ce projet, pas de statistiques d'utilisation, pas de publicité
  ajoutée par l'application.

<details>
<summary><b>Langues de l'interface (30)</b></summary>

English, ไทย, 日本語, 简体中文, 繁體中文, 한국어, Tiếng Việt, Bahasa Indonesia, Bahasa Melayu,
Filipino, हिन्दी, বাংলা, Español, Português, Français, Italiano, Deutsch, Nederlands,
Svenska, Русский, Українська, Polski, Čeština, Română, Magyar, Ελληνικά, Türkçe, العربية,
فارسی, עברית.

La plupart des traductions ont été faites avec l'aide de la traduction automatique et n'ont
pas été relues par des locuteurs natifs. Les corrections sont les bienvenues : les fichiers
se trouvent dans `src-tauri/inject/locales/`.

</details>

## Sites pris en charge

| Site | Compte nécessaire pour regarder | État |
| --- | --- | --- |
| TikTok | Recommandé | Testé sous Windows |
| YouTube Shorts | Non | Testé sous Windows |
| Douyin (抖音) | Non | Testé sous Windows, sans connexion |
| Facebook Reels | Oui | Pris en charge ; pas retesté sur la version actuelle |
| Instagram Reels | Oui | Expérimental ; pas encore vérifié avec un compte |

Pour aimer, commenter et s'abonner, il faut toujours être connecté sur le site concerné.

## Personnalisation

Zone de notification → *Open settings folder* ouvre le dossier de configuration :

| Fichier | Rôle |
| --- | --- |
| `settings.json` | Toutes les options, y compris les raccourcis, les tailles, `ambient_fps`, la page de démarrage de chaque site (`start_urls`) et des options WebView2 supplémentaires sous Windows (`webview_args`) |
| `user.css` | Votre propre CSS, appliqué à tous les sites pris en charge |
| `user.js` | Votre propre JavaScript, exécuté sur tous les sites pris en charge |

Redémarrez l'application après avoir modifié ces fichiers. Exemple de `user.css` :

```css
:root { --nr-sheet-height: 75vh; }                         /* height of the comment bottom sheet */
#nr-bar button { background: rgba(254, 44, 85, .85); }     /* recolour the floating controls */
```

## FAQ

**Est-ce une application officielle ?**
Non. Need Reels est un projet open source indépendant. Il n'est ni affilié à
TikTok/Douyin/ByteDance, Google/YouTube ou Meta/Facebook/Instagram, ni approuvé ou
sponsorisé par eux. Il se contente d'afficher ces sites web et d'ajouter des commandes
locales par-dessus. Votre utilisation de chaque site reste soumise aux conditions de ce
site.

**Est-ce qu'elle télécharge les vidéos ou supprime les publicités ?**
Elle ne télécharge pas les vidéos. Sur TikTok, elle peut passer les clips sponsorisés : cette
option est activée par défaut et peut être désactivée dans les Paramètres. Tout le reste des
sites est affiché tel quel.

**Mon mot de passe est-il en sécurité ?**
Vous vous connectez sur le vrai site web, dans l'application. Need Reels ne lit pas et
n'enregistre pas votre mot de passe ; la session reste dans le profil de navigation propre
à l'application, sur votre ordinateur.

**La connexion avec Google ou Facebook est refusée. Que faire ?**
Certains sites refusent ces boutons dans les navigateurs intégrés. Connectez-vous plutôt
avec un QR code ou par téléphone / e-mail.

**Pourquoi le mélangeur de volume de Windows affiche-t-il « Microsoft Edge WebView2 » ?**
L'application lit la vidéo avec le webview du système, et Windows donne ce nom au son. Il
est impossible de le renommer depuis l'application.

**Les clips ne se lisent pas sous Linux.**
Installez les codecs GStreamer H.264/AAC (voir [Téléchargement](#téléchargement)).

**Un geste ou le fond d'ambiance ne fonctionne plus.**
La prise en charge de chaque site repose sur la structure actuelle de ses pages. Quand un
site change de présentation, une fonctionnalité peut cesser de marcher jusqu'à la mise à
jour de l'application. Merci
d'[ouvrir un ticket](https://github.com/needsleeps/need-reels/issues).

## Compiler depuis les sources et contribuer

Les instructions de compilation, l'organisation du code et le processus de publication se
trouvent dans le [README en anglais](../README.md#build-from-source).

- Vous avez trouvé un problème ? [Ouvrez un ticket](https://github.com/needsleeps/need-reels/issues)
  et précisez le site, le système et la version de l'application.
- Vous voulez corriger une traduction ? Modifiez le fichier de votre langue dans
  `src-tauri/inject/locales/`.
- Si Need Reels vous est utile, une ⭐ sur GitHub aide d'autres personnes à le trouver.

## Licence

[MIT](../LICENSE)
