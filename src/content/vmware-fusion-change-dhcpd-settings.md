---
tags: [note, command, operations]
title: VMware Fusion change dhcpd settings
description: How to edit the DHCP configuration of the NAT network in VMware Fusion and restart its network services.
created: 2022-01-03T13:23:52+02:00
updated: 2026-06-25T18:09:14+02:00
---

```bash
vi /Library/Preferences/VMware\ Fusion/vmnet8/dhcpd.conf
sudo /Applications/VMware\ Fusion.app/Contents/Library/vmnet-cli --stop
sudo /Applications/VMware\ Fusion.app/Contents/Library/vmnet-cli --start
```
