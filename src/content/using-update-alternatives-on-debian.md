---
tags: [note, command, operations]
title: Using update-alternatives on Debian
description: update-alternatives commands that make python and pip point to Python 3 on Debian.
created: 2022-01-03T13:23:52+02:00
updated: 2026-06-25T18:09:14+02:00
---

```bash
update-alternatives --list python
update-alternatives --list pip
update-alternatives --install /usr/bin/python python /usr/bin/python3 1
update-alternatives --install /usr/bin/pip pip /usr/bin/pip3 1
```
