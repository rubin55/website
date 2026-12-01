---
tags: [note, command, operations]
title: Bash command to resolve Syncthing conflicts
description: A Bash one-liner that removes the files for which Syncthing left temporary conflict files.
created: 2022-01-03T13:23:52+02:00
updated: 2026-06-25T18:09:00+02:00
---

```bash
IFS=$'\n' ; for i in $(ls ~syncthing*.tmp | sed -e 's|~syncthing~||g' -e 's|.tmp$||g'); do rm -v "$i"; done
```
