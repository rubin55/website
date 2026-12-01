---
tags: [note, command, development]
title: makepkg all one-liner
description: A Bash loop that builds each package directory in turn with makepkg and stops at the first failure.
created: 2024-02-22T13:26:32+01:00
updated: 2026-06-25T18:09:08+02:00
---

```bash
for p in *; do cd $p; grep -ewf $p; if [ $? -ne 0 ]; then echo "$p did not go well, please fix..."; break; fi; cd - > /dev/null; done
```
