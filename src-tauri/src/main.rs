#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

#[cfg(windows)]
mod audio_name;
mod settings;

use std::{collections::HashMap, fs, path::PathBuf, sync::Mutex};

use settings::{is_allowed_url, Settings, FLAGS, PLATFORMS};
use tauri::{
    menu::{CheckMenuItem, CheckMenuItemBuilder, MenuBuilder, MenuItemBuilder, SubmenuBuilder},
    tray::{MouseButton, MouseButtonState, TrayIconBuilder, TrayIconEvent},
    AppHandle, LogicalSize, Manager, PhysicalPosition, WebviewUrl, WebviewWindow, WebviewWindowBuilder, WindowEvent, Wry,
};

const INJECT: &str = include_str!("../inject/inject.js");

/// UI translations injected with the page script. English is built in and Thai is inline in
/// `inject.js`; keep this list in step with `settings::LANGUAGES`.
const LOCALES: &[(&str, &str)] = &[
    ("ja", include_str!("../inject/locales/ja.json")),
    ("zh", include_str!("../inject/locales/zh.json")),
    ("zh-TW", include_str!("../inject/locales/zh-TW.json")),
    ("ko", include_str!("../inject/locales/ko.json")),
    ("vi", include_str!("../inject/locales/vi.json")),
    ("id", include_str!("../inject/locales/id.json")),
    ("ms", include_str!("../inject/locales/ms.json")),
    ("fil", include_str!("../inject/locales/fil.json")),
    ("hi", include_str!("../inject/locales/hi.json")),
    ("bn", include_str!("../inject/locales/bn.json")),
    ("es", include_str!("../inject/locales/es.json")),
    ("pt", include_str!("../inject/locales/pt.json")),
    ("fr", include_str!("../inject/locales/fr.json")),
    ("it", include_str!("../inject/locales/it.json")),
    ("de", include_str!("../inject/locales/de.json")),
    ("nl", include_str!("../inject/locales/nl.json")),
    ("sv", include_str!("../inject/locales/sv.json")),
    ("ru", include_str!("../inject/locales/ru.json")),
    ("uk", include_str!("../inject/locales/uk.json")),
    ("pl", include_str!("../inject/locales/pl.json")),
    ("cs", include_str!("../inject/locales/cs.json")),
    ("ro", include_str!("../inject/locales/ro.json")),
    ("hu", include_str!("../inject/locales/hu.json")),
    ("el", include_str!("../inject/locales/el.json")),
    ("tr", include_str!("../inject/locales/tr.json")),
    ("ar", include_str!("../inject/locales/ar.json")),
    ("fa", include_str!("../inject/locales/fa.json")),
    ("he", include_str!("../inject/locales/he.json")),
];

/// `window.__NR_I18N__={...};` built once from `LOCALES`. A broken file is skipped.
fn i18n_script() -> &'static str {
    static SCRIPT: std::sync::OnceLock<String> = std::sync::OnceLock::new();
    SCRIPT.get_or_init(|| {
        let mut all = serde_json::Map::new();
        for (code, json) in LOCALES {
            if let Ok(v @ serde_json::Value::Object(_)) = serde_json::from_str(json) {
                all.insert((*code).to_string(), v);
            }
        }
        format!("window.__NR_I18N__={};", serde_json::Value::Object(all))
    })
}
const OPACITY_STEPS: &[u8] = &[100, 90, 80, 70, 60, 50, 40, 30];
const MAIN: &str = "main";
const PEEK: &str = "peek";
const PAGE_GUARD: &str = r"if(window.top!==window||!/(^|\.)(tiktok|youtube|facebook|instagram|douyin)\.com$/.test(location.hostname))return;";

struct AppState {
    dir: PathBuf,
    settings: Mutex<Settings>,
    checks: Mutex<HashMap<String, CheckMenuItem<Wry>>>,
    /// Where the page's click-through shortcut button is (x, y, w, h in CSS px of the main
    /// window), so it can stay clickable while the rest of the window lets clicks through.
    ct_rect: Mutex<Option<(f64, f64, f64, f64)>>,
    /// True while the cursor is over that button and the window accepts clicks again.
    ct_hot: std::sync::atomic::AtomicBool,
}

fn snapshot(app: &AppHandle) -> Settings {
    app.state::<AppState>().settings.lock().unwrap().clone()
}

// ------------------------------------------------------------------ page script

