---
tags: [note, command, howto, operations]
title: After installation steps on openSUSE
description: "Two small steps to do after you install openSUSE: set net.ifnames=0 in GRUB and disable the chrony-wait and btrfsmaintenance-refresh services."
created: 2022-01-03T13:23:52+02:00
updated: 2026-06-25T18:09:00+02:00
---

```bash
# add 'net.ifnames=0' to /etc/default/grub
systemctl disable chrony-wait
systemctl disable btrfsmaintenance-refresh
```
