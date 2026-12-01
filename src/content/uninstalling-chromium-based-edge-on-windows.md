---
tags: [note, command, operations]
title: Uninstalling Chromium based Edge on Windows
description: Commands that force the removal of Chromium-based Microsoft Edge on Windows and block its installation again.
created: 2022-01-03T13:23:52+02:00
updated: 2026-06-25T18:09:13+02:00
---

```batch
cd %PROGRAMFILES(X86)%\Microsoft\Edge\Application\8*\Installer
setup --uninstall --force-uninstall --system-level
EdgeChromium_Blocker.cmd /b
```
