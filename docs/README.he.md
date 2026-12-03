<div align="center" dir="rtl">

<img src="../src-tauri/icons/128x128.png" width="96" height="96" alt="הסמל של Need Reels">

# Need Reels

**אפליקציית שולחן עבודה קלה ל-TikTok, YouTube Shorts, Facebook Reels, Instagram Reels ו-Douyin.**

צפו בסרטונים קצרים בחלון קטן משלהם, עם מחוות גרירה, מצב תמיד עליון,
העברת לחיצות ו-30 שפות ממשק. חינמית ובקוד פתוח, ל-Windows, macOS ו-Linux.

[![Latest release](https://img.shields.io/github/v/release/needsleeps/need-reels?label=release&color=00b8d4)](https://github.com/needsleeps/need-reels/releases/latest)
[![Downloads](https://img.shields.io/github/downloads/needsleeps/need-reels/total?color=00b8d4)](https://github.com/needsleeps/need-reels/releases)
[![Build](https://img.shields.io/github/actions/workflow/status/needsleeps/need-reels/release.yml?label=build)](https://github.com/needsleeps/need-reels/actions/workflows/release.yml)
[![License: MIT](https://img.shields.io/github/license/needsleeps/need-reels?color=2a2d34)](../LICENSE)
![Platforms](https://img.shields.io/badge/platform-Windows%20%7C%20macOS%20%7C%20Linux-2a2d34)

<!-- LANGS:START -->
[English](../README.md) · [ไทย](README.th.md) · [日本語](README.ja.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [한국어](README.ko.md) · [Tiếng Việt](README.vi.md) · [Bahasa Indonesia](README.id.md) · [Bahasa Melayu](README.ms.md) · [Filipino](README.fil.md)<br>
[हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [Español](README.es.md) · [Português](README.pt.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Deutsch](README.de.md) · [Nederlands](README.nl.md) · [Svenska](README.sv.md) · [Русский](README.ru.md)<br>
[Українська](README.uk.md) · [Polski](README.pl.md) · [Čeština](README.cs.md) · [Română](README.ro.md) · [Magyar](README.hu.md) · [Ελληνικά](README.el.md) · [Türkçe](README.tr.md) · [العربية](README.ar.md) · [فارسی](README.fa.md) · **עברית**
<!-- LANGS:END -->

### [⬇ הורדת הגרסה האחרונה](https://github.com/needsleeps/need-reels/releases/latest)

</div>

<div dir="rtl">

| פיד לאורך עם לחצני קיצור מוצמדים | הגדרות |
| --- | --- |
| ![Need Reels מציגה פיד של סרטונים קצרים בחלון לאורך](images/main.jpg) | ![חלון ההגדרות של Need Reels](images/settings.jpg) |

## תוכן עניינים

- [למה Need Reels](#למה-need-reels)
- [הורדה](#הורדה)
- [התחלה מהירה](#התחלה-מהירה)
- [מחוות](#מחוות)
- [תכונות](#תכונות)
- [אתרים נתמכים](#אתרים-נתמכים)
- [התאמה אישית](#התאמה-אישית)
- [שאלות נפוצות](#שאלות-נפוצות)
- [בנייה מקוד המקור ותרומה](#בנייה-מקוד-המקור-ותרומה)

## למה Need Reels

- **חלון קטן אחד לחמישה אתרים.** TikTok, YouTube Shorts, Facebook Reels, Instagram
  Reels ו-Douyin. עוברים ביניהם בלחיצה אחת, וההגדרות משותפות לכולם.
- **נבנתה כדי לשבת לצד העבודה או המשחק.** פריסה לאורך (טלפון), תמיד עליון, אטימות
  מתכווננת והעברת לחיצות, כך שהעכבר עובר דרך החלון.
- **רק הסרטון.** התפריטים, סרגלי הצד ופסי הגלילה של האתר מוסתרים. הקליפ והתגובות שלו
  ממלאים את החלון מקצה לקצה.
- **קטנה וקלה.** ההורדה שוקלת כמה מגה-בייט. היא משתמשת ב-webview שכבר קיים במערכת שלכם
  במקום להביא איתה דפדפן שלם.
- **אפשר לשנות אותה כרצונכם.** CSS ו-JavaScript משלכם, קיצורי מקשים שניתנים לשינוי, רישיון MIT.

## הורדה

הורידו את הקובץ שמתאים למערכת שלכם מתוך
[הגרסה האחרונה](https://github.com/needsleeps/need-reels/releases/latest):

| מערכת | קובץ |
| --- | --- |
| Windows 10/11 (64 סיביות) | `Need.Reels_x.y.z_x64-setup.exe` (או קובץ ה-`.msi`) |
| macOS, Apple Silicon | `Need.Reels_x.y.z_aarch64.dmg` |
| macOS, Intel | `Need.Reels_x.y.z_x64.dmg` |
| Linux (64 סיביות) | `.AppImage`, `.deb` או `.rpm` |

- **Windows** היא המערכת שעליה האפליקציה מפותחת ונבדקת. נדרש WebView2 runtime, שכבר קיים
  ב-Windows 11. אם הוא חסר, תוכנית ההתקנה מורידה אותו.
- החבילות ל-**macOS ול-Linux** נבנות אוטומטית, אבל המתחזק עדיין לא הריץ אותן. נשמח אם
  [תדווחו](https://github.com/needsleeps/need-reels/issues) מה עובד ומה לא.
- ב-**Linux** צריך את מקודדי GStreamer ל-H.264/AAC כדי לנגן קליפים (למשל
  `gstreamer1.0-libav` ו-`gstreamer1.0-plugins-good` ב-Debian/Ubuntu).
- החבילות אינן חתומות בחתימת קוד. ייתכן ש-Windows SmartScreen יבקש אישור. ב-macOS, אם
  המערכת מדווחת שהאפליקציה פגומה, הריצו פעם אחת `xattr -cr "/Applications/Need Reels.app"`.
- העדכונים יורדים בתוך האפליקציה ומאומתים מול מפתח החתימה של הפרויקט.
- גרסה 0.1.0 לא הצליחה לנגן קליפים של TikTok או Douyin. השתמשו בגרסה 0.1.1 או חדשה יותר.

## התחלה מהירה

1. התקינו ופתחו את Need Reels.
2. התחברו לאתר שבו אתם רוצים לצפות. Douyin ו-YouTube Shorts פועלים גם בלי חשבון.
   לאפליקציה יש פרופיל דפדפן משלה, נפרד מהדפדפן שלכם.
3. לחצו על הלחצן העגול הצף כדי לפתוח את הפקדים. גררו אותו כדי להזיז אותו.
4. פתחו את **הגדרות** (סמל המחוונים) כדי להחליף אתר, לשנות שפה, להפעיל ולכבות תכונות
   ולבחור עד 8 **לחצני קיצור מוצמדים** שנשארים ליד הלחצן הצף.
5. גררו למעלה או למטה על קליפ כדי לעבור לבא או לקודם. לחיצה כפולה נותנת לייק.

## מחוות

השתמשו בעכבר (לחיצה וגרירה) או במגע.

| מחווה | פעולה |
| --- | --- |
| גרירה למעלה / למטה | הקליפ הבא / הקודם |
| גרירה ממרכז החלון שמאלה | הסתרת תפריטי האתר |
| גרירה מהקצה השמאלי אל המרכז | הצגת תפריטי האתר |
| גרירה ממרכז החלון ימינה | פתיחת הפרופיל של היוצר בחלון שכבה |
| גרירה מהקצה הימני אל המרכז | פתיחת התגובות |
| החלקה שמאלה בתוך חלון הפרופיל | סגירתו |
| לחיצה כפולה על קליפ | לייק (אף פעם לא מבטלת לייק) |

## תכונות

**צפייה**

- חמישה אתרים באפליקציה אחת. עוברים ביניהם מהפקדים, מחלון ההגדרות או ממגש המערכת.
- פריסה לרוחב או לאורך (טלפון). כל אחת זוכרת את גודל החלון שלה.
- הנגן והתגובות ממלאים את החלון. בחלונות צרים התגובות נפתחות כגיליון תחתון מעל הקליפ
  במקום לדחוס את הנגן.
- רקע מטושטש שנלקח מהקליפ המתנגן, במקום פסים אפורים חלקים.
- ניגון אוטומטי של הקליפ הבא.
- פרופילים נפתחים בחלון שכבה, כך שהפיד נשאר בדיוק באותו מקום.
- הקליפים מושהים כשהחלון מוסתר במגש המערכת.

**חלון**

- תמיד עליון, שורת כותרת מוסתרת, אטימות מתכווננת (Windows) והעברת לחיצות.
- הזזת חלון בלי שורת כותרת: גררו את הרצועה העליונה בגובה 22 px, את הידית שבפקדים הצפים,
  או החזיקו את `Alt` וגררו מכל מקום.
- קיצורים גלובליים: `Ctrl+Alt+Shift+X` להעברת לחיצות, `Ctrl+Alt+Shift+H` להצגה/הסתרה
  (שניהם ניתנים לשינוי).
- תפריט במגש המערכת עם כל המתגים, הניווט ובדיקת העדכונים.

**ממשק**

- פקדים עגולים צפים שאפשר למקם בכל מקום. המיקום נשמר.
- עד 8 לחצני קיצור מוצמדים ליד הלחצן הצף, בעמודה או בשורה.
- חלון הגדרות ב-**30 שפות**, לפי שפת המערכת או לפי בחירתכם, עם פריסה מימין לשמאל
  לערבית, לפרסית ולעברית.
- פסי גלילה מוסתרים. הדפים עדיין נגללים כרגיל.
- מצב "נא לא להפריע" ל-Facebook: משתיק צלילי התראות ומסתיר לשוניות צ'אט וחלונות קופצים,
  בלי לפגוע בצליל של הקליפ.

**פתוחה ובטוחה**

- עדכונים אוטומטיים חתומים מ-GitHub Releases.
- אתרי הווידאו יכולים לקרוא לפקודה אחת בלבד באפליקציה, והיא נבדקת. אין להם גישה לקבצים
  שלכם, למנגנון העדכון או לכל דבר אחר.
- אין חשבון בפרויקט הזה, אין אנליטיקה, והאפליקציה לא מוסיפה פרסומות.

<details>
<summary><b>שפות הממשק (30)</b></summary>

English, ไทย, 日本語, 简体中文, 繁體中文, 한국어, Tiếng Việt, Bahasa Indonesia, Bahasa Melayu,
Filipino, हिन्दी, বাংলা, Español, Português, Français, Italiano, Deutsch, Nederlands,
Svenska, Русский, Українська, Polski, Čeština, Română, Magyar, Ελληνικά, Türkçe, العربية,
فارسی, עברית.

רוב התרגומים נעשו בעזרת תרגום מכונה ולא נבדקו על ידי דוברי השפה.
תיקונים יתקבלו בברכה: הקבצים נמצאים ב-`src-tauri/inject/locales/`.

</details>

## אתרים נתמכים

| אתר | האם צריך חשבון כדי לצפות | מצב |
| --- | --- | --- |
| TikTok | מומלץ | נבדק ב-Windows |
| YouTube Shorts | לא | נבדק ב-Windows |
| Douyin (抖音) | לא | נבדק ב-Windows, בלי התחברות |
| Facebook Reels | כן | נתמך; לא נבדק שוב בגרסה הנוכחית |
| Instagram Reels | כן | ניסיוני; עדיין לא אומת עם חשבון |

כדי לתת לייק, להגיב ולעקוב תמיד צריך להיות מחוברים לאותו אתר.

## התאמה אישית

מגש המערכת ← *Open settings folder* פותח את תיקיית התצורה:

| קובץ | מטרה |
| --- | --- |
| `settings.json` | כל האפשרויות, כולל קיצורים, גדלים, `ambient_fps`, דף הפתיחה של כל אתר (`start_urls`) ומתגי WebView2 נוספים ב-Windows (`webview_args`) |
| `user.css` | CSS משלכם, שחל על כל אתר נתמך |
| `user.js` | JavaScript משלכם, שרץ בכל אתר נתמך |

הפעילו מחדש את האפליקציה אחרי עריכת הקבצים האלה. דוגמה ל-`user.css`:

```css
:root { --nr-sheet-height: 75vh; }                         /* height of the comment bottom sheet */
#nr-bar button { background: rgba(254, 44, 85, .85); }     /* recolour the floating controls */
```

## שאלות נפוצות

**האם זו אפליקציה רשמית?**
לא. Need Reels היא פרויקט קוד פתוח עצמאי. היא אינה קשורה ל-TikTok/Douyin/ByteDance,
ל-Google/YouTube או ל-Meta/Facebook/Instagram, ואינה מאושרת או ממומנת על ידן. היא רק
מציגה את האתרים האלה ומוסיפה מעליהם פקדים מקומיים. השימוש שלכם בכל אתר עדיין כפוף
לתנאים של אותו אתר.

**האם היא מורידה סרטונים או מסירה פרסומות?**
לא. היא מציגה את האתרים כמו שהם ומשנה רק את הפריסה ואת הפקדים.

**האם הסיסמה שלי בטוחה?**
אתם מתחברים באתר האמיתי בתוך האפליקציה. Need Reels לא קוראת ולא שומרת את הסיסמה שלכם.
ההתחברות נשארת בפרופיל הדפדפן של האפליקציה, במחשב שלכם.

**ההתחברות עם Google או Facebook נדחית. מה אפשר לעשות?**
יש אתרים שחוסמים את הלחצנים האלה בדפדפנים מוטמעים. התחברו במקום זאת עם קוד QR או עם
טלפון / אימייל.

**למה במערבל עוצמת הקול של Windows מופיע "Microsoft Edge WebView2"?**
האפליקציה מנגנת וידאו דרך ה-webview של המערכת, ו-Windows קורא לצליל על שמו. אי אפשר
לשנות את השם מתוך האפליקציה.

**הקליפים לא מתנגנים ב-Linux.**
התקינו את מקודדי GStreamer ל-H.264/AAC (ראו [הורדה](#הורדה)).

**מחווה או הרקע הפסיקו לעבוד.**
התמיכה בכל אתר נשענת על מבנה הדף הנוכחי שלו. כשאתר מעוצב מחדש, תכונה יכולה להישבר עד
שהאפליקציה תתעדכן. אנא
[פתחו issue](https://github.com/needsleeps/need-reels/issues).

## בנייה מקוד המקור ותרומה

הוראות הבנייה, מבנה הקוד ותהליך השחרור נמצאים
ב-[README באנגלית](../README.md#build-from-source).

- מצאתם בעיה? [פתחו issue](https://github.com/needsleeps/need-reels/issues) וכתבו באיזה
  אתר, באיזו מערכת ובאיזו גרסה של האפליקציה.
- רוצים לתקן תרגום? ערכו את הקובץ של השפה שלכם ב-`src-tauri/inject/locales/`.
- אם Need Reels שימושית לכם, ⭐ ב-GitHub עוזר לאנשים אחרים למצוא אותה.

## רישיון

[MIT](../LICENSE)

</div>