/// Script injected before the page's own scripts: settings + Need Reels UI + optional
/// `user.css` / `user.js` from the config directory.
fn init_script(app: &AppHandle, peek: bool) -> String {
    let st = app.state::<AppState>();
    let boot = st.settings.lock().unwrap().page_json(peek);
    let mut out = format!("window.__NR_BOOT__={boot};\n{}\n{INJECT}\n", i18n_script());
    if let Ok(css) = fs::read_to_string(st.dir.join("user.css")) {
        if !css.trim().is_empty() {
            let css = serde_json::to_string(&css).unwrap_or_default();
            out.push_str(&format!(
                "(()=>{{{PAGE_GUARD}try{{const s=new CSSStyleSheet();s.replaceSync({css});\
                 document.adoptedStyleSheets=[...document.adoptedStyleSheets,s]}}catch(e){{console.error('[Need Reels user.css]',e)}}}})();\n"
            ));
        }
    }
    if let Ok(js) = fs::read_to_string(st.dir.join("user.js")) {
        if !js.trim().is_empty() {
            out.push_str(&format!(
                "(()=>{{{PAGE_GUARD}try{{\n{js}\n}}catch(e){{console.error('[Need Reels user.js]',e)}}}})();\n"
            ));
        }
    }
    out
}

fn eval(app: &AppHandle, label: &str, js: &str) {
    if let Some(w) = app.get_webview_window(label) {
        let _ = w.eval(js);
    }
}

fn push_page(app: &AppHandle, s: &Settings) {
    for (label, peek) in [(MAIN, false), (PEEK, true)] {
        eval(
            app,
            label,
            &format!("window.__NR__&&window.__NR__.apply({})", s.page_json(peek)),
        );
    }
}

// ------------------------------------------------------------------ native window tweaks

#[cfg(windows)]
fn set_opacity(w: &WebviewWindow, pct: u8) {
    use std::ffi::c_void;
    #[link(name = "user32")]
    extern "system" {
        fn GetWindowLongW(hwnd: *mut c_void, index: i32) -> i32;
        fn SetWindowLongW(hwnd: *mut c_void, index: i32, value: i32) -> i32;
        fn SetLayeredWindowAttributes(hwnd: *mut c_void, key: u32, alpha: u8, flags: u32) -> i32;
    }
    const GWL_EXSTYLE: i32 = -20;
    const WS_EX_LAYERED: i32 = 0x0008_0000;
    const LWA_ALPHA: u32 = 2;
    let Ok(hwnd) = w.hwnd() else { return };
    let hwnd = hwnd.0 as *mut c_void;
    let alpha = (u32::from(pct.clamp(20, 100)) * 255 / 100) as u8;
    unsafe {
        let ex = GetWindowLongW(hwnd, GWL_EXSTYLE);
        if ex & WS_EX_LAYERED == 0 {
            SetWindowLongW(hwnd, GWL_EXSTYLE, ex | WS_EX_LAYERED);
        }
        SetLayeredWindowAttributes(hwnd, 0, alpha, LWA_ALPHA);
    }
}

#[cfg(not(windows))]
fn set_opacity(_w: &WebviewWindow, _pct: u8) {
    // Whole-window opacity is implemented for Windows only so far.
}

/// Click-through and opacity share the layered-window style on Windows, so they are
/// always applied together, in this order.
fn apply_click_and_opacity(app: &AppHandle, s: &Settings) {
    app.state::<AppState>().ct_hot.store(false, std::sync::atomic::Ordering::Relaxed);
    for label in [MAIN, PEEK] {
        if let Some(w) = app.get_webview_window(label) {
            let _ = w.set_ignore_cursor_events(s.click_through);
            set_opacity(&w, s.opacity);
        }
    }
}

/// Is the cursor over the page's click-through button right now?
fn cursor_on_ct_button(app: &AppHandle, w: &WebviewWindow) -> bool {
    let Some((x, y, bw, bh)) = *app.state::<AppState>().ct_rect.lock().unwrap() else { return false };
    if !w.is_visible().unwrap_or(false) {
        return false;
    }
    let (Ok(origin), Ok(scale), Ok(cur)) = (w.inner_position(), w.scale_factor(), app.cursor_position()) else {
        return false;
    };
    // A few pixels of slack so the button is easy to hit.
    let pad = 4.0;
    let left = origin.x as f64 + (x - pad) * scale;
    let top = origin.y as f64 + (y - pad) * scale;
    cur.x >= left && cur.x <= left + (bw + 2.0 * pad) * scale && cur.y >= top && cur.y <= top + (bh + 2.0 * pad) * scale
}

