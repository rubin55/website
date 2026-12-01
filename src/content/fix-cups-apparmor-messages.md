---
tags: [note, config, fix, operations]
title: Fix CUPS AppArmor messages
description: Local AppArmor rules for cupsd and cups-browsed that stop the denial messages from CUPS.
created: 2022-01-03T13:23:52+02:00
updated: 2026-06-25T18:09:04+02:00
---

```text
root@ORION:~# cat /etc/apparmor.d/local/usr.sbin.cupsd

    capability net_admin,

root@ORION:~# cat /etc/apparmor.d/local/usr.sbin.cups-browsed

    capability sys_nice,
    /run/systemd/resolve/io.systemd.Resolve rw,
    /run/systemd/userdb/io.systemd.Machine w,
```
