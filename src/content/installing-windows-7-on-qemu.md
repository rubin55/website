---
tags: [note, howto, operations]
title: Installing Windows 7 on QEMU
description: The Windows 7 ISO and the virtio-win driver version that work when you install Windows 7 on QEMU.
created: 2023-07-25T23:14:43+03:00
updated: 2026-06-25T18:09:07+02:00
---

Use the following image:

```text
7601.24214.180801-1700.win7sp1_ldr_escrow_CLIENT_PROFESSIONAL_x64FRE_en-us.iso
```

Note about virtio-win drivers on Windows 7:
Use specifically: virtio-win-0.1.173.iso, see also:

- https://github.com/virtio-win/virtio-win-pkg-scripts/issues/40#issuecomment-1565538797
- https://askubuntu.com/a/1469692