/// While click-through is on, nothing in the window can be clicked, including the button that
/// would turn it off. This watcher makes the window accept clicks again for as long as the
/// cursor rests on that one button.
fn watch_click_through(app: AppHandle) {
    use std::{sync::atomic::Ordering, thread, time::Duration};
    let _ = thread::Builder::new().name("click-through".into()).spawn(move || loop {
        let st = app.state::<AppState>();
        let (on, opacity) = {
            let s = st.settings.lock().unwrap();
            (s.click_through, s.opacity)
        };
        if !on {
            thread::sleep(Duration::from_millis(250));
            continue;
        }
        if let Some(w) = app.get_webview_window(MAIN) {
            let hot = cursor_on_ct_button(&app, &w);
            if st.ct_hot.swap(hot, Ordering::Relaxed) != hot {
                // Still on? The user may have switched it off since the check above.
                if st.settings.lock().unwrap().click_through {
                    let _ = w.set_ignore_cursor_events(!hot);
                    set_opacity(&w, opacity);
                }
            }
        }
        thread::sleep(Duration::from_millis(40));
    });
}

fn remember_size(s: &mut Settings, w: &WebviewWindow) {
    if w.is_maximized().unwrap_or(false)
        || w.is_minimized().unwrap_or(false)
        || w.is_fullscreen().unwrap_or(false)
    {
        return;
    }
    if let (Ok(size), Ok(scale)) = (w.inner_size(), w.scale_factor()) {
        let l = size.to_logical::<f64>(scale);
        if l.width >= 200.0 && l.height >= 200.0 {
            if s.portrait {
                s.portrait_size = (l.width, l.height);
            } else {
                s.landscape_size = (l.width, l.height);
            }
        }
    }
    if let Ok(p) = w.outer_position() {
        if s.portrait {
            s.portrait_pos = Some((p.x, p.y));
        } else {
            s.landscape_pos = Some((p.x, p.y));
        }
    }
}

/// Moves the window back to where it was left in the current layout, unless that spot is no
/// longer on any connected monitor (a screen was unplugged or rearranged).
fn restore_position(s: &Settings, w: &WebviewWindow) {
    let Some((x, y)) = (if s.portrait { s.portrait_pos } else { s.landscape_pos }) else { return };
    let Ok(monitors) = w.available_monitors() else { return };
    // The top strip is what the window is dragged by, so that is the part that must be reachable.
    let (grab_x, grab_y) = (x + 60, y + 15);
    let reachable = monitors.iter().any(|m| {
        let (p, size) = (m.position(), m.size());
        grab_x >= p.x
            && grab_x < p.x + size.width as i32
            && grab_y >= p.y
            && grab_y < p.y + size.height as i32
    });
    if reachable {
        let _ = w.set_position(PhysicalPosition::new(x, y));
    }
}

// ------------------------------------------------------------------ settings changes

fn sync_check(app: &AppHandle, id: &str, on: bool) {
    if let Some(item) = app.state::<AppState>().checks.lock().unwrap().get(id) {
        let _ = item.set_checked(on);
    }
}

fn set_flag(app: &AppHandle, key: &str, value: Option<bool>) {
    let st = app.state::<AppState>();
    let main = app.get_webview_window(MAIN);
    let (new, s) = {
        let mut s = st.settings.lock().unwrap();
        if key == "portrait" {
            if let Some(w) = &main {
                remember_size(&mut s, w);
            }
        }
        let Some(flag) = s.flag_mut(key) else { return };
        let new = value.unwrap_or(!*flag);
        *flag = new;
        s.save(&st.dir);
        (new, s.clone())
    };
    sync_check(app, key, new);

    match key {
        "portrait" => {
            if let Some(w) = &main {
                let _ = w.unmaximize();
                let (width, height) = if new { s.portrait_size } else { s.landscape_size };
                let _ = w.set_size(LogicalSize::new(width, height));
                restore_position(&s, w);
            }
        }
        "always_on_top" => {
            for label in [MAIN, PEEK] {
                if let Some(w) = app.get_webview_window(label) {
                    let _ = w.set_always_on_top(new);
                }
            }
        }
        "hide_titlebar" => {
            if let Some(w) = &main {
                let _ = w.set_decorations(!new);
                sync_peek(app);
            }
        }
        "click_through" => apply_click_and_opacity(app, &s),
        _ => {}
    }
    // Changing the frame, size or z-order rebuilds the window styles and drops the layered
    // (translucent) attribute with them, so put the opacity back - now, and once more after
    // the runtime has carried the change out on its own thread.
    if s.opacity < 100 && matches!(key, "portrait" | "always_on_top" | "hide_titlebar") {
        let (app2, opacity) = (app.clone(), s.opacity);
        let reapply = move || {
            for label in [MAIN, PEEK] {
                if let Some(w) = app2.get_webview_window(label) {
                    set_opacity(&w, opacity);
                }
            }
        };
        reapply();
        std::thread::spawn(move || {
            std::thread::sleep(std::time::Duration::from_millis(350));
            reapply();
        });
    }
    push_page(app, &s);
}

