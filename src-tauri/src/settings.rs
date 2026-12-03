use std::{fs, path::Path};

use serde::{Deserialize, Serialize};

/// Everything the user can tune. Stored as `settings.json` in the app config directory;
/// unknown or missing keys fall back to defaults so the file can be edited by hand.
#[derive(Serialize, Deserialize, Clone, Debug, PartialEq)]
#[serde(default)]
pub struct Settings {
    /// Which site the main window shows: one of `PLATFORMS`.
    pub platform: String,
    /// Start page per platform. Every other setting is global and applies to all of them.
    pub start_urls: StartUrls,
    pub portrait: bool,
    pub landscape_size: (f64, f64),
    pub portrait_size: (f64, f64),
    /// Where the window was last left in each layout (physical pixels of its top-left
    /// corner). `None` until the window has been closed once in that layout.
    pub landscape_pos: Option<(i32, i32)>,
    pub portrait_pos: Option<(i32, i32)>,
    pub always_on_top: bool,
    pub hide_titlebar: bool,
    pub click_through: bool,
    /// Window opacity in percent, 20..=100.
    pub opacity: u8,
    pub auto_next: bool,
    pub skip_ads: bool,
    pub hide_nav: bool,
    pub ambient: bool,
    pub ambient_fps: u8,
    /// Remove the padding and rounded corners around the player.
    pub fill: bool,
    pub gestures: bool,
    /// Double-click a clip to like it.
    pub dbl_like: bool,
    pub hide_scrollbars: bool,
    /// Silence a site's own alert sounds (notifications, chat, tags); clips keep their audio.
    pub mute_alerts: bool,
    /// Shortcut buttons shown next to the floating menu button, in order (see `PIN_IDS`).
    pub pins: Vec<String>,
    /// Where those buttons go: "vertical" (above / below) or "horizontal" (beside).
    pub pins_side: String,
    /// UI language: "auto" (follow the system) or one of `LANGUAGES`.
    pub language: String,
    pub close_to_tray: bool,
    pub auto_update: bool,
    pub shortcut_click_through: String,
    pub shortcut_show_hide: String,
    /// Extra command line switches for WebView2 (Windows only).
    pub webview_args: String,
}

#[derive(Serialize, Deserialize, Clone, Debug, PartialEq)]
#[serde(default)]
pub struct StartUrls {
    pub tiktok: String,
    pub youtube: String,
    pub facebook: String,
    pub instagram: String,
    pub douyin: String,
}

impl Default for StartUrls {
    fn default() -> Self {
        Self {
            tiktok: "https://www.tiktok.com/foryou".into(),
            youtube: "https://www.youtube.com/shorts".into(),
            facebook: "https://www.facebook.com/reel/".into(),
            instagram: "https://www.instagram.com/reels/".into(),
            douyin: "https://www.douyin.com/?recommend=1".into(),
        }
    }
}

pub const PLATFORMS: &[&str] = &["tiktok", "youtube", "facebook", "instagram", "douyin"];

impl Default for Settings {
    fn default() -> Self {
        Self {
            platform: "tiktok".into(),
            start_urls: StartUrls::default(),
            portrait: false,
            landscape_size: (1180.0, 760.0),
            portrait_size: (430.0, 860.0),
            landscape_pos: None,
            portrait_pos: None,
            always_on_top: false,
            hide_titlebar: false,
            click_through: false,
            opacity: 100,
            auto_next: false,
            skip_ads: true,
            hide_nav: false,
            ambient: true,
            ambient_fps: 10,
            fill: true,
            gestures: true,
            dbl_like: true,
            hide_scrollbars: true,
            mute_alerts: true,
            pins: Vec::new(),
            pins_side: "vertical".into(),
            language: "auto".into(),
            close_to_tray: true,
            auto_update: true,
            shortcut_click_through: "ctrl+alt+shift+x".into(),
            shortcut_show_hide: "ctrl+alt+shift+h".into(),
            webview_args: String::new(),
        }
    }
}

/// Names of the boolean settings that can be flipped from the tray or the page.
pub const FLAGS: &[&str] = &[
    "portrait",
    "always_on_top",
    "hide_titlebar",
    "click_through",
    "auto_next",
    "skip_ads",
    "hide_nav",
    "ambient",
    "fill",
    "gestures",
    "dbl_like",
    "hide_scrollbars",
    "mute_alerts",
    "close_to_tray",
    "auto_update",
];

