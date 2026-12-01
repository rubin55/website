---
tags: [note, command, howto, operations]
title: Enabling wake on LAN on Linux
description: How to enable Wake-on-LAN on Linux with ethtool or NetworkManager, and the TLP setting that must allow it.
created: 2022-04-04T12:32:55+02:00
updated: 2026-06-25T18:09:03+02:00
---

```bash
ethtool eth0 | grep Wake-on
ethtool -s eth0 wol g
nmcli con show "Wired connection 1" | grep 802-3-ethernet.wake-on-lan
nmcli c modify "Wired connection 1" 802-3-ethernet.wake-on-lan magic
```

If you're using TLP:
WOL_DISABLE setting should be set to N in /etc/tlp.conf.
