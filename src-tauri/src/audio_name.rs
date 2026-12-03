//! The Windows volume mixer lists every audio session under the process that plays it. For a
//! WebView2 app that process is `msedgewebview2.exe`, so the mixer says "Microsoft Edge
//! WebView2". Sessions can carry their own display name and icon, though, and those can be set
//! from outside the owning process, so a small background thread labels the sessions that
//! belong to this app's own webview processes.

use std::{
    collections::{HashMap, HashSet},
    thread,
    time::Duration,
};

use windows::{
    core::{Interface, Result, HSTRING},
    Win32::{
        Foundation::CloseHandle,
        Media::Audio::{
            eRender, IAudioSessionControl2, IAudioSessionManager2, IMMDeviceEnumerator,
            MMDeviceEnumerator, DEVICE_STATE_ACTIVE,
        },
        System::{
            Com::{CoCreateInstance, CoInitializeEx, CoTaskMemFree, CLSCTX_ALL, COINIT_MULTITHREADED},
            Diagnostics::ToolHelp::{
                CreateToolhelp32Snapshot, Process32FirstW, Process32NextW, PROCESSENTRY32W,
                TH32CS_SNAPPROCESS,
            },
        },
    },
};

/// Starts the labelling thread. Sessions only exist while something has played sound, so the
/// thread keeps looking; one pass is a process snapshot plus a walk over a handful of sessions.
pub fn start(name: &str) {
    let name = name.to_string();
    let icon = std::env::current_exe()
        .ok()
        .map(|p| format!("{},0", p.display()))
        .unwrap_or_default();
    let _ = thread::Builder::new().name("audio-name".into()).spawn(move || {
        if unsafe { CoInitializeEx(None, COINIT_MULTITHREADED) }.is_err() {
            return;
        }
        loop {
            let _ = unsafe { label_sessions(&name, &icon) };
            thread::sleep(Duration::from_secs(3));
        }
    });
}

/// Ids of every process started (directly or not) by this one: the webview's browser, GPU,
/// renderer and audio processes.
unsafe fn descendants() -> HashSet<u32> {
    let mut parent_of: HashMap<u32, u32> = HashMap::new();
    if let Ok(snap) = CreateToolhelp32Snapshot(TH32CS_SNAPPROCESS, 0) {
        let mut e = PROCESSENTRY32W { dwSize: std::mem::size_of::<PROCESSENTRY32W>() as u32, ..Default::default() };
        if Process32FirstW(snap, &mut e).is_ok() {
            loop {
                parent_of.insert(e.th32ProcessID, e.th32ParentProcessID);
                if Process32NextW(snap, &mut e).is_err() {
                    break;
                }
            }
        }
        let _ = CloseHandle(snap);
    }
    let me = std::process::id();
    let mut ours = HashSet::new();
    for &pid in parent_of.keys() {
        let mut cur = pid;
        // Bounded walk: a recycled parent id could otherwise form a cycle.
        for _ in 0..16 {
            match parent_of.get(&cur) {
                Some(&p) if p == me => {
                    ours.insert(pid);
                    break;
                }
                Some(&p) if p != 0 && p != cur => cur = p,
                _ => break,
            }
        }
    }
    ours
}

unsafe fn label_sessions(name: &str, icon: &str) -> Result<()> {
    let ours = descendants();
    if ours.is_empty() {
        return Ok(());
    }
    let devices: IMMDeviceEnumerator = CoCreateInstance(&MMDeviceEnumerator, None, CLSCTX_ALL)?;
    let list = devices.EnumAudioEndpoints(eRender, DEVICE_STATE_ACTIVE)?;
    for i in 0..list.GetCount()? {
        let Ok(device) = list.Item(i) else { continue };
        let Ok(manager) = device.Activate::<IAudioSessionManager2>(CLSCTX_ALL, None) else { continue };
        let Ok(sessions) = manager.GetSessionEnumerator() else { continue };
        for j in 0..sessions.GetCount().unwrap_or(0) {
            let Ok(session) = sessions.GetSession(j) else { continue };
            let Ok(session2) = session.cast::<IAudioSessionControl2>() else { continue };
            let Ok(pid) = session2.GetProcessId() else { continue };
            if !ours.contains(&pid) {
                continue;
            }
            let current = session
                .GetDisplayName()
                .map(|p| {
                    let s = p.to_string().unwrap_or_default();
                    CoTaskMemFree(Some(p.0 as _));
                    s
                })
                .unwrap_or_default();
            #[cfg(debug_assertions)]
            eprintln!("audio session pid {pid}: display name {current:?}");
            if current != name {
                let _r = session.SetDisplayName(&HSTRING::from(name), std::ptr::null());
                #[cfg(debug_assertions)]
                eprintln!("  SetDisplayName -> {_r:?}");
                if !icon.is_empty() {
                    let _ = session.SetIconPath(&HSTRING::from(icon), std::ptr::null());
                }
            }
        }
    }
    Ok(())
}