/// Everything that can be pinned next to the floating menu button: page-level flags plus
/// a few one-shot actions. The page script knows how to draw and run each of them.
pub const PIN_IDS: &[&str] = &[
    "auto_next",
    "click_through",
    "always_on_top",
    "hide_titlebar",
    "hide_nav",
    "portrait",
    "ambient",
    "fill",
    "dbl_like",
    "gestures",
    "hide_scrollbars",
    "mute_alerts",
    "next",
    "prev",
    "comments",
    "back",
    "forward",
    "reload",
    "settings",
];
/// Accepted values of `language`.
pub const LANGUAGES: &[&str] = &[
    "auto", "en", "th", "ja", "zh", "zh-TW", "ko", "vi", "id", "ms", "fil", "hi", "bn", "es", "pt", "fr",
    "it", "de", "nl", "sv", "ru", "uk", "pl", "cs", "ro", "hu", "el", "tr", "ar", "fa", "he",
];
pub const MAX_PINS: usize = 8;

impl Settings {
    pub fn load(dir: &Path) -> Self {
        let mut s: Settings = fs::read_to_string(dir.join("settings.json"))
            .ok()
            // Editors on Windows often add a UTF-8 BOM, which serde_json rejects.
            .and_then(|t| serde_json::from_str(t.trim_start_matches('\u{feff}')).ok())
            .unwrap_or_default();
        s.sanitize();
        s
    }

    pub fn save(&self, dir: &Path) {
        let _ = fs::create_dir_all(dir);
        if let Ok(text) = serde_json::to_string_pretty(self) {
            let _ = fs::write(dir.join("settings.json"), text);
        }
    }

    pub fn sanitize(&mut self) {
        self.opacity = self.opacity.clamp(20, 100);
        self.ambient_fps = self.ambient_fps.clamp(1, 30);
        for size in [&mut self.landscape_size, &mut self.portrait_size] {
            size.0 = size.0.clamp(280.0, 7680.0);
            size.1 = size.1.clamp(320.0, 4320.0);
        }
        if !PLATFORMS.contains(&self.platform.as_str()) {
            self.platform = "tiktok".into();
        }
        let mut seen: Vec<String> = Vec::new();
        for p in self.pins.drain(..) {
            if PIN_IDS.contains(&p.as_str()) && !seen.contains(&p) && seen.len() < MAX_PINS {
                seen.push(p);
            }
        }
        self.pins = seen;
        if self.pins_side != "horizontal" {
            self.pins_side = "vertical".into();
        }
        if !LANGUAGES.contains(&self.language.as_str()) {
            self.language = "auto".into();
        }
        let defaults = StartUrls::default();
        for (name, url, default) in [
            ("tiktok", &mut self.start_urls.tiktok, defaults.tiktok),
            ("youtube", &mut self.start_urls.youtube, defaults.youtube),
            ("facebook", &mut self.start_urls.facebook, defaults.facebook),
            ("instagram", &mut self.start_urls.instagram, defaults.instagram),
            ("douyin", &mut self.start_urls.douyin, defaults.douyin),
        ] {
            if platform_of(url) != Some(name) {
                *url = default;
            }
        }
    }

    pub fn flag_mut(&mut self, key: &str) -> Option<&mut bool> {
        Some(match key {
            "portrait" => &mut self.portrait,
            "always_on_top" => &mut self.always_on_top,
            "hide_titlebar" => &mut self.hide_titlebar,
            "click_through" => &mut self.click_through,
            "auto_next" => &mut self.auto_next,
            "skip_ads" => &mut self.skip_ads,
            "hide_nav" => &mut self.hide_nav,
            "ambient" => &mut self.ambient,
            "fill" => &mut self.fill,
            "gestures" => &mut self.gestures,
            "dbl_like" => &mut self.dbl_like,
            "hide_scrollbars" => &mut self.hide_scrollbars,
            "mute_alerts" => &mut self.mute_alerts,
            "close_to_tray" => &mut self.close_to_tray,
            "auto_update" => &mut self.auto_update,
            _ => return None,
        })
    }

    /// The subset of settings the injected page script needs.
    pub fn page_json(&self, peek: bool) -> String {
        serde_json::json!({
            "hide_nav": self.hide_nav,
            "ambient": self.ambient,
            "ambient_fps": self.ambient_fps,
            "fill": self.fill,
            "gestures": self.gestures,
            "dbl_like": self.dbl_like,
            "hide_scrollbars": self.hide_scrollbars,
            "mute_alerts": self.mute_alerts,
            "pins": self.pins,
            "pins_side": self.pins_side,
            "language": self.language,
            "platform": self.platform,
            "auto_next": self.auto_next,
            "skip_ads": self.skip_ads,
            "hide_titlebar": self.hide_titlebar,
            "portrait": self.portrait,
            "always_on_top": self.always_on_top,
            "click_through": self.click_through,
            "opacity": self.opacity,
            "close_to_tray": self.close_to_tray,
            "auto_update": self.auto_update,
            "shortcut_click_through": self.shortcut_click_through,
            "shortcut_show_hide": self.shortcut_show_hide,
            "version": env!("CARGO_PKG_VERSION"),
            "peek": peek,
        })
        .to_string()
    }
}

