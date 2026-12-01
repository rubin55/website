---
tags: [note, command, operations]
title: Using casefold on ext4 filesystems
description: A mkfs command that creates an ext4 file system with case-insensitive file name support.
created: 2022-11-24T15:02:04+01:00
updated: 2026-06-25T18:09:13+02:00
---

```bash
# https://www.collabora.com/news-and-blog/blog/2020/08/27/using-the-linux-kernel-case-insensitive-feature-in-ext4/
mkfs -t ext4 -O casefold -E encoding_flags=strict /dev/vda
```
