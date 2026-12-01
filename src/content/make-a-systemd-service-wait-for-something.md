---
tags: [note, config, operations]
title: Make a systemd service wait for something
description: A systemd drop-in that makes the nmb service wait for a virtual network device before it starts.
created: 2024-02-24T05:22:48+01:00
updated: 2026-06-25T18:09:08+02:00
---

```bash
# systemctl edit nmb
```

```text
[Unit]
BindsTo=sys-devices-virtual-net-virt0.device
After=sys-devices-virtual-net-virt0.device

[Service]
ExecStartPre=sleep 10
```
