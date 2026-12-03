// Need Reels page script. Injected into supported short-video sites before their own scripts run.
// Settings arrive in window.__NR_BOOT__ and later through window.__NR__.apply().
// Everything site-specific lives in ADAPTERS; the rest is shared by all platforms.
(() => {
  'use strict';
  if (window.top !== window || window.__NR__) return;
  const HOST = location.hostname;
  const PLATFORM = /(^|\.)tiktok\.com$/.test(HOST)
    ? 'tiktok'
    : /(^|\.)youtube\.com$/.test(HOST)
      ? 'youtube'
      : /(^|\.)facebook\.com$/.test(HOST)
        ? 'facebook'
        : /(^|\.)instagram\.com$/.test(HOST)
          ? 'instagram'
          : /(^|\.)douyin\.com$/.test(HOST)
            ? 'douyin'
            : null;
  if (!PLATFORM) return;

  // Douyin routes a visitor without an account from the feed URL to its curated grid a moment
  // after loading. Need Reels is for the swipeable feed, so go back to it once per window; the
  // grid stays reachable from the site's own menu afterwards.
  if (PLATFORM === 'douyin') {
    let tries = 0;
    const timer = setInterval(() => {
      if (++tries > 40) return clearInterval(timer);
      if (location.pathname !== '/jingxuan') return;
      clearInterval(timer);
      try {
        if (sessionStorage.getItem('nr-dy-feed')) return;
        sessionStorage.setItem('nr-dy-feed', '1');
      } catch (e) {}
      const tab = document.querySelector('a[href*="recommend=1"]');
      if (tab) tab.click();
      else location.replace('https://www.douyin.com/?recommend=1&from_nav=1');
    }, 500);
  }
  // A viewer window has no use for web notifications: answer "denied" so sites neither raise the
  // browser permission prompt nor show their own "turn on notifications" hints.
  try {
    if (window.Notification) {
      Object.defineProperty(Notification, 'permission', { configurable: true, get: () => 'denied' });
      Notification.requestPermission = (cb) => {
        if (typeof cb === 'function') cb('denied');
        return Promise.resolve('denied');
      };
    }
  } catch (_) {}

  const S = Object.assign(
    {
      hide_nav: false,
      ambient: true,
      ambient_fps: 10,
      fill: true,
      opacity: 100,
      gestures: true,
      dbl_like: true,
      hide_scrollbars: true,
      auto_next: false,
      skip_ads: true,
      mute_alerts: true,
      language: 'auto',
      pins: [],
      pins_side: 'vertical',
      hide_titlebar: false,
      peek: false,
    },
    window.__NR_BOOT__ || {}
  );

  // Sponsored clips (TikTok). The feed arrives as JSON in which every item carries an
  // `isAd` flag: remember those ids and, while "skip sponsored clips" is on, drop them from
  // the list before the site sees it. Anything that still reaches the feed is skipped by
  // the watcher further down.
  const AD_IDS = new Set();
  if (PLATFORM === 'tiktok' && typeof window.fetch === 'function') {
    const nativeFetch = window.fetch;
    window.fetch = function (input) {
      const pending = nativeFetch.apply(this, arguments);
      let url = '';
      try {
        url = String((input && input.url) || input);
      } catch (_) {}
      if (!/\/api\/(?:prefetch\/)?recommend\/item_list/.test(url)) return pending;
      return pending.then((res) => {
        if (!res || !res.ok) return res;
        return res
          .clone()
          .json()
          .then((data) => {
            const list = data && data.itemList;
            if (!Array.isArray(list)) return res;
            const ads = list.filter((it) => it && it.isAd);
            for (const it of ads) AD_IDS.add(String(it.id));
            if (!S.skip_ads || !ads.length || ads.length === list.length) return res;
            data.itemList = list.filter((it) => !(it && it.isAd));
            const out = new Response(JSON.stringify(data), {
              status: res.status,
              statusText: res.statusText,
              headers: res.headers,
            });
            try {
              Object.defineProperty(out, 'url', { value: res.url });
            } catch (_) {}
            return out;
          })
          .catch(() => res);
      });
    };
  }

  // Alert sounds (notification, chat, tag ...) are played through <audio> elements or Web Audio
  // buffers, never through the clip's <video>. Facebook is the only supported site that has
  // them; elsewhere <audio> carries real content (e.g. TikTok photo posts), so it is left alone.
  const ALERTS = PLATFORM === 'facebook';
  if (ALERTS) {
    try {
      const play = HTMLMediaElement.prototype.play;
      HTMLMediaElement.prototype.play = function () {
        if (S.mute_alerts && this instanceof HTMLAudioElement) this.muted = true;
        return play.apply(this, arguments);
      };
      const start = window.AudioBufferSourceNode && AudioBufferSourceNode.prototype.start;
      if (start) {
        AudioBufferSourceNode.prototype.start = function () {
          if (S.mute_alerts) {
            try { this.disconnect(); } catch (_) {}
          }
          return start.apply(this, arguments);
        };
      }
    } catch (_) {}
  }

  // <html> may not exist yet when this runs, and the page can replace it later.
  const R = () => document.documentElement;

  const send = (kind, value) => {
    try {
      const p = window.__TAURI_INTERNALS__.invoke('nr_event', {
        kind,
        value: value == null ? null : String(value),
      });
      if (p && p.catch) p.catch(() => {});
    } catch (_) {}
  };

  // ---------------------------------------------------------------- styles
  const BASE_CSS = `
.nr-amb{position:absolute;inset:0;width:100%;height:100%;z-index:0;pointer-events:none;
  filter:blur(28px) saturate(1.35) brightness(.6);transform:scale(1.18);opacity:0;transition:opacity .45s}
.nr-amb.on{opacity:1}
html:not(.nr-ambient) .nr-amb{display:none}
/* Hidden scrollbars: everything still scrolls (wheel, touch, keys) and lays out responsively. */
html.nr-noscroll,html.nr-noscroll *{scrollbar-width:none!important}
html.nr-noscroll ::-webkit-scrollbar,html.nr-noscroll::-webkit-scrollbar{width:0!important;height:0!important;display:none!important}
.nr-amb.nr-global{position:fixed;z-index:-1}
/* An image that failed to load (for example a clip's cover) would show its alt text over the clip. */
img.nr-broken{visibility:hidden!important}
.nr-heart{position:fixed;z-index:2147483100;width:96px;height:96px;margin:-48px 0 0 -48px;pointer-events:none;
  animation:nr-heart .85s ease-out forwards}
.nr-heart svg{width:100%;height:100%;fill:#fe2c55;filter:drop-shadow(0 4px 10px rgba(0,0,0,.4))}
@keyframes nr-heart{0%{transform:scale(.3) rotate(-12deg);opacity:0}18%{transform:scale(1.15) rotate(-12deg);opacity:1}
  35%{transform:scale(1) rotate(-12deg);opacity:1}70%{opacity:1}100%{transform:translateY(-70px) scale(1.2) rotate(-12deg);opacity:0}}
/* Quiet mode: chat tabs / chat windows / notification pop-ups the site lays over the feed. */
html.nr-quiet [data-pagelet*="ChatTab"],html.nr-quiet [data-pagelet*="Toast"],html.nr-quiet [data-nr-quiet]{display:none!important}
/* Floating controls: styled like TikTok's own round up/down buttons. */
#nr-bar{position:fixed;left:12px;top:calc(50% - 16px);width:32px;height:32px;z-index:2147483000;
  font-family:TikTokFont,system-ui,sans-serif;touch-action:none;transition:none!important;transform:none!important}
html:not(.nr-hide-nav) #nr-bar:not(.nr-custom){left:var(--nr-nav-w,84px)}
#nr-bar button{all:unset;box-sizing:border-box;width:32px;height:32px;border-radius:999px;display:grid;place-items:center;
  cursor:pointer;color:#fff;background:linear-gradient(rgba(255,255,255,.19),rgba(255,255,255,.19)),rgba(22,24,28,.42);
  box-shadow:0 0 0 1px rgba(0,0,0,.16),0 2px 8px rgba(0,0,0,.28);transition:background .15s,transform .15s}
#nr-bar button:hover{background:linear-gradient(rgba(255,255,255,.3),rgba(255,255,255,.3)),rgba(22,24,28,.42)}
#nr-bar button:active{transform:scale(.92)}
#nr-bar button:focus-visible{outline:2px solid #fff;outline-offset:2px}
#nr-bar svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round;
  pointer-events:none;filter:drop-shadow(0 1px 1.5px rgba(0,0,0,.55))}
#nr-bar .nr-handle{cursor:grab}
#nr-bar.nr-dragging .nr-handle{cursor:grabbing;background:linear-gradient(rgba(255,255,255,.3),rgba(255,255,255,.3)),rgba(22,24,28,.42)}
#nr-bar .nr-items{position:absolute;left:0;top:44px;display:flex;flex-direction:column;flex-wrap:wrap;gap:12px 8px;
  max-height:calc(var(--nr-room,100vh) - 44px);
  opacity:0;visibility:hidden;transform:translateY(-6px);transition:opacity .15s,transform .15s,visibility .15s}
#nr-bar.nr-up .nr-items{top:auto;bottom:44px;flex-direction:column-reverse;transform:translateY(6px)}
#nr-bar.nr-open .nr-items{opacity:1;visibility:visible;transform:none}
html:not(.nr-notitle) #nr-bar .nr-move{display:none}
#nr-bar .nr-pfs{position:absolute;left:44px;top:0;display:flex;gap:8px;opacity:0;visibility:hidden;
  transition:opacity .15s,visibility .15s}
#nr-bar.nr-right .nr-pfs{left:auto;right:44px;flex-direction:row-reverse}
#nr-bar.nr-open .nr-pfs{opacity:1;visibility:visible}
/* Pinned shortcuts: always visible next to the menu button; the menu opens beyond them. */
#nr-bar{--nr-pins:0}
#nr-bar .nr-pins{position:absolute;left:0;top:44px;display:flex;flex-direction:column;gap:12px}
#nr-bar.nr-up .nr-pins{top:auto;bottom:44px;flex-direction:column-reverse}
#nr-bar:not(.nr-ph) .nr-items{top:calc(44px + var(--nr-pins)*44px);max-height:calc(var(--nr-room,100vh) - 44px - var(--nr-pins)*44px)}
#nr-bar.nr-right .nr-items{left:auto;right:0;flex-wrap:wrap-reverse}
#nr-bar.nr-up:not(.nr-ph) .nr-items{top:auto;bottom:calc(44px + var(--nr-pins)*44px)}
#nr-bar.nr-ph .nr-pins{top:0;bottom:auto;left:44px;flex-direction:row;gap:8px}
#nr-bar.nr-ph.nr-right .nr-pins{left:auto;right:44px;flex-direction:row-reverse}
/* beside the button is taken, so the platform row moves to the line opposite the menu */
#nr-bar.nr-ph.nr-haspins .nr-pfs{left:0;right:auto;top:-44px;flex-direction:row}
#nr-bar.nr-ph.nr-haspins.nr-right .nr-pfs{left:auto;right:0;flex-direction:row-reverse}
#nr-bar.nr-ph.nr-haspins.nr-up .nr-pfs{top:44px}
#nr-bar.nr-ph.nr-haspins.nr-tight .nr-pfs{top:0;left:calc(44px + var(--nr-pins)*40px)}
#nr-bar.nr-ph.nr-haspins.nr-tight.nr-right .nr-pfs{left:auto;right:calc(44px + var(--nr-pins)*40px)}
#nr-bar button.nr-on{background:#fff;color:#111}
#nr-bar button.nr-on svg{filter:none}
#nr-bar .nr-move{cursor:move}
/* Settings dialog, in TikTok's dark panel style. */
#nr-modal{position:fixed;inset:0;z-index:2147483600;display:grid;place-items:center;background:rgba(0,0,0,.55);
  font:14px/1.4 TikTokFont,system-ui,-apple-system,"Segoe UI",sans-serif;color:rgba(255,255,255,.92)}
#nr-modal *{box-sizing:border-box}
#nr-modal .nr-card{width:min(420px,calc(100vw - 20px));max-height:calc(100vh - 20px);overflow:auto;background:rgb(30,30,30);
  border-radius:16px;box-shadow:0 12px 48px rgba(0,0,0,.6);padding-bottom:10px;scrollbar-width:thin}
#nr-modal .nr-head{position:sticky;top:0;display:flex;align-items:center;justify-content:space-between;
  padding:14px 12px 10px 16px;background:rgb(30,30,30);font-weight:700;font-size:17px;z-index:1}
#nr-modal .nr-sec{padding:12px 16px 2px;font-size:12px;font-weight:600;color:rgba(255,255,255,.5)}
#nr-modal .nr-row{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:8px 16px;min-height:44px}
#nr-modal .nr-row small{display:block;font-size:12px;color:rgba(255,255,255,.5)}
#nr-modal button{all:unset;box-sizing:border-box;cursor:pointer}
#nr-modal button:focus-visible{outline:2px solid #fff;outline-offset:2px}
#nr-modal .nr-x{width:32px;height:32px;border-radius:999px;display:grid;place-items:center;background:rgba(255,255,255,.12)}
#nr-modal .nr-x:hover{background:rgba(255,255,255,.22)}
#nr-modal .nr-x svg{width:16px;height:16px;fill:none;stroke:#fff;stroke-width:2.4;stroke-linecap:round}
#nr-modal .nr-sw{flex:none;position:relative;width:44px;height:24px;border-radius:999px;background:rgba(255,255,255,.19);
  transition:background .15s}
#nr-modal .nr-sw::after{content:"";position:absolute;left:2px;top:2px;width:20px;height:20px;border-radius:50%;background:#fff;
  transition:transform .15s}
#nr-modal .nr-sw[aria-checked="true"]{background:#fe2c55}
#nr-modal .nr-sw[aria-checked="true"]::after{transform:translateX(20px)}
#nr-modal .nr-btn{flex:none;padding:7px 14px;border-radius:8px;background:rgba(255,255,255,.12);font-weight:600;font-size:13px}
#nr-modal .nr-btn:hover{background:rgba(255,255,255,.22)}
#nr-modal .nr-btn.nr-danger{color:#fe2c55}
#nr-modal .nr-range{display:flex;align-items:center;gap:8px;flex:none}
#nr-modal input[type=range]{width:130px;accent-color:#fe2c55}
#nr-modal .nr-val{width:38px;text-align:right;font-variant-numeric:tabular-nums}
#nr-modal .nr-btns{display:flex;flex-wrap:wrap;gap:8px;padding:8px 16px}
#nr-modal .nr-seg{display:flex;flex-wrap:wrap;gap:6px;padding:8px 16px}
#nr-modal .nr-select{flex:none;max-width:60%;height:34px;padding:0 10px;border:1px solid rgba(255,255,255,.18);border-radius:8px;background:#2f2f2f;color:#fff;font:inherit;font-size:13px;cursor:pointer}
#nr-modal .nr-select option{background:#2f2f2f;color:#fff}
#nr-modal .nr-seg .nr-btn{flex:1 1 auto;min-width:0;text-align:center}
#nr-modal .nr-btn.nr-on{background:#fe2c55;color:#fff}
#nr-modal .nr-chips{display:flex;flex-wrap:wrap;gap:6px;padding:8px 16px}
#nr-modal .nr-chip{display:inline-flex;align-items:center;gap:6px;padding:6px 10px 6px 8px;border-radius:999px;
  background:rgba(255,255,255,.12);font-size:13px;font-weight:600}
#nr-modal .nr-chip:hover{background:rgba(255,255,255,.22)}
#nr-modal .nr-chip svg{width:16px;height:16px;flex:none;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
#nr-modal .nr-chip.nr-on{background:#fe2c55;color:#fff}
#nr-modal .nr-chip b{min-width:16px;height:16px;border-radius:8px;background:rgba(0,0,0,.28);font-size:11px;line-height:16px;text-align:center}
#nr-modal .nr-note{padding:2px 16px 0;font-size:12px;color:rgba(255,255,255,.5)}
#nr-modal .nr-upd{padding:0 16px 10px;color:rgba(255,255,255,.75);overflow-wrap:anywhere}
#nr-modal .nr-upd.nr-bad{color:#ff8a8a}
#nr-drag{position:fixed;top:0;left:0;right:0;height:22px;z-index:2147483000;cursor:move;display:none}
html.nr-notitle #nr-drag{display:block}
#nr-drag:hover{background:linear-gradient(rgba(255,255,255,.14),transparent)}
`;
  function installCss(css) {
    try {
      const sheet = new CSSStyleSheet();
      sheet.replaceSync(css);
      document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
    } catch (_) {
      const st = document.createElement('style');
      st.textContent = css;
      const put = () => (R() ? R().appendChild(st) : setTimeout(put, 30));
      put();
    }
  }

  // ---------------------------------------------------------------- helpers
  function activeVideo() {
    if (P.video) {
      const v = P.video();
      if (v) return v;
    }
    const cx = innerWidth / 2;
    const cy = innerHeight / 2;
    let best = null;
    let bestD = Infinity;
    for (const v of document.querySelectorAll('video')) {
      const r = v.getBoundingClientRect();
      if (r.width < 40 || r.height < 40) continue;
      const d = Math.abs(r.left + r.width / 2 - cx) + Math.abs(r.top + r.height / 2 - cy);
      if (d < bestD) {
        bestD = d;
        best = v;
      }
    }
    return best;
  }

  function key(name) {
    const o = { key: name, code: name, bubbles: true, cancelable: true };
    (document.activeElement || document.body).dispatchEvent(new KeyboardEvent('keydown', o));
    (document.activeElement || document.body).dispatchEvent(new KeyboardEvent('keyup', o));
  }

  function visible(el) {
    const r = el.getBoundingClientRect();
    return r.width >= 4 && r.height >= 4 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth;
  }

  // Action buttons and creator links live inside the clip element on some layouts and in a
  // shared overlay on others. Prefer `root`, then whichever visible match is nearest mid height.
  function onScreen(selector, root) {
    if (root) {
      const hit = root.querySelector(selector);
      if (hit && visible(hit)) return hit;
    }
    let best = null;
    let bestD = Infinity;
    for (const el of document.querySelectorAll(selector)) {
      if (!visible(el)) continue;
      const r = el.getBoundingClientRect();
      const d = Math.abs(r.top + r.height / 2 - innerHeight / 2);
      if (d < bestD) {
        bestD = d;
        best = el;
      }
    }
    return best;
  }

  // For sites without stable ids: the visible control whose accessible name matches.
  function byLabel(re) {
    let best = null;
    let bestD = Infinity;
    for (const el of document.querySelectorAll('[aria-label]')) {
      if (!re.test(el.getAttribute('aria-label') || '') || !visible(el)) continue;
      const r = el.getBoundingClientRect();
      const d = Math.abs(r.top + r.height / 2 - innerHeight / 2);
      if (d < bestD) {
        bestD = d;
        best = el;
      }
    }
    return best;
  }

  function press(el) {
    if (!el) return false;
    (el.closest('button,[role="button"],a') || el).click();
    return true;
  }

  // ---------------------------------------------------------------- platform adapters
  // Each adapter answers the same questions for one site:
  //   css        site-specific rules for html.nr-hide-nav / nr-fill / nr-gest / nr-ambient
  //   isFeed()   are we on the swipeable short-video feed?
  //   video()    (optional) the playing <video>, when the generic search is not enough
  //   ambient(v) {host, layer} to draw the backdrop inside the clip, null for a
  //              window-sized backdrop behind the page, false for none
  //   step(dir)  go to the next (+1) / previous (-1) clip
  //   comments() open the comment panel          profile() creator page URL or null
  //   likeButton() / liked(btn)                  used by double-click to like
  // Hide images that fail to load; show them again if a later source loads.
  document.addEventListener('error', (e) => {
    if (e.target instanceof HTMLImageElement) e.target.classList.add('nr-broken');
  }, true);
  document.addEventListener('load', (e) => {
    if (e.target instanceof HTMLImageElement) e.target.classList.remove('nr-broken');
  }, true);

  const ARTICLE = '[data-e2e="recommend-list-item-container"]';
  const FB_CARD = 'div[data-video-id]';
  const ADAPTERS = {
    tiktok: {
      css: `
html{--nr-nav-w:84px}
html.nr-hide-nav [class*="DivSideNavPlaceholderContainer"]{display:none!important}
html.nr-fill [data-e2e="anchoring-player-column"]{padding:0!important}
html.nr-fill #column-list-container{border-radius:0!important}
/* the site keeps the feed at least 420px wide, which overflows narrow portrait windows */
html.nr-fill main[id^="main-content"]{min-width:0!important;max-width:100vw!important}
/* the sign-in dialog has a 550px-wide variant; keep it inside narrow windows */
@media (max-width:560px){
  #loginModalContentContainer{max-width:100vw!important;overflow-x:auto!important}
  #loginContainer{max-width:100vw!important;min-width:0!important}
  #loginContainer > div{max-width:100%!important;min-width:0!important;box-sizing:border-box!important}
}
/* Comment panel: no black frame; on narrow (phone-like) windows it becomes a bottom sheet
   over the clip instead of squeezing the player. */
html.nr-fill aside[class*="OneColumnSidebar"] section[class*="Comment"]{margin:0!important;border-radius:0!important;
  top:0!important;height:100vh!important;max-height:100vh!important;min-width:100%!important;max-width:none!important}
@media (max-width:640px){
  /* the sheet covers the lower part of the window; keep the floating controls out of it */
  html.nr-fill:has(aside[class*="OneColumnSidebar"] section[class*="Comment"]) #nr-bar{display:none}
  html.nr-fill aside[class*="OneColumnSidebar"]:has(section[class*="Comment"]){position:fixed!important;left:0;right:0;bottom:0;
    top:auto!important;width:100%!important;height:var(--nr-sheet-height,68vh)!important;z-index:1000;
    filter:drop-shadow(0 -8px 24px rgba(0,0,0,.5))}
  html.nr-fill aside[class*="OneColumnSidebar"]:has(section[class*="Comment"]) > div{width:100%!important;
    min-width:100%!important;max-width:none!important;height:100%!important}
  html.nr-fill aside[class*="OneColumnSidebar"] section[class*="Comment"]{position:relative!important;width:100%!important;
    min-width:100%!important;max-width:none!important;height:100%!important;max-height:none!important;
    border-radius:16px 16px 0 0!important}
}
html.nr-gest body{touch-action:pan-y pinch-zoom}
html.nr-gest ${ARTICLE}, html.nr-gest ${ARTICLE} *{-webkit-user-select:none;user-select:none}
html.nr-gest ${ARTICLE} img, html.nr-gest ${ARTICLE} video{-webkit-user-drag:none}
html.nr-gest ${ARTICLE} ::selection{background:transparent}
`,
      isFeed: () => true,
      clip: (v) => (v ? v.closest(ARTICLE) : null),
      ambient(v) {
        const host = v.closest(ARTICLE);
        return host ? { host, layer: host.querySelector('[data-e2e="anchoring-ambient"]') } : false;
      },
      step(dir) {
        const btn = document.querySelector(
          dir > 0 ? '[data-e2e="feed-navigation-next"]' : '[data-e2e="feed-navigation-prev"]'
        );
        if (btn) {
          if (btn.disabled) return false;
          btn.click();
          return true;
        }
        if (!this.clip(activeVideo())) return false;
        key(dir > 0 ? 'ArrowDown' : 'ArrowUp');
        return true;
      },
      comments() {
        return press(onScreen('[data-e2e="comment-icon"]', this.clip(activeVideo())));
      },
      profile() {
        const c = this.clip(activeVideo());
        const link =
          onScreen('a[data-e2e="video-author-avatar"]', c) ||
          onScreen('[data-e2e="anchoring-description-layer"] a[href^="/@"]', c) ||
          onScreen('main a[href^="/@"]', c);
        return link ? new URL(link.getAttribute('href'), location.origin).href : null;
      },
      likeButton() {
        const el = onScreen('[data-e2e="like-icon"]', this.clip(activeVideo()));
        return el ? el.closest('button') || el : null;
      },
      liked(btn) {
        if (btn.getAttribute('aria-pressed') === 'true') return true;
        const svg = btn.querySelector('svg');
        if (!svg) return false;
        const cs = getComputedStyle(svg);
        return /25[45],\s*(44|59),\s*(85|92)/.test(cs.fill + ' ' + cs.color);
      },
    },

    youtube: {
      css: `
html{--nr-nav-w:84px;--nr-top:56px}
html.nr-hide-nav{--nr-top:0px}
html.nr-hide-nav #masthead-container,html.nr-hide-nav ytd-mini-guide-renderer,html.nr-hide-nav tp-yt-app-drawer#guide{display:none!important}
html.nr-hide-nav ytd-page-manager#page-manager{margin:0!important}
/* YouTube re-declares the player size variables on several descendants, so override them all. */
html.nr-fill ytd-shorts,html.nr-fill ytd-shorts .reel-video-in-sequence-new,html.nr-fill ytd-shorts #reel-overlay-container,
html.nr-fill ytd-shorts ytd-reel-video-renderer{--ytd-shorts-player-height:calc(100vh - var(--nr-top))!important;
  --ytd-shorts-player-width:min(100vw,calc((100vh - var(--nr-top))*var(--ytd-shorts-player-ratio,.5625)))!important}
html.nr-fill ytd-shorts{margin-top:0!important;height:calc(100vh - var(--nr-top))!important}
html.nr-fill ytd-shorts #shorts-container{height:calc(100vh - var(--nr-top))!important}
html.nr-ambient ytd-app,html.nr-ambient ytd-app #content,html.nr-ambient ytd-page-manager,html.nr-ambient ytd-shorts{background:transparent!important}
/* let the backdrop show through the letterbox bars instead of solid black */
html.nr-ambient ytd-shorts #shorts-player,html.nr-ambient ytd-shorts .reel-video-in-sequence-thumbnail{background:transparent!important}
/* The panel slot keeps its outline while no panel is open, which shows as a stray line. */
html.nr-fill ytd-shorts #anchored-panel:not(:has(ytd-engagement-panel-section-list-renderer[visibility="ENGAGEMENT_PANEL_VISIBILITY_EXPANDED"])){
  border-color:transparent!important;outline:0!important;pointer-events:none!important}
@media (max-width:640px){
  /* narrow window: the comment panel becomes a full-width bottom sheet instead of overflowing */
  html.nr-fill ytd-shorts #anchored-panel{left:0!important;right:0!important;top:auto!important;bottom:0!important;
    width:100%!important;min-width:0!important;max-width:100vw!important;height:var(--nr-sheet-height,68vh)!important;
    transform:none!important;margin:0!important;border:0!important;box-sizing:border-box!important}
  html.nr-fill ytd-shorts #anchored-panel ytd-engagement-panel-section-list-renderer{width:100%!important;max-width:100%!important;
    height:100%!important;max-height:none!important;border-radius:16px 16px 0 0!important}
  html.nr-fill:has(ytd-shorts #anchored-panel ytd-engagement-panel-section-list-renderer[visibility="ENGAGEMENT_PANEL_VISIBILITY_EXPANDED"]) #nr-bar{display:none}
}
html.nr-gest ytd-shorts,html.nr-gest ytd-shorts *{-webkit-user-select:none;user-select:none}
html.nr-gest ytd-shorts ::selection{background:transparent}
`,
      isFeed: () => location.pathname.startsWith('/shorts'),
      video: () => document.querySelector('#shorts-player video'),
      clip: (v) => (v ? v.closest('ytd-reel-video-renderer') : null),
      ambient() {
        return this.isFeed() ? null : false;
      },
      step(dir) {
        if (!this.isFeed()) return false;
        const btn = document.querySelector(
          dir > 0 ? '#navigation-button-down button' : '#navigation-button-up button'
        );
        if (btn) {
          if (btn.disabled) return false;
          btn.click();
        } else {
          key(dir > 0 ? 'ArrowDown' : 'ArrowUp');
        }
        return true;
      },
      comments() {
        if (!this.isFeed()) return false;
        const c = this.clip(activeVideo());
        return press(
          onScreen('#comments-button button', c) ||
            onScreen('reel-action-bar-view-model > button-view-model button', c)
        );
      },
      profile() {
        const a = onScreen('a[href^="/@"]', this.clip(activeVideo()));
        const m = a && (a.getAttribute('href') || '').match(/^\/@[^/?#]+/);
        return m ? location.origin + m[0] : null;
      },
      likeButton() {
        return onScreen('like-button-view-model button, #like-button button', this.clip(activeVideo()));
      },
      liked: (btn) => btn.getAttribute('aria-pressed') === 'true',
    },

    // Facebook has no stable ids or classes; controls are found by accessible name.
    facebook: {
      // Sizes are written inline by Facebook's scripts, so the reel card (div[data-video-id]) and
      // the wrappers around it are addressed by structure and overridden with !important.
      css: `
html{--nr-nav-w:60px;--nr-top:56px}
html.nr-feed.nr-hide-nav{--nr-top:0px;--header-height:0px!important}
html.nr-feed.nr-hide-nav [role="banner"]{display:none!important}
/* the For you / Following / Profile tabs: every wrapper of theirs that does not also hold the feed */
html.nr-feed.nr-hide-nav div:has(a[href^="/reel/following"]):not(:has([role="main"])){display:none!important}
/* Facebook draws its own scrollbar thumbs */
html.nr-noscroll [data-thumb]{display:none!important}
html.nr-feed.nr-fill div:has([role="main"]),html.nr-feed.nr-fill [role="main"]{height:calc(100vh - var(--nr-top))!important;
  min-height:calc(100vh - var(--nr-top))!important;max-height:none!important}
html.nr-feed.nr-fill [role="main"] > div:first-child{height:calc(100vh - var(--nr-top))!important}
html.nr-feed.nr-fill [role="main"] > div:first-child > div{height:calc(100vh - var(--nr-top))!important;padding:0!important}
html.nr-feed.nr-fill div:has(> div > div > ${FB_CARD}){width:100%!important;height:100%!important;max-width:none!important;margin:0!important}
html.nr-feed.nr-fill div:has(> div > ${FB_CARD}),html.nr-feed.nr-fill div:has(> ${FB_CARD}){width:100%!important;height:100%!important}
html.nr-feed.nr-fill ${FB_CARD}{width:100%!important;height:100%!important;border-radius:0!important;
  --fb-unified-video-player-width:100vw!important}
/* the like / comment / share column floats over the clip instead of taking a column of its own */
html.nr-feed.nr-fill div:has(> div > ${FB_CARD}) > div:last-child:not(:has(${FB_CARD})){position:absolute!important;right:0;
  bottom:72px;height:auto!important;z-index:3}
@media (max-width:640px){
  /* narrow window: Facebook puts the comments below the clip (off screen once the clip fills
     the window), so show them as a bottom sheet over it */
  html.nr-feed.nr-fill [role="complementary"]{position:fixed!important;left:0!important;right:0!important;bottom:0!important;
    top:auto!important;width:100%!important;max-width:none!important;height:var(--nr-sheet-height,68vh)!important;
    max-height:none!important;z-index:1000;border-radius:16px 16px 0 0!important;overflow:hidden!important;
    filter:drop-shadow(0 -8px 24px rgba(0,0,0,.5))}
  html.nr-feed.nr-fill [role="complementary"] > div{height:100%!important;max-height:none!important}
  html.nr-feed.nr-fill:has([role="complementary"]) #nr-bar{display:none}
}
html.nr-feed.nr-ambient ${FB_CARD}{background:#000!important}
html.nr-feed.nr-ambient ${FB_CARD} video{background:transparent!important}
html.nr-gest ${FB_CARD},html.nr-gest ${FB_CARD} *{-webkit-user-select:none;user-select:none}
html.nr-gest ${FB_CARD} img,html.nr-gest ${FB_CARD} video{-webkit-user-drag:none}
`,
      isFeed: () => /^\/reels?(\/|$)/.test(location.pathname),
      clip: (v) => (v ? v.closest(FB_CARD) : null),
      ambient(v) {
        const host = this.isFeed() && v.closest(FB_CARD);
        return host ? { host } : false;
      },
      step(dir) {
        if (!this.isFeed()) return false;
        const btn = byLabel(dir > 0 ? /^(next card|การ์ดถัดไป)/i : /^(previous card|การ์ดก่อนหน้า)/i);
        if (btn) btn.click();
        else key(dir > 0 ? 'ArrowDown' : 'ArrowUp');
        return true;
      },
      // A reel action button by accessible name. Buttons inside the comment panel (which has its
      // own "like" and "comment" controls) never count.
      button(re) {
        for (const el of document.querySelectorAll('[role="button"][aria-label]')) {
          if (re.test(el.getAttribute('aria-label') || '') && visible(el) && !el.closest('[role="complementary"]')) return el;
        }
        return null;
      },
      // The same button opens and closes the panel.
      comments() {
        if (!this.isFeed()) return false;
        return press(this.button(/^(comment(?!\s+as)|ความคิดเห็น)/i));
      },
      profile() {
        if (!this.isFeed()) return null;
        const pic = byLabel(/^(profile picture|รูปโปรไฟล์)/i);
        const a = pic && pic.closest('a[href]');
        if (!a) return null;
        const u = new URL(a.getAttribute('href'), location.origin);
        // keep only what identifies the profile; drop tracking parameters
        const id = u.searchParams.get('id');
        return u.origin + u.pathname + (id ? '?id=' + encodeURIComponent(id) : '');
      },
      // The label carries the count ("ถูกใจ 2.3 พัน ความรู้สึก"), so match by prefix.
      likeButton() {
        if (!this.isFeed()) return null;
        return this.button(/^(like|ถูกใจ|remove like|unlike|เลิกถูกใจ|ลบถูกใจ)/i);
      },
      liked: (btn) =>
        btn.getAttribute('aria-pressed') === 'true' ||
        /^(remove like|unlike|เลิกถูกใจ|ลบถูกใจ)/i.test(btn.getAttribute('aria-label') || ''),
    },

    // Instagram: obfuscated class names, so controls are found by accessible name. The reels
    // feed is a scroll-snap list; clips are stepped by scrolling to the neighbouring <video>.
    instagram: {
      css: `
html{--nr-nav-w:72px}
html.nr-gest main,html.nr-gest main *{-webkit-user-select:none;user-select:none}
`,
      isFeed: () => /^\/reels?(\/|$)/.test(location.pathname),
      ambient() {
        return this.isFeed() ? null : false;
      },
      step(dir) {
        if (!this.isFeed()) return false;
        return scrollToNeighbour(dir);
      },
      comments() {
        return this.isFeed() && press(byLabel(/^(comment|ความคิดเห็น|แสดงความคิดเห็น)$/i));
      },
      profile() {
        const v = activeVideo();
        let n = v;
        for (let i = 0; n && i < 12; i++, n = n.parentElement) {
          for (const a of n.querySelectorAll('a[href^="/"][role="link"]')) {
            const m = (a.getAttribute('href') || '').match(/^\/([A-Za-z0-9._]+)\/(reels\/)?$/);
            if (m && !/^(reels?|explore|direct|accounts|p|stories)$/.test(m[1]) && visible(a)) return location.origin + '/' + m[1] + '/';
          }
        }
        return null;
      },
      likeButton() {
        if (!this.isFeed()) return null;
        return byLabel(/^(like|unlike|ถูกใจ|เลิกถูกใจ)$/i);
      },
      liked: (btn) => /^(unlike|เลิกถูกใจ)$/i.test(btn.getAttribute('aria-label') || ''),
    },

    // Douyin (web): the player is driven with the site's own keyboard shortcuts.
    douyin: {
      css: `
html{--nr-nav-w:72px}
/* The desktop site refuses to go narrower than 580px; let it fit a phone-shaped window. */
body{min-width:0!important}
html.nr-hide-nav #douyin-navigation{display:none!important}
html.nr-hide-nav #douyin-right-container > div:has([data-e2e="searchbar-input"]):not(:has(#slidelist)){display:none!important}
/* --nr-dy-l / --nr-dy-t: room the site's side menu and header take while they are shown */
html{--nr-dy-l:72px;--nr-dy-t:56px}
html.nr-hide-nav{--nr-dy-l:0px;--nr-dy-t:0px}
html.nr-feed.nr-fill #douyin-right-container{margin:0!important;padding:0!important;width:calc(100vw - var(--nr-dy-l))!important;max-width:100vw!important}
html.nr-feed.nr-fill #douyin-right-container > div:has(#slidelist),html.nr-feed.nr-fill #douyin-right-container div:has(> #slidelist),
html.nr-feed.nr-fill #douyin-right-container div:has(> div > #slidelist){padding:0!important;margin:0!important;width:100%!important;height:calc(100vh - var(--nr-dy-t))!important}
html.nr-feed.nr-fill #slidelist{width:100%!important;height:calc(100vh - var(--nr-dy-t))!important;padding:0!important;margin:0!important}
html.nr-feed.nr-fill #slidelist [data-e2e="slideList"]{width:100%!important;height:100%!important;inset:0!important;padding:0!important}
html.nr-feed.nr-fill #slidelist [data-e2e="slideList"] > div{width:100%!important;height:100%!important}
html.nr-feed.nr-fill [data-e2e="feed-item"],html.nr-feed.nr-fill [data-e2e="feed-active-video"]{width:100%!important;height:100%!important;border-radius:0!important}
/* Clips play without an account. While the site's menus are hidden, so is its sign-in prompt
   (it pops up by itself and covers the clip); show the menus to reach the sign-in button. The
   panel is 740px wide, so it is shrunk to fit a narrow window instead of being cut off. */
html.nr-hide-nav [id^="login-full-panel"],html.nr-hide-nav div:has(> div > #douyin-login-new-id),html.nr-hide-nav div:has(> #login-panel-new){display:none!important}
@media (max-width:760px){#login-panel-new{zoom:min(1, calc(100vw / 740px))}}
/* live-stream preview card that floats over the clip */
html.nr-feed.nr-fill [data-e2e="feed-live"]{display:none!important}
@media (max-width:640px){
  /* narrow window: the comment / related panel becomes a bottom sheet instead of squeezing the
     clip. The site closes the panel by giving it zero width, so its width is left alone and the
     336px panel is zoomed up to the window width instead. */
  html.nr-fill [data-e2e="feed-active-video"] > .playerContainer{width:100%!important}
  html.nr-fill [data-e2e="feed-active-video"] > #videoSideCard{position:absolute!important;right:0!important;left:auto!important;
    top:auto!important;bottom:0!important;zoom:calc(100vw / 336px);
    height:calc(var(--nr-sheet-height,68vh) / (100vw / 336px))!important;z-index:60;
    border-radius:13px 13px 0 0;overflow:hidden;filter:drop-shadow(0 -8px 24px rgba(0,0,0,.5))}
  html.nr-fill #videoSideCard #relatedVideoCard{height:100%!important}
}
/* the site's own up / down arrows sit on top of the like and comment counts; swipes, the wheel,
   the arrow keys and Need Reels' own buttons still change clips */
html.nr-feed.nr-gest.nr-fill div:has(> [data-e2e="video-switch-prev-arrow"]){display:none!important}
html.nr-gest [data-e2e="feed-active-video"],html.nr-gest [data-e2e="feed-active-video"] *{-webkit-user-select:none;user-select:none}
`,
      isFeed: () => !!document.querySelector('[data-e2e="feed-active-video"]'),
      // the active slide can also hold a hidden or thumbnail-sized <video>; take the real clip
      video() {
        for (const v of document.querySelectorAll('[data-e2e="feed-active-video"] video')) {
          if (v.getBoundingClientRect().width > 200) return v;
        }
        return null;
      },
      ambient() {
        return this.isFeed() ? null : false;
      },
      step(dir) {
        if (!this.isFeed()) return false;
        const btn = document.querySelector(
          dir > 0 ? '[data-e2e="video-switch-next-arrow"]' : '[data-e2e="video-switch-prev-arrow"]'
        );
        if (btn) btn.click();
        else key(dir > 0 ? 'ArrowDown' : 'ArrowUp');
        return true;
      },
      comments() {
        return press(onScreen('[data-e2e="feed-comment-icon"]', document.querySelector('[data-e2e="feed-active-video"]')));
      },
      profile() {
        const a = onScreen('a[href*="/user/"]', document.querySelector('[data-e2e="feed-active-video"]'));
        return a ? new URL(a.getAttribute('href'), location.origin).href.split('?')[0] : null;
      },
      likeButton() {
        return onScreen('[data-e2e="video-player-digg"]', document.querySelector('[data-e2e="feed-active-video"]'));
      },
      liked: (btn) => btn.getAttribute('data-e2e-state') === 'video-player-digged',
    },
  };

  // For feeds that are a scroll-snap list of clips: bring the next / previous <video> to the
  // middle of the window.
  function scrollToNeighbour(dir) {
    const cur = activeVideo();
    if (!cur) return false;
    const mid = (v) => { const r = v.getBoundingClientRect(); return r.top + r.height / 2; };
    const here = mid(cur);
    let best = null;
    for (const v of document.querySelectorAll('video')) {
      if (v === cur) continue;
      const d = (mid(v) - here) * dir;
      if (d > 40 && (!best || d < best.d)) best = { v, d };
    }
    if (!best) return false;
    best.v.scrollIntoView({ behavior: 'smooth', block: 'center' });
    return true;
  }
  const P = ADAPTERS[PLATFORM];
  installCss(BASE_CSS + P.css);

  let lastStep = 0;
  function step(dir) {
    const now = Date.now();
    if (now - lastStep < 350) return false;
    if (!P.step(dir)) return false;
    lastStep = now;
    lastDir = dir < 0 ? -1 : 1;
    return true;
  }

  // Sponsored clips that still reach the TikTok feed (first page, other endpoints): move on
  // in the direction the viewer was going. Recognised by the id recorded from the feed data,
  // or by the "Sponsored" chip the site puts on the clip.
  let lastDir = 1;
  let adSkips = 0;
  if (PLATFORM === 'tiktok') {
    const skipped = new Set();
    setInterval(() => {
      if (!S.skip_ads || S.peek || !P.isFeed()) return;
      const v = activeVideo();
      const card = v && v.closest(ARTICLE);
      if (!card) return;
      const wrap = card.querySelector('[id^="xgwrapper-"]');
      const id = wrap ? wrap.id.split('-').pop() : '';
      const key = id || card.id;
      if (!key || skipped.has(key)) return;
      let ad = !!id && AD_IDS.has(id);
      // The site's own "Sponsored" chip, drawn in the description layer of the current clip.
      // That layer lags behind a step for a moment, so it is only trusted once things settle.
      if (!ad && Date.now() - lastStep > 1200) {
        const tag = document.querySelector('[data-e2e="anchoring-description-layer"] [data-e2e="ad-tag"]');
        ad = !!tag && tag.getClientRects().length > 0;
      }
      if (!ad) return;
      // Marked as handled only once the feed really moved, so a refused step is retried.
      if (step(lastDir)) {
        skipped.add(key);
        adSkips += 1;
      }
    }, 600);
  }

  function openComments() {
    return P.comments();
  }

  function openProfile() {
    const url = P.profile();
    if (!url) return false;
    send('open_profile', url);
    return true;
  }

  const HEART = 'M12 21s-7.5-4.6-9.6-9.3C.9 8.2 2.9 4.5 6.6 4.5c2.1 0 3.7 1.1 5.4 3 1.7-1.9 3.3-3 5.4-3 3.7 0 5.7 3.7 4.2 7.2C19.5 16.4 12 21 12 21z';
  function heart(x, y) {
    const root = R();
    if (!root) return;
    const h = document.createElement('div');
    h.className = 'nr-heart';
    h.style.left = x + 'px';
    h.style.top = y + 'px';
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', HEART);
    svg.appendChild(path);
    h.appendChild(svg);
    root.appendChild(h);
    setTimeout(() => h.remove(), 900);
  }

  // Likes the current clip (never un-likes) and shows the heart where the user clicked.
  function like(x, y) {
    const btn = P.likeButton();
    if (!btn) return false;
    if (!P.liked(btn)) btn.click();
    heart(x, y);
    return true;
  }

  function setNav(hidden, persist) {
    S.hide_nav = !!hidden;
    syncClasses();
    placeBar();
    if (persist) send('set', 'hide_nav=' + (S.hide_nav ? 1 : 0));
  }

  // ---------------------------------------------------------------- ambient backdrop
  let amb = null;
  let ctx = null;
  let ambTimer = 0;

  function ambientTick() {
    if (!S.ambient || document.hidden) return;
    const v = activeVideo();
    if (!v || v.readyState < 2 || !v.videoWidth) return;
    const spot = P.ambient(v);
    if (spot === false) return;
    if (!amb) {
      amb = document.createElement('canvas');
      amb.className = 'nr-amb';
      amb.setAttribute('aria-hidden', 'true');
      ctx = amb.getContext('2d', { alpha: false });
    }
    let r;
    if (spot && spot.host) {
      const parent = spot.layer || spot.host;
      if (amb.parentNode !== parent) {
        amb.classList.remove('on', 'nr-global');
        if (spot.layer) parent.appendChild(amb);
        else parent.insertBefore(amb, parent.firstChild);
      }
      r = spot.host.getBoundingClientRect();
    } else {
      // No suitable element in the clip: one window-sized backdrop behind the page.
      if (!document.body) return;
      if (amb.parentNode !== document.body) {
        amb.classList.remove('on');
        amb.classList.add('nr-global');
        document.body.appendChild(amb);
      }
      r = { width: innerWidth, height: innerHeight };
    }
    const W = 64;
    const H = Math.max(16, Math.min(160, Math.round((W * r.height) / Math.max(1, r.width))));
    if (amb.width !== W || amb.height !== H) {
      amb.width = W;
      amb.height = H;
    }
    const sc = Math.max(W / v.videoWidth, H / v.videoHeight);
    const dw = v.videoWidth * sc;
    const dh = v.videoHeight * sc;
    try {
      ctx.drawImage(v, (W - dw) / 2, (H - dh) / 2, dw, dh);
      amb.classList.add('on');
    } catch (_) {}
  }

  function restartAmbient() {
    clearInterval(ambTimer);
    ambTimer = 0;
    if (S.ambient) {
      const fps = Math.max(1, Math.min(30, Number(S.ambient_fps) || 10));
      ambTimer = setInterval(ambientTick, Math.round(1000 / fps));
    }
  }

  // ---------------------------------------------------------------- auto next
  document.addEventListener(
    'timeupdate',
    (e) => {
      const v = e.target;
      if (!S.auto_next || S.peek || !(v instanceof HTMLVideoElement)) return;
      const prev = v.__tdT || 0;
      const cur = v.currentTime;
      v.__tdT = cur;
      const dur = v.duration;
      if (!isFinite(dur) || dur < 1.5) return;
      // The player loops, so "finished" shows up as the clock wrapping to the start.
      if (prev > dur - 0.7 && cur < 0.5 && v === activeVideo()) step(1);
    },
    true
  );
  document.addEventListener(
    'ended',
    (e) => {
      if (S.auto_next && !S.peek && e.target === activeVideo()) step(1);
    },
    true
  );

  // ---------------------------------------------------------------- gestures (mouse drag + touch)
  const IGNORE =
    'input,textarea,select,[contenteditable="true"],[role="textbox"],[role="complementary"],#nr-bar,#nr-drag,#nr-modal,' +
    '[data-e2e="anchoring-progress-bar"],[data-e2e="cinema-playback-control-volume"],[role="slider"]';
  let g = null;
  let swallowClickUntil = 0;

  document.addEventListener(
    'pointerdown',
    (e) => {
      g = null;
      if (!S.gestures || !e.isPrimary) return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      if (e.target instanceof Element && e.target.closest(IGNORE)) return;
      g = { x: e.clientX, y: e.clientY, t: Date.now(), type: e.pointerType, moved: false };
    },
    true
  );

  document.addEventListener(
    'pointermove',
    (e) => {
      if (!g || g.moved) return;
      if (Math.abs(e.clientX - g.x) + Math.abs(e.clientY - g.y) > 10) {
        g.moved = true;
        const sel = getSelection();
        if (sel && !sel.isCollapsed) sel.removeAllRanges();
      }
    },
    true
  );

  document.addEventListener('selectstart', (e) => {
    if (g && !(e.target instanceof Element && e.target.closest(IGNORE))) e.preventDefault();
  }, true);
  document.addEventListener('dragstart', (e) => {
    if (S.gestures && g) e.preventDefault();
  }, true);
  document.addEventListener('pointercancel', () => { g = null; }, true);

  document.addEventListener(
    'pointerup',
    (e) => {
      const s = g;
      g = null;
      if (!s) return;
      const dx = e.clientX - s.x;
      const dy = e.clientY - s.y;
      const ax = Math.abs(dx);
      const ay = Math.abs(dy);
      if (Date.now() - s.t > 900 || Math.max(ax, ay) < 64) return;

      let done = false;
      if (ay > ax * 1.4) {
        // Touch already scrolls the feed natively; only mouse drags need help.
        if (s.type === 'mouse' && !S.peek) done = step(dy < 0 ? 1 : -1);
      } else if (ax > ay * 1.4) {
        const w = innerWidth;
        const edge = Math.max(72, w * 0.22);
        const fromLeft = s.x < edge;
        const fromRight = s.x > w - edge;
        if (S.peek) {
          if (dx < 0) { send('close_peek'); done = true; }
        } else if (dx > 0 && fromLeft) {
          setNav(false, true); done = true;          // left edge -> centre: show menu
        } else if (dx < 0 && fromRight) {
          done = openComments();                     // right edge -> centre: comments
        } else if (dx < 0) {
          setNav(true, true); done = true;           // centre -> left: hide menu
        } else if (dx > 0) {
          done = openProfile();                      // centre -> right: creator profile
        }
      }
      if (done) swallowClickUntil = Date.now() + 80;
    },
    true
  );

  document.addEventListener(
    'click',
    (e) => {
      if (Date.now() < swallowClickUntil) {
        e.preventDefault();
        e.stopPropagation();
      }
    },
    true
  );

  // ---------------------------------------------------------------- double-click to like
  document.addEventListener(
    'dblclick',
    (e) => {
      if (!S.dbl_like || S.peek || !P.isFeed()) return;
      const t = e.target;
      if (!(t instanceof Element) || t.closest(IGNORE + ',a,button,[role="button"]')) return;
      const v = activeVideo();
      if (!v) return;
      const r = v.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) return;
      e.preventDefault();
      e.stopPropagation(); // keeps the site from treating it as "toggle fullscreen"
      like(e.clientX, e.clientY);
    },
    true
  );

  // ---------------------------------------------------------------- floating bar + drag strip
  const ICONS = {
    menu: 'M5 5h5v5H5z M14 5h5v5h-5z M5 14h5v5H5z M14 14h5v5h-5z',
    sidebar: 'M4 5h16v14H4z M9.5 5v14',
    back: 'M14.5 6l-6 6 6 6',
    forward: 'M9.5 6l6 6-6 6',
    reload: 'M19 12a7 7 0 1 1-2.05-4.95 M19 4.5V8.5h-4',
    rotate: 'M7.5 3h9v18h-9z M11 17.5h2',
    move: 'M12 3v18 M3 12h18 M9 6l3-3 3 3 M9 18l3 3 3-3 M6 9l-3 3 3 3 M18 9l3 3-3 3',
    close: 'M6 6l12 12 M18 6L6 18',
    settings: 'M4 7h9 M17 7h3 M4 17h3 M11 17h9 M15 4.5v5 M9 14.5v5',
    tiktok: 'M10 17a3 3 0 1 1-3-3 M10 17V4.5 M10 4.5c.6 2.7 2.6 4.3 5.5 4.5',
    youtube: 'M3.5 7.5h17v9h-17z M10.3 9.8l4.2 2.2-4.2 2.2z',
    facebook: 'M14.8 4.5h-1.7A3.1 3.1 0 0 0 10 7.6V20 M7 11.5h7',
    instagram: 'M7.5 4h9A3.5 3.5 0 0 1 20 7.5v9a3.5 3.5 0 0 1-3.5 3.5h-9A3.5 3.5 0 0 1 4 16.5v-9A3.5 3.5 0 0 1 7.5 4z M12 8.6a3.4 3.4 0 1 0 0 6.8 3.4 3.4 0 0 0 0-6.8z M16.6 7.4h.01',
    douyin: 'M9.5 17.5a3 3 0 1 1-3-3 M9.5 17.5V4 M9.5 4c.4 2.6 2.4 4.4 5 4.6 M14.5 12.5v4a5 5 0 0 1-5 5',
    auto: 'M6 5l9 7-9 7z M18.5 5v14',
    through: 'M6 4l5 15 2.3-6.2L19.5 10.5z',
    pin: 'M9 4h6l-1 6 3 3H7l3-3z M12 13v7',
    titlebar: 'M4 5h16v14H4z M4 9.5h16',
    ambient: 'M9 9h6v6H9z M12 3.5v2 M12 18.5v2 M3.5 12h2 M18.5 12h2 M6 6l1.4 1.4 M16.6 16.6L18 18 M18 6l-1.4 1.4 M7.4 16.6L6 18',
    fill: 'M4 9V4h5 M20 9V4h-5 M4 15v5h5 M20 15v5h-5',
    heart: 'M12 20s-7-4.4-8.6-8.6C2.2 8.2 4 5 7.2 5c1.9 0 3.3 1 4.8 2.7C13.5 6 14.9 5 16.8 5 20 5 21.8 8.2 20.6 11.4 19 15.6 12 20 12 20z',
    swipe: 'M4 12h16 M8 8l-4 4 4 4 M16 8l4 4-4 4',
    scroll: 'M12 4v16 M9 7l3-3 3 3 M9 17l3 3 3-3',
    down: 'M6 9l6 6 6-6',
    up: 'M6 15l6-6 6 6',
    comment: 'M4 5h16v11H11l-4 4v-4H4z',
    bell: 'M6.5 16.5V11a5.5 5.5 0 0 1 9.4-3.9 M17.5 12v4.5h-11 M10.5 19.5h3 M4 4l16 16',
  };
  const SVG = 'http://www.w3.org/2000/svg';
  // UI language. English is the key and Thai is written inline at each call; every other
  // language comes from inject/locales/<code>.json (see LOCALES in main.rs). A missing entry
  // falls back to English. To add a language: add the JSON file, list it in main.rs and
  // settings.rs::LANGUAGES, and add its native name here.
  const I18N = window.__NR_I18N__ || {};
  const LANG_NAMES = {
    auto: 'Auto',
    en: 'English',
    th: 'ไทย',
    ja: '日本語',
    zh: '简体中文',
    'zh-TW': '繁體中文',
    ko: '한국어',
    vi: 'Tiếng Việt',
    id: 'Bahasa Indonesia',
    ms: 'Bahasa Melayu',
    fil: 'Filipino',
    hi: 'हिन्दी',
    bn: 'বাংলা',
    es: 'Español',
    pt: 'Português',
    fr: 'Français',
    it: 'Italiano',
    de: 'Deutsch',
    nl: 'Nederlands',
    sv: 'Svenska',
    ru: 'Русский',
    uk: 'Українська',
    pl: 'Polski',
    cs: 'Čeština',
    ro: 'Română',
    hu: 'Magyar',
    el: 'Ελληνικά',
    tr: 'Türkçe',
    ar: 'العربية',
    fa: 'فارسی',
    he: 'עברית',
  };
  // Maps a browser language tag to one of the codes above.
  const systemLang = () => {
    const tag = (navigator.language || 'en').toLowerCase();
    const base = tag.split('-')[0];
    if (base === 'zh') return /-(tw|hk|mo|hant)/.test(tag) ? 'zh-TW' : 'zh';
    const alias = { tl: 'fil', in: 'id', iw: 'he', nb: 'sv', no: 'sv' };
    const code = alias[base] || base;
    return LANG_NAMES[code] && code !== 'auto' ? code : 'en';
  };
  // A choice made in this window wins until restart (the boot settings are fixed per window).
  let langPick = null;
  try {
    langPick = sessionStorage.getItem('nr-lang');
  } catch (e) {}
  const LANG_SET = LANG_NAMES[langPick] ? langPick : LANG_NAMES[S.language] ? S.language : 'auto';
  const LANG = LANG_SET === 'auto' ? systemLang() : LANG_SET;
  const RTL = LANG === 'ar' || LANG === 'fa' || LANG === 'he';
  const T = (en, th) => (I18N[LANG] && I18N[LANG][en]) || (LANG === 'th' && th) || en;

  const PLATFORMS = {
    tiktok: 'TikTok',
    youtube: 'YouTube Shorts',
    facebook: 'Facebook Reels',
    instagram: 'Instagram Reels',
    douyin: 'Douyin',
  };
  const POS_KEY = 'needreels.bar.pos';
  const OPEN_KEY = 'needreels.bar.open';
  let bar = null;

  function store(key, value) {
    try {
      if (value === undefined) return JSON.parse(localStorage.getItem(key));
      localStorage.setItem(key, JSON.stringify(value));
    } catch (_) {}
    return null;
  }

  function button(icon, title, fn, cls) {
    const b = document.createElement('button');
    b.type = 'button';
    b.title = title;
    b.setAttribute('aria-label', title);
    if (cls) b.className = cls;
    const svg = document.createElementNS(SVG, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    const path = document.createElementNS(SVG, 'path');
    path.setAttribute('d', ICONS[icon]);
    svg.appendChild(path);
    b.appendChild(svg);
    if (fn) {
      b.addEventListener('click', (e) => {
        e.stopPropagation();
        fn();
      });
    }
    return b;
  }

  // Applies the saved position (fractions of the viewport), clamped so the button can
  // never end up off screen, and opens the list towards the side with more room.
  function placeBar() {
    if (!bar) return;
    const pos = store(POS_KEY);
    if (pos && typeof pos.x === 'number' && typeof pos.y === 'number') {
      const x = Math.min(Math.max(4, pos.x * innerWidth), Math.max(4, innerWidth - 36));
      const y = Math.min(Math.max(4, pos.y * innerHeight), Math.max(4, innerHeight - 36));
      bar.style.left = x + 'px';
      bar.style.top = y + 'px';
      bar.classList.add('nr-custom');
    } else {
      bar.style.left = '';
      bar.style.top = '';
      bar.classList.remove('nr-custom');
    }
    const top = bar.style.top ? parseFloat(bar.style.top) : innerHeight / 2 - 16;
    // Default spot is mid height: open downwards there, upwards only in the lower half.
    bar.classList.toggle('nr-up', top + 16 > innerHeight / 2 + 1);
    bar.classList.toggle('nr-right', (bar.style.left ? parseFloat(bar.style.left) : 12) + 16 > innerWidth / 2);
    edgeCheck(top);
    reportCt();
  }

  // No room on the line opposite the menu (button at the very top or bottom edge).
  function edgeCheck(top) {
    const up = top + 16 > innerHeight / 2 + 1;
    bar.classList.toggle('nr-tight', up ? top > innerHeight - 80 : top < 48);
    // space for the menu on its side of the button; it wraps into a second column when short
    bar.style.setProperty('--nr-room', Math.max(120, up ? top + 32 - 8 : innerHeight - top - 8) + 'px');
  }

  function setOpen(open) {
    if (!bar) return;
    bar.classList.toggle('nr-open', !!open);
    bar.firstChild.setAttribute('aria-expanded', open ? 'true' : 'false');
    store(OPEN_KEY, !!open);
  }

  function mountUi() {
    const root = R();
    if (!root || (bar && bar.isConnected)) return;
    if (bar) bar.remove();
    const old = document.getElementById('nr-drag');
    if (old) old.remove();

    bar = document.createElement('div');
    bar.id = 'nr-bar';
    const handle = button('menu', T('Need Reels controls - click to open, drag to move, double-click to reset', 'แถบควบคุม Need Reels - คลิกเพื่อเปิด ลากเพื่อย้าย ดับเบิลคลิกเพื่อรีเซ็ต'), null, 'nr-handle');
    const items = document.createElement('div');
    items.className = 'nr-items';
    if (S.peek) {
      items.append(
        button('close', T('Close and return to the feed', 'ปิดและกลับไปที่ฟีด'), () => send('close_peek')),
        button('back', T('Back', 'ย้อนกลับ'), () => history.back()),
        button('forward', T('Forward', 'ไปข้างหน้า'), () => history.forward()),
        button('reload', T('Reload', 'โหลดใหม่'), () => location.reload()),
        button('settings', T('Settings', 'ตั้งค่า'), () => openSettings())
      );
    } else {
      const mover = button('move', T('Drag to move the window', 'ลากเพื่อย้ายหน้าต่าง'), null, 'nr-move');
      mover.addEventListener('pointerdown', (e) => {
        if (e.button === 0) {
          e.preventDefault();
          send('drag');
        }
      });
      items.append(
        button('sidebar', T('Show / hide the side menu', 'แสดง / ซ่อนเมนูด้านข้าง'), () => setNav(!S.hide_nav, true)),
        button('back', T('Back', 'ย้อนกลับ'), () => history.back()),
        button('forward', T('Forward', 'ไปข้างหน้า'), () => history.forward()),
        button('reload', T('Reload', 'โหลดใหม่'), () => location.reload()),
        button('rotate', T('Portrait / landscape', 'แนวตั้ง / แนวนอน'), () => send('toggle', 'portrait')),
        button('settings', T('Settings', 'ตั้งค่า'), () => openSettings()),
        mover
      );
    }
    bar.append(handle, items);
    renderPins();
    if (!S.peek) {
      const pfs = document.createElement('div');
      pfs.className = 'nr-pfs';
      for (const name in PLATFORMS) {
        pfs.append(button(name, PLATFORMS[name], () => send('platform', name), name === PLATFORM ? 'nr-on' : ''));
      }
      bar.append(pfs);
    }

    // Drag the handle to move the controls; a plain click opens or closes the list.
    // Moves are tracked on the window (not the button) so a fast drag cannot escape it.
    let d = null;
    const onMove = (e) => {
      if (!d || e.pointerId !== d.id) return;
      e.preventDefault();
      e.stopPropagation();
      const dx = e.clientX - d.x;
      const dy = e.clientY - d.y;
      if (!d.moved && Math.abs(dx) + Math.abs(dy) < 5) return;
      d.moved = true;
      bar.classList.add('nr-dragging', 'nr-custom');
      const x = Math.min(Math.max(4, d.left + dx), innerWidth - 36);
      const y = Math.min(Math.max(4, d.top + dy), innerHeight - 36);
      d.nx = x;
      d.ny = y;
      bar.style.left = x + 'px';
      bar.style.top = y + 'px';
      bar.classList.toggle('nr-up', y + 16 > innerHeight / 2 + 1);
      bar.classList.toggle('nr-right', x + 16 > innerWidth / 2);
      edgeCheck(y);
    };
    const onEnd = (e) => {
      if (!d || (e.pointerId !== undefined && e.pointerId !== d.id)) return;
      const { moved, nx, ny, id } = d;
      d = null;
      removeEventListener('pointermove', onMove, true);
      removeEventListener('pointerup', onEnd, true);
      removeEventListener('pointercancel', onEnd, true);
      removeEventListener('blur', onEnd);
      try { handle.releasePointerCapture(id); } catch (_) {}
      bar.classList.remove('nr-dragging');
      if (moved) {
        reportCt();
        store(POS_KEY, { x: nx / innerWidth, y: ny / innerHeight });
        swallowClickUntil = Date.now() + 80;
      } else if (e.type === 'pointerup') {
        setOpen(!bar.classList.contains('nr-open'));
      }
    };
    handle.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 || d) return;
      e.preventDefault(); // no native drag / text selection, which would cancel the pointer
      const r = bar.getBoundingClientRect();
      d = { id: e.pointerId, x: e.clientX, y: e.clientY, left: r.left, top: r.top, moved: false, nx: r.left, ny: r.top };
      try { handle.setPointerCapture(e.pointerId); } catch (_) {}
      addEventListener('pointermove', onMove, true);
      addEventListener('pointerup', onEnd, true);
      addEventListener('pointercancel', onEnd, true);
      addEventListener('blur', onEnd);
    });
    bar.addEventListener('dragstart', (e) => e.preventDefault());
    handle.addEventListener('dblclick', () => {
      try { localStorage.removeItem(POS_KEY); } catch (_) {}
      placeBar();
    });
    handle.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        setOpen(!bar.classList.contains('nr-open'));
      }
    });

    root.appendChild(bar);
    const open = store(OPEN_KEY);
    setOpen(open === null ? !!S.peek : open);
    placeBar();

    const drag = document.createElement('div');
    drag.id = 'nr-drag';
    drag.addEventListener('pointerdown', (e) => {
      if (e.button === 0) send('drag');
    });
    root.appendChild(drag);
  }
  addEventListener('resize', placeBar);

  // ---------------------------------------------------------------- settings dialog
  // Everything that can be pinned next to the menu button. `flag` entries are on/off settings
  // (lit while on); the others run once. Keep the ids in step with PIN_IDS on the Rust side.
  const PINS = {
    auto_next: { icon: 'auto', flag: true, label: T('Auto-play next', 'เล่นถัดไปอัตโนมัติ') },
    click_through: { icon: 'through', flag: true, label: T('Click-through', 'คลิกทะลุ') },
    always_on_top: { icon: 'pin', flag: true, label: T('Always on top', 'อยู่บนสุด') },
    hide_titlebar: { icon: 'titlebar', flag: true, label: T('Hide title bar', 'ซ่อน title bar') },
    hide_nav: { icon: 'sidebar', flag: true, label: T('Hide site menus', 'ซ่อนเมนูเว็บ') },
    portrait: { icon: 'rotate', flag: true, label: T('Portrait layout', 'แนวตั้ง') },
    ambient: { icon: 'ambient', flag: true, label: T('Ambient backdrop', 'เงาสะท้อนเบลอ') },
    fill: { icon: 'fill', flag: true, label: T('Edge-to-edge', 'เต็มขอบ') },
    dbl_like: { icon: 'heart', flag: true, label: T('Double-click like', 'ดับเบิลคลิกหัวใจ') },
    gestures: { icon: 'swipe', flag: true, label: T('Gestures', 'ท่าปัด') },
    hide_scrollbars: { icon: 'scroll', flag: true, label: T('Hide scrollbars', 'ซ่อนแถบเลื่อน') },
    mute_alerts: { icon: 'bell', flag: true, label: T('FB do not disturb', 'FB ไม่รบกวน') },
    next: { icon: 'down', label: T('Next clip', 'คลิปถัดไป'), run: () => step(1) },
    prev: { icon: 'up', label: T('Previous clip', 'คลิปก่อนหน้า'), run: () => step(-1) },
    comments: { icon: 'comment', label: T('Comments', 'คอมเมนต์'), run: () => openComments() },
    back: { icon: 'back', label: T('Back', 'ย้อนกลับ'), run: () => history.back() },
    forward: { icon: 'forward', label: T('Forward', 'ไปข้างหน้า'), run: () => history.forward() },
    reload: { icon: 'reload', label: T('Reload', 'โหลดใหม่'), run: () => location.reload() },
    settings: { icon: 'settings', label: T('Settings', 'ตั้งค่า'), run: () => openSettings() },
  };
  const MAX_PINS = 8;
  const pinList = () => (Array.isArray(S.pins) ? S.pins : []).filter((id) => PINS[id]).slice(0, MAX_PINS);

  function runPin(id) {
    const p = PINS[id];
    if (!p) return;
    if (!p.flag) return void p.run();
    if (id === 'hide_nav') return void setNav(!S.hide_nav, true);
    S[id] = !S[id]; // optimistic; the host pushes the real state right back
    renderPins();
    syncClasses();
    send('toggle', id);
  }

  // The host keeps the click-through button clickable while click-through is on; for that it
  // needs to know where the button is.
  let ctSent = null;
  function reportCt() {
    if (S.peek) return;
    const b = bar && bar.querySelector('[data-pin="click_through"]');
    const r = b && b.getBoundingClientRect();
    const v = r && r.width > 0 && r.height > 0 ? [r.left, r.top, r.width, r.height].map((n) => Math.round(n)).join(',') : '';
    if (v !== ctSent) {
      ctSent = v;
      send('ct_rect', v);
    }
  }

  function renderPins() {
    if (!bar || S.peek) return;
    let box = bar.querySelector('.nr-pins');
    if (!box) {
      box = el('div', 'nr-pins');
      bar.append(box);
    }
    const list = pinList();
    const sig = list.join(',');
    if (box.dataset.sig !== sig) {
      box.textContent = '';
      for (const id of list) {
        const b = button(PINS[id].icon, PINS[id].label, () => runPin(id));
        b.dataset.pin = id;
        box.append(b);
      }
      box.dataset.sig = sig;
    }
    bar.style.setProperty('--nr-pins', String(list.length));
    bar.classList.toggle('nr-haspins', list.length > 0);
    bar.classList.toggle('nr-ph', S.pins_side === 'horizontal');
    for (const b of box.children) {
      const p = PINS[b.dataset.pin];
      const on = !!(p.flag && S[b.dataset.pin]);
      b.classList.toggle('nr-on', on);
      if (p.flag) b.setAttribute('aria-pressed', on ? 'true' : 'false');
    }
    reportCt();
  }

  let modal = null;
  let chips = null;
  let sideSeg = null;
  let switches = {};
  let range = null;
  let rangeVal = null;

  function el(tag, cls, text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function row(label, hint, control) {
    const r = el('div', 'nr-row');
    const l = el('div');
    l.append(el('div', null, label));
    if (hint) l.append(el('small', null, hint));
    r.append(l, control);
    return r;
  }

  function toggleRow(key, label, hint) {
    const b = el('button', 'nr-sw');
    b.type = 'button';
    b.setAttribute('role', 'switch');
    b.setAttribute('aria-label', label);
    b.addEventListener('click', () => {
      S[key] = !S[key]; // optimistic; the host pushes the real state right back
      refreshSettings();
      syncClasses();
      send('toggle', key);
    });
    switches[key] = b;
    return row(label, hint, b);
  }

  // Result of "Check for updates", shown under the buttons. The app reports progress
  // through window.__NR__.updateStatus.
  let updNote = null;
  function updateStatus(kind, detail) {
    if (!updNote || !updNote.isConnected) return;
    const text = {
      checking: T('Checking for updates...', 'กำลังตรวจหาอัปเดต...'),
      downloading: T('Downloading update', 'กำลังดาวน์โหลดอัปเดต') + (detail ? ' v' + detail : '') + '...',
      latest: T('You have the latest version', 'เป็นเวอร์ชันล่าสุดแล้ว'),
      failed: T('Update check failed', 'ตรวจหาอัปเดตไม่สำเร็จ') + (detail ? ': ' + detail : ''),
    }[kind];
    updNote.textContent = text || '';
    updNote.hidden = !text;
    updNote.classList.toggle('nr-bad', kind === 'failed');
  }

  function actionButton(label, fn, cls) {
    const b = el('button', 'nr-btn' + (cls ? ' ' + cls : ''), label);
    b.type = 'button';
    b.addEventListener('click', fn);
    return b;
  }

  function refreshSettings() {
    if (!modal) return;
    for (const k in switches) switches[k].setAttribute('aria-checked', S[k] ? 'true' : 'false');
    if (range && document.activeElement !== range) range.value = String(S.opacity);
    if (rangeVal) rangeVal.textContent = (range ? range.value : S.opacity) + '%';
    const list = pinList();
    if (chips) {
      for (const c of chips.children) {
        const i = list.indexOf(c.dataset.pin);
        c.classList.toggle('nr-on', i >= 0);
        c.setAttribute('aria-pressed', i >= 0 ? 'true' : 'false');
        c.lastChild.textContent = i >= 0 ? String(i + 1) : '+';
      }
    }
    if (sideSeg) {
      for (const b of sideSeg.children) b.classList.toggle('nr-on', b.dataset.side === (S.pins_side === 'horizontal' ? 'horizontal' : 'vertical'));
    }
  }

  function togglePin(id) {
    const list = pinList();
    const i = list.indexOf(id);
    if (i >= 0) list.splice(i, 1);
    else if (list.length < MAX_PINS) list.push(id);
    S.pins = list;
    renderPins();
    refreshSettings();
    send('pins', list.join(','));
  }

  function closeSettings() {
    if (modal) modal.remove();
    modal = null;
    switches = {};
    range = rangeVal = chips = sideSeg = null;
  }

  function openSettings() {
    const root = R();
    if (!root) return;
    if (modal) return closeSettings();
    modal = el('div');
    modal.id = 'nr-modal';
    modal.setAttribute('role', 'dialog');
    modal.dir = RTL ? 'rtl' : 'ltr';
    modal.lang = LANG;
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', T('Need Reels settings', 'ตั้งค่า Need Reels'));
    modal.addEventListener('pointerdown', (e) => {
      if (e.target === modal) closeSettings();
    });

    const card = el('div', 'nr-card');
    const head = el('div', 'nr-head');
    head.append(el('div', null, T('Need Reels settings', 'ตั้งค่า Need Reels') + (S.version ? '  v' + S.version : '')));
    const x = el('button', 'nr-x');
    x.type = 'button';
    x.setAttribute('aria-label', T('Close', 'ปิด'));
    const xs = document.createElementNS(SVG, 'svg');
    xs.setAttribute('viewBox', '0 0 24 24');
    const xp = document.createElementNS(SVG, 'path');
    xp.setAttribute('d', ICONS.close);
    xs.appendChild(xp);
    x.appendChild(xs);
    x.addEventListener('click', closeSettings);
    head.append(x);
    card.append(head);

    card.append(el('div', 'nr-sec', T('Platform', 'แพลตฟอร์ม')));
    const seg = el('div', 'nr-seg');
    for (const name in PLATFORMS) {
      seg.append(actionButton(PLATFORMS[name], () => send('platform', name), name === PLATFORM ? 'nr-on' : ''));
    }
    card.append(seg);

    card.append(el('div', 'nr-sec', T('Playback & view (all platforms)', 'การเล่นและมุมมอง (ใช้กับทุกแพลตฟอร์ม)')));
    card.append(
      toggleRow('auto_next', T('Auto-play next clip', 'เล่นคลิปถัดไปอัตโนมัติ')),
      toggleRow('skip_ads', T('Skip sponsored clips', 'ข้ามคลิปโฆษณา'), T('TikTok only', 'เฉพาะ TikTok')),
      toggleRow('dbl_like', T('Double-click to like', 'ดับเบิลคลิกเพื่อกดหัวใจ')),
      toggleRow('hide_nav', T('Hide site menus', 'ซ่อนเมนูของเว็บ')),
      toggleRow('fill', T('Edge-to-edge player', 'คลิปและคอมเมนต์เต็มขอบ'), T('No padding or rounded frame', 'ไม่มีขอบดำและมุมโค้ง')),
      toggleRow('ambient', T('Blurred ambient backdrop', 'เงาสะท้อนเบลอหลังคลิป')),
      toggleRow('hide_scrollbars', T('Hide scrollbars', 'ซ่อนแถบเลื่อน'), T('Pages still scroll normally', 'ยังเลื่อนหน้าได้ตามปกติ')),
      toggleRow('gestures', T('Swipe / drag gestures', 'ท่าปัดและลากเมาส์')),
      toggleRow(
        'mute_alerts',
        T('Facebook: do not disturb', 'Facebook: โหมดไม่รบกวน'),
        T('No alert sounds, chat tabs / windows or notification pop-ups; clips keep their sound', 'ปิดเสียงแจ้งเตือน ซ่อนแท็บ/หน้าต่างแชทและป๊อปอัปแจ้งเตือน เสียงคลิปยังดังปกติ')
      )
    );

    card.append(el('div', 'nr-sec', T('Shortcut buttons beside the menu button', 'ปุ่มลัดข้างปุ่มเมนู')));
    card.append(el('div', 'nr-note', T('Pick up to 8; they appear in the order you pick them.', 'เลือกได้สูงสุด 8 ปุ่ม เรียงตามลำดับที่เลือก')));
    chips = el('div', 'nr-chips');
    for (const id in PINS) {
      const c = el('button', 'nr-chip');
      c.type = 'button';
      c.dataset.pin = id;
      const svg = document.createElementNS(SVG, 'svg');
      svg.setAttribute('viewBox', '0 0 24 24');
      svg.setAttribute('aria-hidden', 'true');
      const path = document.createElementNS(SVG, 'path');
      path.setAttribute('d', ICONS[PINS[id].icon]);
      svg.appendChild(path);
      c.append(svg, el('span', null, PINS[id].label), el('b', null, '+'));
      c.addEventListener('click', () => togglePin(id));
      chips.append(c);
    }
    card.append(chips);
    sideSeg = el('div', 'nr-seg');
    for (const [side, label] of [
      ['vertical', T('Above / below', 'เรียงบน-ล่าง')],
      ['horizontal', T('Left / right', 'เรียงซ้าย-ขวา')],
    ]) {
      const b = actionButton(label, () => {
        S.pins_side = side;
        renderPins();
        refreshSettings();
        send('pins_side', side);
      });
      b.dataset.side = side;
      sideSeg.append(b);
    }
    card.append(sideSeg);

    card.append(el('div', 'nr-sec', T('Window', 'หน้าต่าง')));
    card.append(
      toggleRow('portrait', T('Portrait (phone) layout', 'แนวตั้งแบบมือถือ')),
      toggleRow('always_on_top', T('Always on top', 'อยู่บนสุดเสมอ')),
      toggleRow('hide_titlebar', T('Hide title bar', 'ซ่อน title bar'), T('Move with the top strip or Alt + drag', 'ย้ายด้วยแถบบนสุด หรือ Alt + ลาก'))
    );
    const rw = el('div', 'nr-range');
    range = el('input');
    range.type = 'range';
    range.min = '20';
    range.max = '100';
    range.step = '5';
    range.value = String(S.opacity);
    range.setAttribute('aria-label', T('Window opacity', 'ความโปร่งใสของหน้าต่าง'));
    rangeVal = el('span', 'nr-val');
    let lastSent = 0;
    range.addEventListener('input', () => {
      rangeVal.textContent = range.value + '%';
      const now = Date.now();
      if (now - lastSent > 70) {
        lastSent = now;
        send('opacity', range.value);
      }
    });
    range.addEventListener('change', () => {
      S.opacity = Number(range.value);
      send('opacity', range.value);
    });
    rw.append(range, rangeVal);
    card.append(row(T('Opacity', 'ความโปร่งใส'), null, rw));
    card.append(
      toggleRow(
        'click_through',
        T('Click-through', 'คลิกทะลุหน้าต่าง'),
        T('Turn off again with ', 'ปิดกลับด้วย ') + (S.shortcut_click_through || 'tray') + T(', the tray, or the click-through shortcut button', ' หรือ tray หรือปุ่มลัดคลิกทะลุข้างปุ่มเมนู')
      ),
      toggleRow('close_to_tray', T('Close button hides to tray', 'ปุ่มปิดย่อไปที่ tray'), S.shortcut_show_hide ? T('Show / hide: ', 'แสดง/ซ่อน: ') + S.shortcut_show_hide : null)
    );

    card.append(el('div', 'nr-sec', T('App', 'แอป')));
    const langSel = el('select', 'nr-select');
    langSel.setAttribute('aria-label', T('Language', 'ภาษา'));
    for (const code of Object.keys(LANG_NAMES)) {
      const o = el('option', null, code === 'auto' ? T('Auto', 'อัตโนมัติ') : LANG_NAMES[code]);
      o.value = code;
      o.selected = code === LANG_SET;
      langSel.append(o);
    }
    langSel.addEventListener('change', () => {
      try {
        sessionStorage.setItem('nr-lang', langSel.value);
      } catch (e) {}
      send('language', langSel.value);
      setTimeout(() => location.reload(), 150);
    });
    card.append(row(T('Language', 'ภาษา'), null, langSel));
    card.append(toggleRow('auto_update', T('Update automatically', 'อัปเดตอัตโนมัติ')));
    const btns = el('div', 'nr-btns');
    btns.append(
      actionButton(T('Check for updates', 'ตรวจหาอัปเดต'), () => {
        updateStatus('checking');
        send('action', 'update');
      }),
      actionButton(T('Open settings folder', 'เปิดโฟลเดอร์ตั้งค่า'), () => send('action', 'config')),
      actionButton(T('Reset button position', 'รีเซ็ตตำแหน่งปุ่มลอย'), () => {
        try { localStorage.removeItem(POS_KEY); } catch (_) {}
        placeBar();
      }),
      actionButton(T('Quit Need Reels', 'ออกจาก Need Reels'), () => send('action', 'quit'), 'nr-danger')
    );
    card.append(btns);
    updNote = el('div', 'nr-note nr-upd');
    updNote.setAttribute('role', 'status');
    updNote.hidden = true;
    card.append(updNote);

    modal.append(card);
    root.appendChild(modal);
    refreshSettings();
    x.focus();
  }

  document.addEventListener(
    'keydown',
    (e) => {
      if (modal && e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        closeSettings();
      }
    },
    true
  );

  // ---------------------------------------------------------------- public surface for the Rust side
  // TikTok rewrites <html class>, so the wanted classes are re-asserted whenever they go missing.
  function syncClasses() {
    const root = R();
    if (!root) return;
    const want = {
      'nr-hide-nav': !!S.hide_nav && !S.peek,
      'nr-gest': !!S.gestures,
      'nr-notitle': !!S.hide_titlebar && !S.peek,
      'nr-ambient': !!S.ambient,
      'nr-noscroll': !!S.hide_scrollbars,
      'nr-fill': !!S.fill && !S.peek,
      'nr-feed': !!P.isFeed(),
      'nr-quiet': ALERTS && !!S.mute_alerts,
    };
    let changed = false;
    for (const k in want) {
      if (root.classList.contains(k) !== want[k]) {
        root.classList.toggle(k, want[k]);
        changed = true;
      }
    }
    // Sites size their players in JS; let them re-measure after our layout classes change.
    if (changed) {
      clearTimeout(relayout);
      relayout = setTimeout(() => dispatchEvent(new Event('resize')), 60);
    }
  }
  let relayout = 0;

  let pausedByHost = null;
  function apply(next) {
    Object.assign(S, next || {});
    syncClasses();
    restartAmbient();
    renderPins();
    refreshSettings();
  }

  window.__NR__ = {
    comments: openComments,
    apply,
    settings: () => openSettings(),
    updateStatus,
    state: () => Object.assign({}, S),
    // Diagnostics: what the adapter currently finds on the page.
    info() {
      const btn = P.likeButton();
      return {
        platform: PLATFORM,
        feed: P.isFeed(),
        video: !!activeVideo(),
        likeButton: !!btn,
        liked: btn ? !!P.liked(btn) : null,
        profile: P.profile(),
        ads: Array.from(AD_IDS),
        adsSkipped: adSkips,
      };
    },
    next: () => step(1),
    prev: () => step(-1),
    back: () => history.back(),
    forward: () => history.forward(),
    pause() {
      const v = activeVideo();
      if (v && !v.paused) {
        pausedByHost = v;
        v.pause();
      }
    },
    resume() {
      const v = pausedByHost;
      pausedByHost = null;
      if (v && v.isConnected && v.paused) v.play().catch(() => {});
    },
  };

  // Alt + drag anywhere moves the window (handy when the title bar is hidden).
  document.addEventListener(
    'pointerdown',
    (e) => {
      if (e.altKey && e.button === 0 && !S.peek) {
        e.preventDefault();
        e.stopPropagation();
        g = null;
        send('drag');
      }
    },
    true
  );

  // Quiet mode, part two: chat windows and tabs carry no stable ids, so they are recognised by
  // the accessible names of their own controls and the fixed layer holding them is hidden.
  const QUIET_SEL = ['Close chat', 'Minimize chat', 'Minimise chat', 'New message', 'ปิดแชท', 'ย่อแชท', 'ย่อขนาดแชท', 'ข้อความใหม่']
    .map((l) => '[aria-label="' + l + '"]')
    .join(',');
  function quietSweep() {
    if (!ALERTS) return;
    if (!S.mute_alerts) {
      for (const n of document.querySelectorAll('[data-nr-quiet]')) n.removeAttribute('data-nr-quiet');
      return;
    }
    const main = document.querySelector('[role="main"]');
    for (const hit of document.querySelectorAll(QUIET_SEL)) {
      if (hit.closest('[data-nr-quiet],[role="main"],[role="banner"],[role="dialog"],#nr-bar,#nr-modal')) continue;
      for (let n = hit.parentElement; n && n !== document.body; n = n.parentElement) {
        if (main && n.contains(main)) break;
        if (getComputedStyle(n).position === 'fixed') {
          n.setAttribute('data-nr-quiet', '');
          break;
        }
      }
    }
  }

  let watched = null;
  function ensure() {
    const root = R();
    if (!root) return;
    syncClasses();
    mountUi();
    quietSweep();
    reportCt();
    if (watched !== root) {
      watched = root;
      new MutationObserver(syncClasses).observe(root, { attributes: true, attributeFilter: ['class'] });
    }
  }

  apply();
  ensure();
  send('hello');
  document.addEventListener('readystatechange', ensure);
  document.addEventListener('DOMContentLoaded', ensure);
  const early = setInterval(ensure, 60);
  setTimeout(() => clearInterval(early), 6000);
  // The page is a SPA that may rebuild <html> children; cheap periodic re-attach.
  setInterval(ensure, 2000);
})();
