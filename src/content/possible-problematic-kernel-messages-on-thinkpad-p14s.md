---
tags: [note, scribble, operations]
title: Possible problematic kernel messages on ThinkPad P14s
description: Kernel messages from the boot of a ThinkPad P14s that can indicate a problem, for USB firmware, LPM, amdgpu and the touchpad.
created: 2022-01-03T13:23:52+02:00
updated: 2026-07-09T16:27:57+02:00
---

```text
[    1.066533] xhci_hcd 0000:06:00.0: failed to load firmware renesas_usb_fw.mem, fallback to ROM


[    1.110701] usb usb2: We don't know the algorithms for LPM for this host, disabling LPM.

[    1.175857] [drm] PCIE atomic ops is not supported

[    1.177391] amdgpu 0000:07:00.0: amdgpu: PSP runtime database doesn't exist

[    1.956805] amdgpu 0000:07:00.0: amdgpu: RAS: optional ras ta ucode is not available
[    1.965970] amdgpu 0000:07:00.0: amdgpu: RAP: optional rap ta ucode is not available
[    1.965973] amdgpu 0000:07:00.0: amdgpu: SECUREDISPLAY: securedisplay ta ucode is not available

[    3.353650] psmouse serio1: synaptics: SMbus companion is not ready yet
```
