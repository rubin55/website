---
tags: [note, command, development]
title: List all my AUR packages
description: A command that lists the names of all AUR packages I maintain from my local package directories, without some exceptions.
created: 2026-03-30T02:43:39+02:00
updated: 2026-11-30T16:22:52+01:00
---

```bash
ls custom/ mine/ others/ | grep -vE ':|ida-pro|lib32-intel-gmmlib|lib32-intel-media-driver|llama.cpp-cuda-git|llama.cpp-vulkan-git|nand2tetris|openshift-codeready-bin|python-propainter-git|wolfram' | sort -u | tr '\n' ' '
```
