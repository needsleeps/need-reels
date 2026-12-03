fn main() {
    // Declare the app's own IPC commands so they are gated by capabilities.
    // Only `nr_event` is reachable from the (remote) video sites.
    tauri_build::try_build(
        tauri_build::Attributes::new()
            .app_manifest(tauri_build::AppManifest::new().commands(&["nr_event"])),
    )
    .expect("failed to run tauri-build");
}
