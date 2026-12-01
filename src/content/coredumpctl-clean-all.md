---
tags: [note, command, operations]
title: Coredumpctl clean all
description: A journalctl command that removes all stored systemd-coredump entries.
created: 2026-03-30T02:43:39+02:00
updated: 2026-07-20T21:39:07+02:00
---

```bash
sudo journalctl --rotate --vacuum-time=1s --unit=systemd-coredump
```
