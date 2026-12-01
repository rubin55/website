---
tags: [note, command]
title: Wake up GNOME display
description: A dbus-send command that turns off the GNOME screensaver and wakes up the display.
created: 2025-10-22T23:37:44+02:00
updated: 2026-06-25T18:09:14+02:00
---

```bash
dbus-send --session --dest=org.gnome.ScreenSaver --type=method_call --print-reply --reply-timeout=20000 /org/gnome/ScreenSaver org.gnome.ScreenSaver.SetActive boolean:false
```