fn set_opacity_pct(app: &AppHandle, pct: u8) {
    let st = app.state::<AppState>();
    let s = {
        let mut s = st.settings.lock().unwrap();
        s.opacity = pct.clamp(20, 100);
        s.save(&st.dir);
        s.clone()
    };
    for p in OPACITY_STEPS {
        sync_check(app, &format!("op_{p}"), *p == s.opacity);
    }
    apply_click_and_opacity(app, &s);
    push_page(app, &s);
}

/// Switches the main window to another platform. All other settings stay as they are.
fn set_platform(app: &AppHandle, name: &str) {
    if !PLATFORMS.contains(&name) {
        return;
    }
    let st = app.state::<AppState>();
    let s = {
        let mut s = st.settings.lock().unwrap();
        s.platform = name.to_string();
        s.save(&st.dir);
        s.clone()
    };
    for p in PLATFORMS {
        sync_check(app, &format!("pf_{p}"), *p == name);
    }
    close_peek(app);
    if let (Some(w), Ok(url)) = (app.get_webview_window(MAIN), s.start_url().parse()) {
        let _ = w.navigate(url);
    }
}

// ------------------------------------------------------------------ windows

fn build_main(app: &AppHandle) -> tauri::Result<WebviewWindow> {
    let s = snapshot(app);
    let (width, height) = if s.portrait { s.portrait_size } else { s.landscape_size };
    let url = s
        .start_url()
        .parse()
        .unwrap_or_else(|_| "https://www.tiktok.com/foryou".parse().unwrap());
    let script = init_script(app, false);
    let builder = WebviewWindowBuilder::new(app, MAIN, WebviewUrl::External(url))
        .title("Need Reels")
        .inner_size(width, height)
        .min_inner_size(280.0, 320.0)
        .decorations(!s.hide_titlebar)
        .always_on_top(s.always_on_top)
        .initialization_script(&script);
    #[cfg(windows)]
    let builder = builder.additional_browser_args(&format!(
        "--disable-features=msWebOOUI,msPdfOOUI,msSmartScreenProtection \
         --autoplay-policy=no-user-gesture-required {}",
        s.webview_args
    ));
    let win = builder.build()?;
    restore_position(&s, &win);
    if s.opacity < 100 {
        set_opacity(&win, s.opacity);
    }
    Ok(win)
}

/// Keeps the peek window glued over the main window's content area.
fn sync_peek(app: &AppHandle) {
    if let (Some(m), Some(p)) = (app.get_webview_window(MAIN), app.get_webview_window(PEEK)) {
        if let (Ok(pos), Ok(size)) = (m.inner_position(), m.inner_size()) {
            let _ = p.set_position(pos);
            let _ = p.set_size(size);
        }
    }
}

/// Opens a profile (or any TikTok page) in a single reusable overlay window, so the feed
/// underneath keeps its exact state. Closing the overlay frees its renderer again.
/// Must not run on the main thread on Windows (window creation would deadlock).
fn open_peek(app: &AppHandle, url: &str) {
    if !is_allowed_url(url) {
        return;
    }
    let Ok(parsed) = url.parse::<tauri::Url>() else { return };
    let Some(main) = app.get_webview_window(MAIN) else { return };
    eval(app, MAIN, "window.__NR__&&window.__NR__.pause()");

    if let Some(p) = app.get_webview_window(PEEK) {
        let _ = p.navigate(parsed);
        let _ = p.set_focus();
        return;
    }
    let s = snapshot(app);
    let script = init_script(app, true);
    let builder = WebviewWindowBuilder::new(app, PEEK, WebviewUrl::External(parsed))
        .title("Need Reels")
        .decorations(false)
        .skip_taskbar(true)
        .always_on_top(s.always_on_top)
        .initialization_script(&script);
    #[cfg(windows)]
    let builder = builder.additional_browser_args(&format!(
        "--disable-features=msWebOOUI,msPdfOOUI,msSmartScreenProtection \
         --autoplay-policy=no-user-gesture-required {}",
        s.webview_args
    ));
    let builder = match builder.parent(&main) {
        Ok(b) => b,
        Err(_) => return,
    };
    if let Ok(p) = builder.build() {
        sync_peek(app);
        if s.opacity < 100 {
            set_opacity(&p, s.opacity);
        }
        let _ = p.set_focus();
    } else {
        eval(app, MAIN, "window.__NR__&&window.__NR__.resume()");
    }
}

