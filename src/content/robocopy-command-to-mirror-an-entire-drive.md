---
tags: [note, command, operations]
title: Robocopy command to mirror an entire drive
description: A robocopy command that mirrors an entire drive to a backup directory in backup mode, without junctions or retries.
created: 2022-01-03T13:23:52+02:00
updated: 2026-07-09T16:27:57+02:00
---

```batch
robocopy D:\ S:\Backup\Data\ /mir /b /xj /r:0
```
