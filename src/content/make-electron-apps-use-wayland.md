---
tags: [note, config]
title: Make Electron apps use Wayland
description: The command-line flags and flags files that make Electron apps run on Wayland.
created: 2023-11-16T18:32:29+01:00
updated: 2026-06-25T18:09:08+02:00
---

Make electron apps use Wayland, add these parameters on command-line:

```bash
--ozone-platform-hint=auto --enable-features=UseOzonePlatform,WaylandWindowDecorations --enable-webrtc-pipewire-capturer
```

Or add these to ~/.config/electron25-flags.conf or ~/.config/electron13-flags.conf