fn close_peek(app: &AppHandle) {
    if let Some(p) = app.get_webview_window(PEEK) {
        let _ = p.close();
    }
}

fn hide_main(app: &AppHandle) {
    close_peek(app);
    eval(app, MAIN, "window.__NR__&&window.__NR__.pause()");
    if let Some(w) = app.get_webview_window(MAIN) {
        let _ = w.hide();
    }
}

fn show_main(app: &AppHandle) {
    if let Some(w) = app.get_webview_window(MAIN) {
        let _ = w.show();
        let _ = w.unminimize();
        let _ = w.set_focus();
        eval(app, MAIN, "window.__NR__&&window.__NR__.resume()");
    }
}

fn toggle_visible(app: &AppHandle) {
    match app.get_webview_window(MAIN) {
        Some(w) if w.is_visible().unwrap_or(false) && !w.is_minimized().unwrap_or(false) => {
            hide_main(app)
        }
        _ => show_main(app),
    }
}

fn save_and_exit(app: &AppHandle) {
    let st = app.state::<AppState>();
    {
        let mut s = st.settings.lock().unwrap();
        if let Some(w) = app.get_webview_window(MAIN) {
            remember_size(&mut s, &w);
        }
        s.save(&st.dir);
    }
    app.exit(0);
}

// ------------------------------------------------------------------ IPC from the page

/// The only command reachable from the TikTok page. Every input is validated here;
/// the page cannot reach any other Tauri API (see capabilities/page.json).
#[tauri::command]
async fn nr_event(app: AppHandle, window: WebviewWindow, kind: String, value: Option<String>) {
    let value = value.unwrap_or_default();
    match kind.as_str() {
        "open_profile" => open_peek(&app, &value),
        "close_peek" => close_peek(&app),
        "set" => match value.as_str() {
            "hide_nav=1" => set_flag(&app, "hide_nav", Some(true)),
            "hide_nav=0" => set_flag(&app, "hide_nav", Some(false)),
            _ => {}
        },
        // A freshly loaded page asks for the current settings (its boot copy may be stale).
        "hello" => {
            let s = snapshot(&app);
            let peek = window.label() == PEEK;
            let _ = window.eval(&format!(
                "window.__NR__&&window.__NR__.apply({})",
                s.page_json(peek)
            ));
        }
        "platform" => set_platform(&app, &value),
        // "x,y,w,h" of the click-through shortcut button, or empty when it is not shown.
        "ct_rect" if window.label() == MAIN => {
            let n: Vec<f64> = value.split(',').filter_map(|v| v.parse().ok()).collect();
            let ok = n.len() == 4 && n.iter().all(|v| v.is_finite()) && n[2] > 0.0 && n[3] > 0.0 && n[2] <= 200.0 && n[3] <= 200.0;
            *app.state::<AppState>().ct_rect.lock().unwrap() = ok.then(|| (n[0], n[1], n[2], n[3]));
        }
        // The page edits the pinned shortcut buttons; the list is validated in `sanitize`.
        "pins" | "pins_side" | "language" => {
            let st = app.state::<AppState>();
            let s = {
                let mut s = st.settings.lock().unwrap();
                if kind == "pins" {
                    s.pins = value.split(',').filter(|p| !p.is_empty()).map(str::to_string).collect();
                } else if kind == "language" {
                    s.language = value.clone();
                } else {
                    s.pins_side = value.clone();
                }
                s.sanitize();
                s.save(&st.dir);
                s.clone()
            };
            push_page(&app, &s);
        }
        "toggle" if FLAGS.contains(&value.as_str()) => set_flag(&app, &value, None),
        "opacity" => {
            if let Ok(pct) = value.parse::<u8>() {
                set_opacity_pct(&app, pct);
            }
        }
        "action" => match value.as_str() {
            "update" | "config" | "quit" | "home" => on_menu(&app, &value),
            _ => {}
        },
        "drag" => {
            let _ = window.start_dragging();
        }
        _ => {}
    }
}

