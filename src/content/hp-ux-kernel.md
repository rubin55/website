---
tags: [note, command, howto, operations]
title: HP-UX kernel
description: The commands to tune parameters and rebuild the kernel on HP-UX 11.11.
created: 2022-01-03T13:23:52+02:00
updated: 2026-06-25T18:09:06+02:00
---

Assuming you are running 11.11, the following is the process for rebuidling the kernel:

```bash
cd /stand/build
/usr/lbin/sysadm/system_prep -s system
kmtune -s <param>=<value> -S system
mk_kernel -s system
```

Now if you wanna move the kernel manually, the command kmupdate should be used:

```bash
kmupdate
```
