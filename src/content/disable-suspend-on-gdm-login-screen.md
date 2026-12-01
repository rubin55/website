---
tags: [note, command, config, operations]
title: Disable suspend on GDM login screen
description: Commands that stop GDM from suspending the computer while the login screen is open.
created: 2022-12-30T16:10:31+02:00
updated: 2026-06-25T18:09:03+02:00
---

```bash
su - gdm -s /bin/sh
export $(dbus-launch)
export GSETTINGS_BACKEND=dconf
gsettings set org.gnome.desktop.session idle-delay 0
gsettings set org.gnome.settings-daemon.plugins.power sleep-inactive-ac-type 'nothing'
exit
reboot
```