// ------------------------------------------------------------------ updater

fn tooltip(app: &AppHandle, text: &str) {
    if let Some(tray) = app.tray_by_id("tray") {
        let _ = tray.set_tooltip(Some(text));
    }
}

/// Shows the result of a manual check in the settings panel (and nowhere if it is closed).
fn update_status(app: &AppHandle, kind: &str, detail: &str) {
    let js = format!(
        "window.__NR__&&window.__NR__.updateStatus&&window.__NR__.updateStatus({},{})",
        serde_json::Value::from(kind),
        serde_json::Value::from(detail)
    );
    eval(app, MAIN, &js);
}

/// Checks GitHub Releases for a signed update. A manual check reports its progress to the
/// settings panel and restarts into the new version. The background check is silent; on
/// Windows the installer closes the app and opens it again, elsewhere the update applies
/// on the next start.
async fn run_update(app: AppHandle, manual: bool) {
    use tauri_plugin_updater::UpdaterExt;
    let report = |kind: &str, detail: &str| {
        if manual {
            update_status(&app, kind, detail);
        }
    };
    if manual {
        tooltip(&app, "Need Reels - checking for updates...");
    }
    report("checking", "");
    let result = match app.updater_builder().timeout(std::time::Duration::from_secs(30)).build() {
        Ok(updater) => updater.check().await,
        Err(e) => Err(e),
    };
    match result {
        Ok(Some(update)) => {
            tooltip(&app, &format!("Need Reels - downloading {}...", update.version));
            report("downloading", &update.version);
            match update.download_and_install(|_, _| {}, || {}).await {
                Ok(()) if manual => app.restart(),
                Ok(()) => tooltip(&app, "Need Reels - update installed, restart to apply"),
                Err(e) => {
                    tooltip(&app, &format!("Need Reels - update failed: {e}"));
                    report("failed", &e.to_string());
                }
            }
        }
        Ok(None) => {
            if manual {
                tooltip(&app, "Need Reels - up to date");
            }
            report("latest", "");
        }
        Err(e) => {
            if manual {
                tooltip(&app, &format!("Need Reels - update check failed: {e}"));
            }
            report("failed", &e.to_string());
        }
    }
}

// ------------------------------------------------------------------ tray

fn open_config_dir(app: &AppHandle) {
    let dir = app.state::<AppState>().dir.clone();
    let program = if cfg!(windows) {
        "explorer"
    } else if cfg!(target_os = "macos") {
        "open"
    } else {
        "xdg-open"
    };
    let _ = std::process::Command::new(program).arg(dir).spawn();
}

fn on_menu(app: &AppHandle, id: &str) {
    match id {
        "show" => toggle_visible(app),
        "quit" => save_and_exit(app),
        "back" => eval(app, MAIN, "history.back()"),
        "forward" => eval(app, MAIN, "history.forward()"),
        "reload" => eval(app, MAIN, "location.reload()"),
        "next" => eval(app, MAIN, "window.__NR__&&window.__NR__.next()"),
        "prev" => eval(app, MAIN, "window.__NR__&&window.__NR__.prev()"),
        "home" => {
            let s = snapshot(app);
            if let (Some(w), Ok(url)) = (app.get_webview_window(MAIN), s.start_url().parse()) {
                let _ = w.navigate(url);
            }
        }
        "update" => {
            let handle = app.clone();
            tauri::async_runtime::spawn(run_update(handle, true));
        }
        "config" => open_config_dir(app),
        "settings" => {
            show_main(app);
            eval(app, MAIN, "window.__NR__&&window.__NR__.settings()");
        }
        id if id.starts_with("pf_") => set_platform(app, &id[3..]),
        id if id.starts_with("op_") => {
            if let Ok(pct) = id[3..].parse::<u8>() {
                set_opacity_pct(app, pct);
            }
        }
        id if FLAGS.contains(&id) => set_flag(app, id, None),
        _ => {}
    }
}

