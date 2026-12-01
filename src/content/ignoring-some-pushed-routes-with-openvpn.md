---
tags: [note, config, operations]
title: Ignoring some pushed routes with OpenVPN
description: An OpenVPN pull-filter setting that ignores routes from the server that conflict with a local network.
created: 2025-12-09T17:28:40+01:00
updated: 2026-06-25T18:09:06+02:00
---

```text
; avoid clobbering my local 10.10.12.0/24
pull-filter ignore "route 10.10.12."
```