impl Settings {
    /// Start page of the given platform (falls back to TikTok for unknown names).
    pub fn start_url_of(&self, platform: &str) -> &str {
        match platform {
            "youtube" => &self.start_urls.youtube,
            "facebook" => &self.start_urls.facebook,
            "instagram" => &self.start_urls.instagram,
            "douyin" => &self.start_urls.douyin,
            _ => &self.start_urls.tiktok,
        }
    }

    pub fn start_url(&self) -> &str {
        self.start_url_of(&self.platform)
    }
}

/// Which supported platform an https URL belongs to, judged by its host only.
pub fn platform_of(url: &str) -> Option<&'static str> {
    let rest = url.strip_prefix("https://")?;
    let host = rest.split(['/', '?', '#']).next().unwrap_or("");
    if host.contains('@') || host.contains(':') {
        return None;
    }
    let host = host.to_ascii_lowercase();
    for (name, domain) in [
        ("tiktok", "tiktok.com"),
        ("youtube", "youtube.com"),
        ("facebook", "facebook.com"),
        ("instagram", "instagram.com"),
        ("douyin", "douyin.com"),
    ] {
        if host == domain || host.ends_with(&format!(".{domain}")) {
            return Some(name);
        }
    }
    None
}

/// App windows only ever open https pages of the supported platforms.
pub fn is_allowed_url(url: &str) -> bool {
    platform_of(url).is_some()
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn url_allowlist() {
        assert_eq!(platform_of("https://www.tiktok.com/@someone"), Some("tiktok"));
        assert_eq!(platform_of("https://tiktok.com"), Some("tiktok"));
        assert_eq!(platform_of("https://www.youtube.com/shorts/abc"), Some("youtube"));
        assert_eq!(platform_of("https://m.facebook.com/reel/1"), Some("facebook"));
        assert_eq!(platform_of("https://www.instagram.com/reels/"), Some("instagram"));
        assert_eq!(platform_of("https://www.douyin.com/?recommend=1"), Some("douyin"));
        assert!(!is_allowed_url("https://instagram.com.evil.example/"));
        assert!(!is_allowed_url("https://notdouyin.com/"));
        assert!(!is_allowed_url("http://www.tiktok.com/"));
        assert!(!is_allowed_url("https://tiktok.com.evil.example/"));
        assert!(!is_allowed_url("https://eviltiktok.com/"));
        assert!(!is_allowed_url("https://notyoutube.com/shorts"));
        assert!(!is_allowed_url("https://www.youtube.com@evil.example/"));
        assert!(!is_allowed_url("https://www.facebook.com:8443/"));
        assert!(!is_allowed_url("javascript:alert(1)"));
    }

    #[test]
    fn partial_file_falls_back_to_defaults() {
        let dir = std::env::temp_dir().join(format!("need-reels-test-{}", std::process::id()));
        fs::create_dir_all(&dir).unwrap();
        fs::write(
            dir.join("settings.json"),
            "\u{feff}{\"pins\":[\"auto_next\",\"bogus\",\"auto_next\",\"reload\"],\"pins_side\":\"diagonal\",\"opacity\":3,\"auto_next\":true,\"platform\":\"myspace\",\"start_urls\":{\"youtube\":\"https://example.com\",\"facebook\":\"https://www.facebook.com/reel/?x=1\"},\"unknown\":1}",
        )
        .unwrap();
        let s = Settings::load(&dir);
        assert_eq!(s.opacity, 20, "opacity is clamped");
        assert!(s.auto_next);
        assert_eq!(s.platform, "tiktok", "unknown platform rejected");
        assert_eq!(s.start_urls.youtube, StartUrls::default().youtube, "foreign start url rejected");
        assert_eq!(s.start_urls.facebook, "https://www.facebook.com/reel/?x=1", "valid custom url kept");
        assert_eq!(s.start_url(), "https://www.tiktok.com/foryou");
        assert_eq!(s.start_url_of("youtube"), "https://www.youtube.com/shorts");
        assert!(s.ambient, "missing keys use defaults");
        assert_eq!(s.pins, ["auto_next", "reload"], "unknown and duplicate pins dropped");
        assert_eq!(s.pins_side, "vertical", "unknown side rejected");
        assert_eq!(s.language, "auto", "missing language defaults to auto");
        let mut l = s.clone();
        l.language = "klingon".into();
        l.sanitize();
        assert_eq!(l.language, "auto", "unknown language rejected");
        l.language = "ja".into();
        l.sanitize();
        assert_eq!(l.language, "ja");

        let mut changed = s.clone();
        *changed.flag_mut("hide_nav").unwrap() = true;
        changed.save(&dir);
        assert_eq!(Settings::load(&dir), changed, "round trip");
        let _ = fs::remove_dir_all(&dir);
    }

    #[test]
    fn every_flag_name_resolves() {
        let mut s = Settings::default();
        for f in FLAGS {
            assert!(s.flag_mut(f).is_some(), "{f}");
        }
        assert!(s.flag_mut("nope").is_none());
    }
}
