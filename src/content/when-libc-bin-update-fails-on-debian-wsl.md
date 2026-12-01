---
tags: [note, command, fix, operations]
title: When libc-bin update fails on Debian WSL
description: A command that lists the files in the library directories to find the cause when the libc-bin update fails on Debian in WSL.
created: 2022-10-14T08:50:42+02:00
updated: 2026-06-25T18:09:14+02:00
---

```bash
for PROBDIR in "" "/usr" "/usr/local"; do find "${PROBDIR}/lib/x86_64-linux-gnu" -type f -ls; done;
```
