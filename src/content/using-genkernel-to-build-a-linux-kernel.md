---
tags: [note, command, operations]
title: Using genkernel to build a Linux kernel
description: A genkernel command that configures and builds a Linux kernel and an lz4 initramfs without installation.
created: 2022-01-03T13:23:52+02:00
updated: 2026-06-25T18:09:13+02:00
---

```bash
genkernel --no-install --no-clean --compress-initramfs-type=lz4 --menuconfig all
```
