---
tags: [note, command]
title: Control display power with DBus
description: busctl commands that turn display power saving on or off through the GNOME Mutter DisplayConfig DBus interface.
created: 2025-05-15T21:43:57+02:00
updated: 2026-06-25T18:09:01+02:00
---

```bash
# Enable powersaving
busctl --user set-property org.gnome.Mutter.DisplayConfig /org/gnome/Mutter/DisplayConfig org.gnome.Mutter.DisplayConfig PowerSaveMode i 1

# Disable powersaving
busctl --user set-property org.gnome.Mutter.DisplayConfig /org/gnome/Mutter/DisplayConfig org.gnome.Mutter.DisplayConfig PowerSaveMode i 0
```
