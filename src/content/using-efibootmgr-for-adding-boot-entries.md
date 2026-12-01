---
tags: [note, command, operations]
title: Using efibootmgr for adding boot entries
description: An efibootmgr command that adds a UEFI boot entry to start a Gentoo kernel directly with its initramfs and kernel parameters.
created: 2022-01-03T13:23:52+02:00
updated: 2026-06-25T18:09:13+02:00
---

```bash
efibootmgr --create --disk /dev/nvme0n1 --part 1 --label 'Gentoo (Linux 5.8.10)' --loader '\kernel-x86_64-5.8.10-gentoo-x86_64' --unicode 'initrd=initramfs-x86_64-5.8.10-gentoo-x86_64 root=/dev/nvme0n1p2 net.ifnames=0 nvme_core.default_ps_max_latency_us=0 quiet'
```
