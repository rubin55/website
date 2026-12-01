---
tags: [note, command, config]
title: Set default terminal in GNOME
description: How to set xdg-terminal-exec as the default terminal in GNOME with gsettings.
created: 2024-03-24T15:59:16+01:00
updated: 2026-06-25T18:09:12+02:00
---

Install xdg-terminal-exec: https://github.com/Vladimir-csp/xdg-terminal-exec

```bash
gsettings list-recursively | grep -i terminal
gsettings set org.gnome.desktop.default-applications.terminal exec 'xdg-terminal-exec'
gsettings set org.gnome.desktop.default-applications.terminal exec-arg ''
```