fn build_tray(app: &AppHandle) -> tauri::Result<()> {
    let s = snapshot(app);
    let mut checks: HashMap<String, CheckMenuItem<Wry>> = HashMap::new();
    let mut check = |id: &str, label: &str, on: bool| -> tauri::Result<CheckMenuItem<Wry>> {
        let item = CheckMenuItemBuilder::with_id(id, label).checked(on).build(app)?;
        checks.insert(id.to_string(), item.clone());
        Ok(item)
    };
    let item = |id: &str, label: &str| MenuItemBuilder::with_id(id, label).build(app);

    let click_label = format!("Click-through ({})", s.shortcut_click_through);
    let show_label = format!("Show / hide window ({})", s.shortcut_show_hide);

    let mut opacity = SubmenuBuilder::new(app, "Opacity");
    for p in OPACITY_STEPS {
        opacity = opacity.item(&check(&format!("op_{p}"), &format!("{p}%"), s.opacity == *p)?);
    }
    let opacity = opacity.build()?;

    let mut platform_menu = SubmenuBuilder::new(app, "Platform");
    for (id, label) in [
        ("tiktok", "TikTok"),
        ("youtube", "YouTube Shorts"),
        ("facebook", "Facebook Reels"),
        ("instagram", "Instagram Reels"),
        ("douyin", "Douyin"),
    ] {
        platform_menu = platform_menu.item(&check(&format!("pf_{id}"), label, s.platform == id)?);
    }
    let platform_menu = platform_menu.build()?;

    let window_menu = SubmenuBuilder::new(app, "Window")
        .item(&check("portrait", "Portrait (phone) layout", s.portrait)?)
        .item(&check("always_on_top", "Always on top", s.always_on_top)?)
        .item(&check("hide_titlebar", "Hide title bar", s.hide_titlebar)?)
        .item(&check("click_through", &click_label, s.click_through)?)
        .item(&opacity)
        .separator()
        .item(&check("close_to_tray", "Close button hides to tray", s.close_to_tray)?)
        .build()?;

    let view_menu = SubmenuBuilder::new(app, "View")
        .item(&check("hide_nav", "Hide site menus", s.hide_nav)?)
        .item(&check("hide_scrollbars", "Hide scrollbars", s.hide_scrollbars)?)
        .item(&check("mute_alerts", "Facebook: do not disturb", s.mute_alerts)?)
        .item(&check("ambient", "Blurred ambient backdrop", s.ambient)?)
        .item(&check("fill", "Edge-to-edge player", s.fill)?)
        .item(&check("gestures", "Swipe / drag gestures", s.gestures)?)
        .build()?;

    let menu = MenuBuilder::new(app)
        .item(&item("show", &show_label)?)
        .item(&item("settings", "Settings...")?)
        .separator()
        .item(&platform_menu)
        .separator()
        .item(&check("auto_next", "Auto-play next clip", s.auto_next)?)
        .item(&check("skip_ads", "Skip sponsored clips (TikTok)", s.skip_ads)?)
        .item(&check("dbl_like", "Double-click to like", s.dbl_like)?)
        .item(&item("next", "Next clip")?)
        .item(&item("prev", "Previous clip")?)
        .separator()
        .item(&window_menu)
        .item(&view_menu)
        .separator()
        .item(&item("back", "Back")?)
        .item(&item("forward", "Forward")?)
        .item(&item("reload", "Reload")?)
        .item(&item("home", "Go to start page")?)
        .separator()
        .item(&check("auto_update", "Update automatically", s.auto_update)?)
        .item(&item("update", "Check for updates now")?)
        .item(&item("config", "Open settings folder")?)
        .separator()
        .item(&item("quit", "Quit Need Reels")?)
        .build()?;

    let mut tray = TrayIconBuilder::with_id("tray")
        .tooltip("Need Reels")
        .menu(&menu)
        .show_menu_on_left_click(false)
        .on_menu_event(|app, event| on_menu(app, event.id().as_ref()))
        .on_tray_icon_event(|tray, event| {
            if let TrayIconEvent::Click {
                button: MouseButton::Left,
                button_state: MouseButtonState::Up,
                ..
            } = event
            {
                toggle_visible(tray.app_handle());
            }
        });
    if let Some(icon) = app.default_window_icon() {
        tray = tray.icon(icon.clone());
    }
    tray.build(app)?;

    *app.state::<AppState>().checks.lock().unwrap() = checks;
    Ok(())
}

