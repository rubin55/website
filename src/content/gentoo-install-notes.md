---
tags: [note, command, howto, operations]
title: Gentoo install notes
description: Commands to set up Gentoo from a prebuilt qcow2 disk image, with kernel installation through systemd-boot, a world update and package cleanup.
created: 2025-10-02T17:48:57+02:00
updated: 2026-06-25T18:09:04+02:00
---

```bash
wget https://distfiles.gentoo.org/releases/amd64/autobuilds/20250824T160411Z/di-amd64-console-20250824T160411Z.qcow2
emerge --sync
systemctl enable --now sshd
echo "sys-kernel/installkernel dracut efistub systemd systemd-boot" > /etc/portage/package.use/installkernel
echo "sys-apps/systemd boot" > /etc/portage/package.use/systemd
emerge --ask --verbose --update --deep --changed-use @world
emerge --ask neovim
emerge --deselect nano grub
emerge --ask --depclean
```
