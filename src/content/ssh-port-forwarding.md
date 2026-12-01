---
tags: [note, command, operations]
title: SSH port forwarding
description: An ssh command that forwards more than one remote port to localhost and one local port to the remote host.
created: 2026-01-04T15:38:11+01:00
updated: 2026-06-25T18:09:12+02:00
---

Redirect 3013, 6379 and 8006 running remotely and bound to the remote hosts' localhost to localhost ports:

```bash
ssh -N -L 3013:127.0.0.1:3013 -L 6379:127.0.0.1:6379 -L 8006:127.0.0.1:8006 -R 3014:127.0.0.1:3014 root@10.10.11.23
```
