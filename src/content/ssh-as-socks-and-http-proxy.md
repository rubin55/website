---
tags: [note, command, operations]
title: SSH as SOCKS and HTTP proxy
description: An ssh command that makes a SOCKS proxy and forwards a local port to a remote HTTP proxy.
created: 2022-01-03T13:23:52+02:00
updated: 2026-12-01T15:36:00+01:00
---

```bash
ssh -4 -p 443 -N -L 10.10.10.1:49151:127.0.0.1:8118 -D 10.10.10.1:1080 guest@host.example.com
```
