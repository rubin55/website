---
tags: [note, command, fix]
title: Fix for Wine sr0 dmesg errors
description: "A find command that removes the d: drive links in Wine prefixes under Steam, which cause sr0 errors in dmesg."
created: 2024-11-15T11:02:32+01:00
updated: 2026-06-25T18:09:04+02:00
---

```bash
find "$HOME/Steam/" -type l -name 'd:*' -exec rm -v  {} \;
```
