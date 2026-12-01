---
tags: [note, command, howto, operations]
title: EFI native boot on Linux without GRUB
description: Steps to partition a disk, install Chimera Linux and add a UEFI boot entry with efibootmgr that starts the kernel directly, with no GRUB.
created: 2022-11-24T15:02:04+01:00
updated: 2026-06-25T18:09:03+02:00
---

```bash
fdisk /dev/vda
mkfs.fat -n BOOT -F 32 /dev/vda1
mkfs.ext4 -L ROOT /dev/vda2
mount /dev/vda2 /media/root
mkdir -p /media/root/boot
mount /dev/vda1 /media/root/boot
chimera-live-install /media/root
mount --rbind /dev /media/root/dev
mount --rbind /proc /media/root/proc
mount --rbind /sys /media/root/sys
mount --rbind /tmp /media/root/tmp
chroot /media/root
efibootmgr -c -d /dev/vda -p 1 -L Chimera -l '\vmlinuz-6.0.8-0-generic' -u 'root=/dev/vda2 initrd=\initrd.img-6.0.8-0-generic'
```
