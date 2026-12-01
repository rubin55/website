---
tags: [note, command, development]
title: Pipewire run build
description: Commands to build PipeWire from source with Meson and run it from the build directory without installation.
created: 2026-01-23T21:02:35+01:00
updated: 2026-07-09T16:27:57+02:00
---

```bash
systemctl --user stop --now pipewire pipewire-pulse wireplumber pipewire.socket pipewire-pulse.socket
cd pipewire
meson setup build
meson configure build -Dprefix="$(pwd)/target"
bear -- meson compile -C build
./pw-uninstalled.sh -b build
PIPEWIRE_DEBUG="D" WIREPLUMBER_DEBUG="D" make run
```
