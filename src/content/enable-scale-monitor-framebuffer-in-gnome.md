---
tags: [note, command, config]
title: Enable scale monitor framebuffer in GNOME
description: A gsettings command that enables the scale-monitor-framebuffer feature in GNOME on Wayland, so Electron apps are sharp with fractional scaling.
created: 2023-11-16T18:32:29+01:00
updated: 2026-06-25T18:09:03+02:00
---

Enable scale-monitor-framebuffer on wayland to have sharp electron apps when running with ozone-platform=wayland:

```bash
gsettings set org.gnome.mutter experimental-features "['scale-monitor-framebuffer']"
```
