---
tags: [note, command]
title: Copy GNOME backgrounds
description: A Bash command that copies background images into the GNOME backgrounds directory with a timestamp prefix.
created: 2022-10-13T11:16:34+02:00
updated: 2026-06-25T18:09:01+02:00
---

```bash
cd ~/.local/share/backgrounds
IFS=$(echo -en "\n\b"); for i in `ls ~/Pictures/Backgrounds`; do cp ~/Pictures/Backgrounds/$i `date +%Y-%m-%d-%H-%M-%S`-$i; done; unset IFS
```
