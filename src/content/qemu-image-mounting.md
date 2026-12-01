---
tags: [note, command, howto, operations]
title: QEMU image mounting
description: How to mount a partition of a raw QEMU disk image through a loop device with the correct byte offset.
created: 2022-01-03T13:23:52+02:00
updated: 2026-07-09T16:27:57+02:00
---

You have to use an offset. The first ~31.5KB of a disk is used for MBR, partition tables, etc, which confuses the loopback mounter. The following command should work:

```bash
mkdir /mnt/loop
mount /tmp/diskC.img /mnt/loop -o loop,offset=32256 -t vfat
```

Your offset may vary a bit; to check, run the fdisk command on the image file. It should show the first partition starting at block 63. If it shows it as some other number, multiply that number by:

```text
512 (63*512=32256)
```

to get the offset needed for loopback mounting.
