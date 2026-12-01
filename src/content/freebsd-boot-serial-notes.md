---
tags: [note, command, operations]
title: FreeBSD boot serial notes
description: The FreeBSD loader commands that send the console output to both the serial port and the screen during boot.
created: 2022-01-03T13:23:52+02:00
updated: 2026-06-25T18:09:04+02:00
---

Enter loader prompt at boot menu (option 3, Escape to loader prompt) and:

```text
set boot_multicons=YES
set boot_serial=YES
set comconsole_speed=19200
set console=comconsole,vidconsole
boot
```
