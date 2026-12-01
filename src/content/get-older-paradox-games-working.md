---
tags: [note, command, howto, fix]
title: Get older Paradox games working
description: How to make Hearts of Iron 3 and other older Paradox games work on Linux with Proton and protontricks.
created: 2025-06-24T11:19:20+02:00
updated: 2026-06-25T18:09:04+02:00
---

```bash
protontricks 25890 d3dx9 d3dcompiler_42
rm "Steam/steamapps/common/Hearts of Iron 3/25890_install.vdf"
mv hoi3.exe hoi3.exe.orig
ln hoi3game.exe hoi3.exe
```
