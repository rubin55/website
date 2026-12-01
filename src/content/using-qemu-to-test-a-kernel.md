---
tags: [note, command, operations]
title: Using QEMU to test a kernel
description: A QEMU command that boots a new kernel and initramfs with a serial console to test it.
created: 2022-01-03T13:23:52+02:00
updated: 2026-06-25T18:09:14+02:00
---

```bash
qemu-system-x86_64 -kernel /boot/kernel-x86_64-5.8.9-gentoo-x86_64 -nographic -append "console=ttyS0" -initrd /boot/initramfs-x86_64-5.8.9-gentoo-x86_64 -m 512
```