fn register_shortcuts(app: &AppHandle) {
    use tauri_plugin_global_shortcut::{GlobalShortcutExt, ShortcutState};
    let s = snapshot(app);
    let gs = app.global_shortcut();
    if !s.shortcut_click_through.trim().is_empty() {
        let _ = gs.on_shortcut(s.shortcut_click_through.as_str(), |app, _, event| {
            if event.state() == ShortcutState::Pressed {
                set_flag(app, "click_through", None);
            }
        });
    }
    if !s.shortcut_show_hide.trim().is_empty() {
        let _ = gs.on_shortcut(s.shortcut_show_hide.as_str(), |app, _, event| {
            if event.state() == ShortcutState::Pressed {
                toggle_visible(app);
            }
        });
    }
}

// ------------------------------------------------------------------ entry point

fn main() {
    tauri::Builder::default()
        .plugin(tauri_plugin_single_instance::init(|app, _args, _cwd| {
            show_main(app);
        }))
        .plugin(tauri_plugin_global_shortcut::Builder::new().build())
        .plugin(tauri_plugin_updater::Builder::new().build())
        .invoke_handler(tauri::generate_handler![nr_event])
        .setup(|app| {
            let handle = app.handle().clone();
            // Volume mixer: show this app's name instead of "Microsoft Edge WebView2".
            #[cfg(windows)]
            audio_name::start("Need Reels");
            let dir = app.path().app_config_dir()?;
            let mut settings = Settings::load(&dir);
            // Never start in a state where the window cannot be clicked.
            settings.click_through = false;
            settings.save(&dir);
            let auto_update = settings.auto_update;
            app.manage(AppState {
                dir,
                settings: Mutex::new(settings),
                checks: Mutex::new(HashMap::new()),
                ct_rect: Mutex::new(None),
                ct_hot: std::sync::atomic::AtomicBool::new(false),
            });

            build_tray(&handle)?;
            build_main(&handle)?;
            register_shortcuts(&handle);
            watch_click_through(handle.clone());

            if auto_update && !cfg!(debug_assertions) {
                tauri::async_runtime::spawn(run_update(handle, false));
            }
            Ok(())
        })
        .on_window_event(|window, event| {
            let app = window.app_handle();
            match (window.label(), event) {
                (MAIN, WindowEvent::CloseRequested { api, .. }) => {
                    if snapshot(app).close_to_tray {
                        api.prevent_close();
                        let st = app.state::<AppState>();
                        {
                            let mut s = st.settings.lock().unwrap();
                            if let Some(w) = app.get_webview_window(MAIN) {
                                remember_size(&mut s, &w);
                            }
                            s.save(&st.dir);
                        }
                        hide_main(app);
                    } else {
                        save_and_exit(app);
                    }
                }
                (MAIN, WindowEvent::Moved(_)) | (MAIN, WindowEvent::Resized(_)) => sync_peek(app),
                (PEEK, WindowEvent::Destroyed) => {
                    eval(app, MAIN, "window.__NR__&&window.__NR__.resume()");
                }
                _ => {}
            }
        })
        .run(tauri::generate_context!())
        .expect("error while running Need Reels");
}

#[cfg(test)]
mod i18n_tests {
    use super::LOCALES;
    use serde_json::{Map, Value};

    /// Every locale file must parse and carry exactly the keys of `en.json`, and every
    /// selectable language except auto / en / th (built in) must have a file.
    #[test]
    fn locales_match_the_english_keys() {
        let en: Map<String, Value> = serde_json::from_str(include_str!("../inject/locales/en.json")).unwrap();
        for (code, json) in LOCALES {
            let m: Map<String, Value> = serde_json::from_str(json).unwrap_or_else(|e| panic!("{code}: {e}"));
            let missing: Vec<_> = en.keys().filter(|k| !m.contains_key(*k)).collect();
            let extra: Vec<_> = m.keys().filter(|k| !en.contains_key(*k)).collect();
            assert!(missing.is_empty() && extra.is_empty(), "{code}: missing {missing:?}, extra {extra:?}");
            assert!(m.values().all(|v| v.as_str().is_some_and(|s| !s.trim().is_empty())), "{code}: empty value");
            assert!(crate::settings::LANGUAGES.contains(code), "{code} is not selectable");
        }
        for lang in crate::settings::LANGUAGES {
            let built_in = matches!(*lang, "auto" | "en" | "th");
            assert!(built_in || LOCALES.iter().any(|(c, _)| c == lang), "{lang} has no locale file");
        }
        assert_eq!(crate::settings::LANGUAGES.len(), 31, "30 languages plus auto");
    }
}