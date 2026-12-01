---
tags: [note, command, operations]
title: Mounting CIFS shares on Linux
description: A mount command that mounts a Windows CIFS share on Linux.
created: 2022-01-03T13:23:52+02:00
updated: 2026-06-25T18:09:09+02:00
---

```bash
sudo mount -t cifs -o username=admin '//ADAM/D$' /mnt
```
